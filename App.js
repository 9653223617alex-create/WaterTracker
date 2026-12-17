import React from 'react';
import { StatusBar } from 'expo-status-bar';
// Импортируем главный навигатор приложения из папки navigation
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <>
      {/* Делаем иконки батареи и времени тёмными, так как фон приложения светлый */}
      <StatusBar style="dark" />
      {/* Отрисовываем всю навигацию приложения */}
      <AppNavigator />
    </>
  );
}