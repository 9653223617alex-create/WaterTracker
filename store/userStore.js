<<<<<<< HEAD
// store/userStore.js
export const userStore = {
  name: 'Анастасия Ковалёва',
  email: 'anastasia.k@mail.ru',
};

export function setUserData(newName, newEmail) {
  if (newName && newName.trim()) {
    userStore.name = newName.trim();
  }
  if (newEmail && newEmail.trim()) {
    userStore.email = newEmail.trim();
  }
=======
// store/userStore.js
export const userStore = {
  name: 'Анастасия Ковалёва',
  email: 'anastasia.k@mail.ru',
};

export function setUserData(newName, newEmail) {
  if (newName && newName.trim()) {
    userStore.name = newName.trim();
  }
  if (newEmail && newEmail.trim()) {
    userStore.email = newEmail.trim();
  }
>>>>>>> 1724ce9aba081e3993dea258893a13535f2bc88d
}