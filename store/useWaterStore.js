import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOCK_DRINKS } from '../constants/mockDrinks';
// Импортируем функции запросов к внешнему API из services/apiService.js
import { fetchWeatherHydrationTip, searchDrinksFromApi } from '../services/apiService';

const CATEGORY_PHOTOS = {
  Вода: require('../assets/water.jpg'),
  Кофе: require('../assets/coffee.jpg'),
  Чай: require('../assets/green tea.jpg'),
};

export const useWaterStore = create(
  persist(
    (set, get) => ({
      drinks: [],
      isLoading: false,
      isInitialized: false,

      // Новые состояния для работы с внешним API (День 6)
      weatherTip: null,     // Данные о погоде и совет по гидратации из Open-Meteo API
      apiDrinks: [],        // Результаты поиска напитков из Open Food Facts API
      isApiLoading: false,  // Индикатор выполнения HTTP-запроса
      apiError: null,       // Сообщение об ошибке, если запрос не удался

      // Экшен 1: Получение погоды и рекомендации по воде из Open-Meteo API
      loadWeatherTip: async () => {
        set({ isApiLoading: true, apiError: null });
        try {
          const tip = await fetchWeatherHydrationTip();
          set({ weatherTip: tip, isApiLoading: false });
        } catch (error) {
          set({
            isApiLoading: false,
            apiError: 'Не удалось загрузить данные погоды (проверьте интернет)',
          });
        }
      },

      // Экшен 2: Поиск напитков во внешнем справочнике Open Food Facts API
      searchApiDrinks: async (query) => {
        set({ isApiLoading: true, apiError: null });
        try {
          const results = await searchDrinksFromApi(query);
          set({ apiDrinks: results, isApiLoading: false });
        } catch (error) {
          set({
            isApiLoading: false,
            apiError: `Ошибка API: ${error.message}`,
          });
        }
      },

      // Загрузка начальных 32 мок-записей
      fetchDrinks: async () => {
        if (get().drinks.length >= 10) {
          return;
        }
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 400));
        set({
          drinks: MOCK_DRINKS,
          isLoading: false,
          isInitialized: true,
        });
      },

      // Добавление новой записи (включая напитки, полученные из внешнего API)
      addDrink: async (newDrinkData) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 250));

        const now = new Date();
        const hour = String(now.getHours()).padStart(2, '0');
        const minute = String(now.getMinutes()).padStart(2, '0');
        const todayDay = now.getDate();

        const createdItem = {
          id: `drink_${Date.now()}`,
          day: todayDay,
          time: `Сегодня • ${hour}:${minute}`,
          status: 'completed',
          priority: newDrinkData.priority || 'high',
          photo: CATEGORY_PHOTOS[newDrinkData.category] || CATEGORY_PHOTOS['Вода'],
          userInfo: {
            fullName: 'Анастасия Кузнецова',
            phone: '+7 (965) 322-36-17',
            email: '9653223617alex@gmail.com',
            source: newDrinkData.source || 'Ручной ввод',
          },
          location: {
            placeName: 'Дом (Бирюлёво Восточное)',
            address: 'г. Москва, ул. Липецкая, д. 36/20',
            coordinates: { latitude: 55.5882, longitude: 37.6745 },
          },
          statusHistory: [
            {
              status: 'completed',
              label: 'Добавлено в дневник',
              timestamp: `${todayDay}.12.2026 ${hour}:${minute}`,
            },
          ],
          ...newDrinkData,
        };

        set((state) => ({
          drinks: [createdItem, ...state.drinks],
          isLoading: false,
        }));
      },

      // Редактирование записи
      updateDrink: async (id, updatedFields) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 200));

        set((state) => ({
          drinks: state.drinks.map((item) => {
            if (item.id !== id) return item;
            const nextVolume = updatedFields.volume ?? item.volume;
            const nextEffective = Math.round(nextVolume * (item.ratio || 1));
            return {
              ...item,
              ...updatedFields,
              volume: nextVolume,
              effectiveVolume: nextEffective,
            };
          }),
          isLoading: false,
        }));
      },

      // Удаление записи
      deleteDrink: async (id) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 200));
        set((state) => ({
          drinks: state.drinks.filter((item) => item.id !== id),
          isLoading: false,
        }));
      },
    }),
    {
      name: 'aquabalance-water-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Не сохраняем временные индикаторы загрузки в офлайн-память
      partialize: (state) => ({
        drinks: state.drinks,
        isInitialized: state.isInitialized,
        weatherTip: state.weatherTip,
      }),
    }
  )
);