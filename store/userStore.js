import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@aquabalance_users';

export const userStore = {
  name: '',
  email: '',
  users: [],
};

// Загрузка сохранённых аккаунтов из памяти телефона при запуске
export async function loadUsersFromStorage() {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    if (json) {
      userStore.users = JSON.parse(json);
    }
  } catch (e) {
    console.log('Ошибка загрузки пользователей:', e);
  }
}

// Сохранение списка аккаунтов в память телефона
async function saveUsersToStorage() {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(userStore.users));
  } catch (e) {
    console.log('Ошибка сохранения пользователей:', e);
  }
}

// Регистрация нового аккаунта
export async function registerUser(newName, newEmail, newPassword) {
  await loadUsersFromStorage();
  const cleanEmail = newEmail.trim().toLowerCase();
  const cleanName = newName.trim();

  const existingUser = userStore.users.find((u) => u.email === cleanEmail);
  if (existingUser) {
    return { success: false, error: 'Аккаунт с такой почтой уже существует' };
  }

  const createdUser = {
    name: cleanName,
    email: cleanEmail,
    password: newPassword,
  };

  userStore.users.push(createdUser);
  userStore.name = createdUser.name;
  userStore.email = createdUser.email;

  await saveUsersToStorage();
  return { success: true };
}

// Проверка входа по почте и паролю
export async function loginUser(email, password) {
  await loadUsersFromStorage();
  const cleanEmail = email.trim().toLowerCase();
  const foundUser = userStore.users.find((u) => u.email === cleanEmail);

  if (!foundUser) {
    return {
      success: false,
      error: 'Аккаунт не найден. Сначала создайте аккаунт',
    };
  }

  if (foundUser.password !== password) {
    return { success: false, error: 'Неверный пароль' };
  }

  userStore.name = foundUser.name;
  userStore.email = foundUser.email;

  return { success: true };
}

// Сброс пароля по почте
export async function resetPassword(email, newPassword) {
  await loadUsersFromStorage();
  const cleanEmail = email.trim().toLowerCase();
  const foundUser = userStore.users.find((u) => u.email === cleanEmail);

  if (!foundUser) {
    return {
      success: false,
      error: 'Аккаунт с такой почтой не найден',
    };
  }

  foundUser.password = newPassword;
  await saveUsersToStorage();
  return { success: true };
}

// Удаление текущего аккаунта
export async function deleteUser(email) {
  await loadUsersFromStorage();
  const cleanEmail = email.trim().toLowerCase();
  userStore.users = userStore.users.filter((u) => u.email !== cleanEmail);
  userStore.name = '';
  userStore.email = '';
  await saveUsersToStorage();
}