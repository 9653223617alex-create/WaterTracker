import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from '../services/supabaseClient';
import { useAuthStore } from './useAuthStore';
import { fetchWeatherHydrationTip, searchDrinksFromApi } from '../services/apiService';

// Переводим строку из базы Supabase в понятный формат для экранов
const formatDrink = (row) => ({
  id: String(row.id),
  name: row.name,
  category: row.category,
  day: row.day,
  time: row.time,
  volume: row.volume,
  effectiveVolume: row.effective_volume,
  ratio: Number(row.ratio || 1),
  icon: row.icon || 'water',
  color: row.color || '#0284C7',
  bgColor: row.bg_color || '#E0F2FE',
  note: row.note || '',
  userInfo: {
    fullName: useAuthStore.getState().user?.name || 'Пользователь',
    phone: '+7 (965) 322-36-17',
    email: row.user_email,
    source: row.source || 'Supabase',
  },
  location: {
    placeName: 'Дом (Бирюлёво Восточное)',
    address: 'г. Москва, ул. Липецкая, д. 36/20',
    coordinates: { latitude: 55.5882, longitude: 37.6745 },
  },
  statusHistory: [
    { status: 'completed', label: 'Сохранено в базе Supabase', timestamp: row.time },
  ],
});

export const useWaterStore = create(
  persist(
    (set, get) => ({
      drinks: [],
      isLoading: false,

      // Состояния для внешних API (погода и поиск напитков)
      weatherTip: null,
      apiDrinks: [],
      clearApiDrinks: () => set({ apiDrinks: [], apiError: null }),
      isApiLoading: false,
      apiError: null,

      loadWeatherTip: async () => {
        set({ isApiLoading: true, apiError: null });
        try {
          const tip = await fetchWeatherHydrationTip();
          set({ weatherTip: tip, isApiLoading: false });
        } catch (e) {
          set({ isApiLoading: false, apiError: 'Не удалось загрузить погоду' });
        }
      },

      searchApiDrinks: async (query) => {
        set({ isApiLoading: true, apiError: null });
        try {
          const results = await searchDrinksFromApi(query);
          set({ apiDrinks: results, isApiLoading: false });
        } catch (e) {
          set({ isApiLoading: false, apiError: 'Ошибка поиска в API' });
        }
      },

      // 1. READ: Загрузить напитки пользователя из Supabase
      fetchDrinks: async () => {
        const email = useAuthStore.getState().user?.email;
        if (!email) return;

        set({ isLoading: true });
        try {
          const rows = await db.get('water_drinks', {
            user_email: `eq.${email}`,
            order: 'id.desc',
          });
          set({ drinks: rows.map(formatDrink), isLoading: false });
        } catch (e) {
          set({ isLoading: false });
        }
      },

      // 2. CREATE: Добавить новый напиток в Supabase
      addDrink: async (item) => {
        const email = useAuthStore.getState().user?.email || 'guest@mail.ru';
        set({ isLoading: true });

        const now = new Date();
        const timeStr = `Сегодня • ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

        try {
          const savedRow = await db.add('water_drinks', {
            user_email: email,
            name: item.name,
            category: item.category,
            day: now.getDate(),
            time: timeStr,
            volume: item.volume,
            effective_volume: item.effectiveVolume,
            ratio: item.ratio || 1,
            icon: item.icon || 'water',
            color: item.color || '#0284C7',
            bg_color: item.bgColor || '#E0F2FE',
            note: item.note || '',
            source: item.source || 'Облако Supabase',
          });

          set((state) => ({
            drinks: [formatDrink(savedRow), ...state.drinks],
            isLoading: false,
          }));
        } catch (e) {
          set({ isLoading: false });
        }
      },

      // 3. UPDATE: Изменить объём и заметку напитка в Supabase
      updateDrink: async (id, fields) => {
        set({ isLoading: true });
        const old = get().drinks.find((d) => d.id === id);
        if (!old) return set({ isLoading: false });

        const volume = fields.volume ?? old.volume;
        const effectiveVolume = Math.round(volume * (old.ratio || 1));
        const note = fields.note ?? old.note;

        try {
          await db.edit(
            'water_drinks',
            { id: `eq.${id}` },
            { volume, effective_volume: effectiveVolume, note }
          );

          set((state) => ({
            drinks: state.drinks.map((d) =>
              d.id === id ? { ...d, volume, effectiveVolume, note } : d
            ),
            isLoading: false,
          }));
        } catch (e) {
          set({ isLoading: false });
        }
      },

      // 4. DELETE: Удалить напиток из Supabase
      deleteDrink: async (id) => {
        set({ isLoading: true });
        try {
          await db.remove('water_drinks', { id: `eq.${id}` });
          set((state) => ({
            drinks: state.drinks.filter((d) => d.id !== id),
            isLoading: false,
          }));
        } catch (e) {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'aquabalance-water-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        drinks: state.drinks,
        weatherTip: state.weatherTip,
      }),
    }
  )
);