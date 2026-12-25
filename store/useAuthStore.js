import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from '../services/supabaseClient';

// 👉 ВСТАВЬ СЮДА СВОЮ ССЫЛКУ НА АВАТАРКУ ВНУТРИ КАВЫЧЕК:
const DEFAULT_AVATAR = 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      isLoading: false,
      authError: null,
      user: {
        id: 1,
        name: 'Анастасия',
        email: '',
        avatar: DEFAULT_AVATAR,
      },
      // Список зарегистрированных пользователей на устройстве (для честной проверки входа)
      registeredUsers: [
        { id: 1, name: 'Анастасия', email: 'test@mail.ru', password: '123456', daily_goal: 2200 },
      ],
      dailyGoal: 2200,
      remindersEnabled: true,

      // Честный вход с проверкой Email и пароля
      login: async (email, password) => {
        const cleanEmail = (email || '').trim().toLowerCase();
        set({ authError: null });

        // Ищем пользователя среди зарегистрированных
        const found = get().registeredUsers.find((u) => u.email === cleanEmail);

        if (!found) {
          set({ authError: 'Аккаунт не найден. Перейдите во вкладку «Регистрация».' });
          return false;
        }

        if (found.password !== password) {
          set({ authError: 'Неверный пароль' });
          return false;
        }

        set({
          isLoggedIn: true,
          authError: null,
          user: {
            id: found.id,
            name: found.name,
            email: found.email,
            avatar: DEFAULT_AVATAR,
          },
          dailyGoal: found.daily_goal || 2200,
        });
        return true;
      },
      
      // Сброс забытого пароля на временный (123456)
      resetPassword: (email) => {
        const cleanEmail = (email || '').trim().toLowerCase();
        if (!cleanEmail) {
          return { ok: false, message: 'Введите ваш Email в поле выше, чтобы сбросить пароль.' };
        }

        const users = get().registeredUsers;
        const exists = users.some((u) => u.email === cleanEmail);

        if (!exists) {
          return { ok: false, message: 'Аккаунт с таким Email не найден.' };
        }

        // Обновляем пароль пользователя на временный '123456'
        const updatedUsers = users.map((u) =>
          u.email === cleanEmail ? { ...u, password: '123456' } : u
        );

        set({ registeredUsers: updatedUsers, authError: null });
        return {
          ok: true,
          message: `Пароль для ${cleanEmail} успешно сброшен на временный: 123456`,
        };
      },

      // Регистрация нового пользователя с сохранением в список и отправкой в Supabase
      register: async (name, email, password) => {
        const cleanEmail = (email || '').trim().toLowerCase();
        const cleanName = (name || '').trim() || 'Анастасия';

        // Проверяем, не занята ли уже эта почта
        const exists = get().registeredUsers.some((u) => u.email === cleanEmail);
        if (exists) {
          set({ authError: 'Пользователь с таким Email уже зарегистрирован' });
          return false;
        }

        const newUser = {
          id: Date.now(),
          name: cleanName,
          email: cleanEmail,
          password,
          daily_goal: 2200,
        };

        set((state) => ({
          isLoggedIn: true,
          authError: null,
          registeredUsers: [...state.registeredUsers, newUser],
          user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            avatar: DEFAULT_AVATAR,
          },
          dailyGoal: 2200,
        }));

        // Фоновая отправка в Supabase
        try {
          if (db && typeof db.add === 'function') {
            await db.add('app_users', {
              name: cleanName,
              email: cleanEmail,
              password,
              daily_goal: 2200,
            });
          }
        } catch {}

        return true;
      },

      setDailyGoal: async (newGoal) => {
        set({ dailyGoal: newGoal });
        try {
          if (db && typeof db.edit === 'function') {
            await db.edit('app_users', { id: `eq.${get().user.id}` }, { daily_goal: newGoal });
          }
        } catch {}
      },

      toggleReminders: () =>
        set((state) => ({ remindersEnabled: !state.remindersEnabled })),

      logout: () => set({ isLoggedIn: false, authError: null }),
    }),
    {
      name: 'aquabalance-auth-v6',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);