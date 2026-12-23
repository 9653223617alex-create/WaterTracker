import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from '../services/supabaseClient';

// Простое хранилище профиля и авторизации пользователя
export const useAuthStore = create(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: {
        name: 'Анастасия Кузнецова',
        email: '9653223617alex@gmail.com',
        avatar: 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg',
      },
      dailyGoal: 2200,
      remindersEnabled: true,

      // Сохраняем данные вошедшего пользователя в память приложения
      setUserSession: (name, email, goal) =>
        set((state) => ({
          isAuthenticated: true,
          user: { ...state.user, name, email },
          dailyGoal: goal || 2200,
        })),

      // Выход из аккаунта
      logout: () => set({ isAuthenticated: false }),

      // Изменение дневной нормы воды (обновляется и в телефоне, и в Supabase)
      setDailyGoal: async (newGoal) => {
        set({ dailyGoal: newGoal });
        const email = get().user?.email;
        if (email) {
          try {
            await db.edit('app_users', { email: `eq.${email}` }, { daily_goal: newGoal });
          } catch (e) {}
        }
      },

      toggleReminders: () =>
        set((state) => ({ remindersEnabled: !state.remindersEnabled })),
    }),
    {
      name: 'aquabalance-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);