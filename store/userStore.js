export const userStore = {
  name: '',
  email: '',
  // Пустой список при старте — войти можно только после регистрации
  users: [],
};

// Регистрация нового аккаунта
export function registerUser(newName, newEmail, newPassword) {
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

  return { success: true };
}

// Проверка входа по почте и паролю
export function loginUser(email, password) {
  const cleanEmail = email.trim().toLowerCase();
  const foundUser = userStore.users.find((u) => u.email === cleanEmail);

  if (!foundUser) {
    return {
      success: false,
      error: 'Аккаунт с такой почтой не найден. Сначала создайте аккаунт',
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
export function resetPassword(email, newPassword) {
  const cleanEmail = email.trim().toLowerCase();
  const foundUser = userStore.users.find((u) => u.email === cleanEmail);

  if (!foundUser) {
    return {
      success: false,
      error: 'Аккаунт с такой почтой не найден',
    };
  }

  foundUser.password = newPassword;
  return { success: true };
}

// Удаление текущего аккаунта из списка зарегистрированных
export function deleteUser(email) {
  const cleanEmail = email.trim().toLowerCase();
  userStore.users = userStore.users.filter((u) => u.email !== cleanEmail);
  userStore.name = '';
  userStore.email = '';
}