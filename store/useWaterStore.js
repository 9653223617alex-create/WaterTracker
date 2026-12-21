import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MOCK_DRINKS } from '../constants/mockDrinks';

// Картинки по умолчанию для новых записей
const CATEGORY_PHOTOS = {
  Вода: 'https://media.istockphoto.com/id/492258348/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%BD%D0%B0%D1%82%D1%83%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9-%D0%B2%D0%BE%D0%B4%D1%8B-%D0%B2-%D1%81%D1%82%D0%B0%D0%BA%D0%B0%D0%BD%D0%B5.jpg?s=612x612&w=0&k=20&c=FTYugSFD9cX8N9ENtE_8IHaUyZRQqbr7MXGTgZOECf0=',
  Кофе: 'https://main-cdn.sbermegamarket.ru/big1/hlr-system/-11/201/195/094/281/535/100074267400b0.jpg',
  Чай: 'https://img.povar.ru/main-micro/97/25/0a/3a/zelenii_chai_s_jasminom-280809.JPG',
};

export const useWaterStore = create(
  persist(
    (set, get) => ({
      drinks: [],
      isLoading: false,
      isInitialized: false,

      // 1. READ: Загрузка начальных 32 мок-записей
      fetchDrinks: async () => {
        if (get().drinks.length >= 10) {
          return;
        }
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 600));
        set({
          drinks: MOCK_DRINKS,
          isLoading: false,
          isInitialized: true,
        });
      },

      // 2. CREATE: Асинхронное добавление новой записи
      addDrink: async (newDrinkData) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 300));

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
          photo:
            newDrinkData.photo ||
            CATEGORY_PHOTOS[newDrinkData.category] ||
            CATEGORY_PHOTOS['Вода'],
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
              label: 'Добавлено пользователем',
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

      // 3. UPDATE: Редактирование объёма и заметки
      updateDrink: async (id, updatedFields) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 250));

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
              statusHistory: [
                ...(item.statusHistory || []),
                {
                  status: item.status,
                  label: 'Запись отредактирована пользователем',
                  timestamp: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                },
              ],
            };
          }),
          isLoading: false,
        }));
      },

      // 4. DELETE: Удаление записи
      deleteDrink: async (id) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 250));

        set((state) => ({
          drinks: state.drinks.filter((item) => item.id !== id),
          isLoading: false,
        }));
      },
    }),
    {
      name: 'aquabalance-water-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);