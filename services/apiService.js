import axios from 'axios';

// Создаём клиент axios для запросов к внешним API
const apiClient = axios.create({
  timeout: 10000,
  headers: {
    'User-Agent': 'AquaBalanceStudentApp/1.0',
  },
});

/**
 * Вспомогательная функция: ищет реальную фотографию напитка на Викискладе,
 * если в самой статье Википедии не оказалось главной картинки
 */
async function fetchDrinkPhotoFromCommons(drinkTitle) {
  try {
    const commonsUrl = ['https://', 'commons.', 'wikimedia.org', '/w/api.php'].join('');
    const response = await apiClient.get(commonsUrl, {
      params: {
        action: 'query',
        generator: 'search',
        gsrsearch: `${drinkTitle} filetype:bitmap`,
        gsrnamespace: 6, // Ищем только среди файлов изображений
        gsrlimit: 1,
        prop: 'imageinfo',
        iiprop: 'url',
        iiurlwidth: 500,
        format: 'json',
        origin: '*',
      },
    });

    const pages = Object.values(response.data?.query?.pages || {});
    return pages[0]?.imageinfo?.[0]?.thumburl || pages[0]?.imageinfo?.[0]?.url || null;
  } catch (e) {
    return null;
  }
}

/**
 * 1. Запрос к Open-Meteo API: погода в Москве и совет по норме воды
 */
export async function fetchWeatherHydrationTip() {
  const weatherUrl = ['https://', 'api.', 'open-meteo.com', '/v1/forecast'].join('');

  const response = await apiClient.get(weatherUrl, {
    params: {
      latitude: 55.7558,
      longitude: 37.6173,
      current: 'temperature_2m,relative_humidity_2m',
    },
  });

  const current = response.data?.current || {};
  const temp = Math.round(current.temperature_2m ?? 0);
  const humidity = Math.round(current.relative_humidity_2m ?? 50);

  let bonusMl = 0;
  let advice = 'Комфортная погода — придерживайтесь своей базовой дневной нормы.';

  if (temp >= 25) {
    bonusMl = 500;
    advice = 'Жаркая погода! Рекомендуем увеличить норму на +500 мл.';
  } else if (temp >= 18) {
    bonusMl = 250;
    advice = 'Тёплая погода — добавьте +250 мл чистой воды.';
  } else if (temp < 0) {
    bonusMl = 150;
    advice = 'Мороз и сухой воздух в помещении — добавьте +150 мл воды.';
  }

  return {
    city: 'Москва',
    temperature: temp,
    humidity,
    bonusMl,
    advice,
  };
}

/**
 * 2. Запрос к русскоязычному API Википедии:
 * находит напитки и для каждого подбирает его собственную фотографию
 */
export async function searchDrinksFromApi(query = 'Вода') {
  const searchQuery = (query || 'Вода').trim();
  const queryLower = searchQuery.toLowerCase();
  const wikiUrl = ['https://', 'ru.', 'wikipedia.org', '/w/api.php'].join('');

  const response = await apiClient.get(wikiUrl, {
    params: {
      action: 'query',
      generator: 'search',
      gsrsearch: `${searchQuery} напиток`,
      gsrlimit: 6,
      prop: 'extracts|pageimages',
      piprop: 'thumbnail',
      pithumbsize: 500,
      exintro: true,
      explaintext: true,
      exsentences: 2,
      format: 'json',
      origin: '*',
    },
  });

  const pagesObj = response.data?.query?.pages || {};
  const pagesList = Object.values(pagesObj);

  // Обрабатываем каждый найденный напиток и подбираем для него индивидуальное фото
  const results = await Promise.all(
    pagesList.map(async (item, idx) => {
      const titleLower = (item.title || '').toLowerCase();
      const combinedText = `${queryLower} ${titleLower}`;

      // Определяем категорию напитка для расчёта усвоения воды
      let category = 'Вода';
      let ratio = 1.0;
      let icon = 'water';
      let color = '#0284C7';
      let bgColor = '#E0F2FE';

      if (
        combinedText.includes('кофе') ||
        combinedText.includes('эспрессо') ||
        combinedText.includes('латте') ||
        combinedText.includes('капучино')
      ) {
        category = 'Кофе';
        ratio = 0.8;
        icon = 'cafe';
        color = '#B45309';
        bgColor = '#FEF3C7';
      } else if (
        combinedText.includes('чай') ||
        combinedText.includes('чайн') ||
        combinedText.includes('матча')
      ) {
        category = 'Чай';
        ratio = 0.9;
        icon = 'leaf';
        color = '#15803D';
        bgColor = '#DCFCE7';
      }

      // 1) Сначала берём картинку прямо из статьи Википедии
      let imageUrl = item.thumbnail?.source || null;

      // 2) Если в статье картинки нет — ищем собственное фото напитка на Викискладе
      if (!imageUrl) {
        imageUrl = await fetchDrinkPhotoFromCommons(item.title);
      }

      return {
        apiId: String(item.pageid || `api_${idx}_${Date.now()}`),
        name: item.title,
        imageUrl,
        ingredients:
          item.extract || 'Натуральный безалкогольный напиток на основе очищенной воды.',
        category,
        ratio,
        icon,
        color,
        bgColor,
      };
    })
  );

  return results;
}