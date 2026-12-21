import { create } from 'zustand';
// Подключаем middleware persist для автоматического сохранения состояния на диск устройства
import { persist, createJSONStorage } from 'zustand/middleware';
// Подключаем локальное офлайн-хранилище AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Глобальное хранилище пользователя и авторизации (Zustand + Persist)
 */
export const useAuthStore = create(
  persist(
    (set) => ({
      // Состояние авторизации и профиль пользователя
      isAuthenticated: false,
      user: {
        name: 'Анастасия Кузнецова',
        email: '9653223617alex@gmail.com',
        phone: '+7 (965) 322-36-17',
        avatar: 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg',
      },
      dailyGoal: 2200,        // Целевая дневная норма воды (мл)
      remindersEnabled: true, // Включены ли напоминания

      // Экшен входа / регистрации: сохраняет имя, почту и переводит флаг в true
      login: (email, name) =>
        set((state) => ({
          isAuthenticated: true,
          user: {
            ...state.user,
            email: email.trim(),
            name: name && name.trim() ? name.trim() : state.user.name,
          },
        })),

      // Экшен выхода из аккаунта
      logout: () => set({ isAuthenticated: false }),

      // Экшен изменения дневной нормы воды
      setDailyGoal: (newGoal) => set({ dailyGoal: newGoal }),

      // Экшен переключения тумблера напоминаний
      toggleReminders: () =>
        set((state) => ({ remindersEnabled: !state.remindersEnabled })),
    }),
    {
      name: 'aquabalance-auth-storage', // Уникальный ключ в памяти телефона
      storage: createJSONStorage(() => AsyncStorage), // Указываем движок хранения AsyncStorage
    }
  )
);