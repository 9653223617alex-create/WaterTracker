import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from '../services/supabaseClient';

// Ссылка на аватар пользователя по умолчанию
const DEFAULT_AVATAR = 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg';

// create — создаёт глобальное хранилище Zustand, доступное на любом экране
// persist + AsyncStorage — автоматически сохраняют профиль в память смартфона при закрытии приложения
export const useAuthStore = create(
  persist(
    (set, get) => ({
      isLoggedIn: false, // Флаг: вошёл ли пользователь в аккаунт
      isLoading: false,
      authError: null,   // Текст ошибки при неверном логине или пароле
      user: {
        id: 1,
        name: 'Анастасия',
        email: '',
        avatar: DEFAULT_AVATAR,
      },
      // Список зарегистрированных аккаунтов для проверки входа
      registeredUsers: [
        { id: 1, name: 'Анастасия', email: 'test@mail.ru', password: '123456', daily_goal: 2200 },
      ],
      dailyGoal: 2200,        // Дневная норма воды (в миллилитрах)
      remindersEnabled: true, // Включены ли напоминания

      // Функция входа в аккаунт
      login: async (email, password) => {
        const cleanEmail = (email || '').trim().toLowerCase(); // Убираем пробелы и переводим в нижний регистр
        set({ authError: null });

        // .find() ищет пользователя с такой почтой в массиве registeredUsers
        const found = get().registeredUsers.find((u) => u.email === cleanEmail);

        if (!found) {
          set({ authError: 'Аккаунт не найден. Перейдите во вкладку «Регистрация».' });
          return false;
        }

        if (found.password !== password) {
          set({ authError: 'Неверный пароль' });
          return false;
        }

        // set() обновляет состояние в Zustand, после чего приложение открывает главный экран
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

      // Функция регистрации нового пользователя
      register: async (name, email, password) => {
        const cleanEmail = (email || '').trim().toLowerCase();
        const cleanName = (name || '').trim() || 'Анастасия';

        // .some() проверяет, есть ли уже пользователь с таким же Email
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

        // Отправляем нового пользователя в облачную базу Supabase (внутри страховки try-catch)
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

      // Изменение дневной нормы воды в профиле
      setDailyGoal: async (newGoal) => {
        set({ dailyGoal: newGoal });
        try {
          if (db && typeof db.edit === 'function') {
            await db.edit('app_users', { id: `eq.${get().user.id}` }, { daily_goal: newGoal });
          }
        } catch {}
      },

      // Переключение напоминаний (меняет true на false и наоборот)
      toggleReminders: () =>
        set((state) => ({ remindersEnabled: !state.remindersEnabled })),

      // Выход из аккаунта
      logout: () => set({ isLoggedIn: false, authError: null }),
    }),
    {
      name: 'aquabalance-auth-v6', // Уникальный ключ для хранения в AsyncStorage
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);