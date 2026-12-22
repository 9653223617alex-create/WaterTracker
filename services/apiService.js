import axios from 'axios';

const apiClient = axios.create({
  timeout: 10000,
  headers: {
    'User-Agent': 'AquaBalanceStudentApp/1.0',
  },
});

/**
 * 1. Запрос к Open-Meteo API: погода в Москве и совет по водному балансу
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
 * 2. Запрос к открытому русскоязычному API Википедии (MediaWiki API):
 * ищет реальные описания и характеристики любых напитков на русском языке без блокировок в РФ
 */
export async function searchDrinksFromApi(query = 'Вода') {
  const searchQuery = (query || 'Вода').trim();
  const wikiUrl = ['https://', 'ru.', 'wikipedia.org', '/w/api.php'].join('');

  const response = await apiClient.get(wikiUrl, {
    params: {
      action: 'query',
      generator: 'search',
      gsrsearch: `${searchQuery} напиток`,
      gsrlimit: 6,
      prop: 'extracts',
      exintro: true,
      explaintext: true,
      exsentences: 2,
      format: 'json',
      origin: '*',
    },
  });

  const pagesObj = response.data?.query?.pages || {};
  const pagesList = Object.values(pagesObj);

  return pagesList.map((item, idx) => {
    const titleLower = (item.title || '').toLowerCase();

    let category = 'Вода';
    let ratio = 1.0;
    let icon = 'water';
    let color = '#0284C7';
    let bgColor = '#E0F2FE';
    let kcal = 0;

    if (
      titleLower.includes('кофе') ||
      titleLower.includes('эспрессо') ||
      titleLower.includes('латте') ||
      titleLower.includes('капучино')
    ) {
      category = 'Кофе';
      ratio = 0.8;
      icon = 'cafe';
      color = '#B45309';
      bgColor = '#FEF3C7';
      kcal = 12;
    } else if (titleLower.includes('чай') || titleLower.includes('матча')) {
      category = 'Чай';
      ratio = 0.9;
      icon = 'leaf';
      color = '#15803D';
      bgColor = '#DCFCE7';
      kcal = 3;
    } else if (
      titleLower.includes('сок') ||
      titleLower.includes('морс') ||
      titleLower.includes('компот') ||
      titleLower.includes('лимонад')
    ) {
      category = 'Вода';
      ratio = 0.85;
      icon = 'water';
      color = '#0284C7';
      bgColor = '#E0F2FE';
      kcal = 45;
    }

    return {
      apiId: String(item.pageid || `api_${idx}_${Date.now()}`),
      name: item.title,
      brand: 'Справочник напитков API',
      kcal,
      ingredients:
        item.extract || 'Натуральный безалкогольный напиток на основе очищенной воды.',
      category,
      ratio,
      icon,
      color,
      bgColor,
    };
  });
}