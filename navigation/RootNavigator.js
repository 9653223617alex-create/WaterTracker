import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../store/useAuthStore';
import LoginScreen from '../screens/LoginScreen';
import MainTabNavigator from './MainTabNavigator';
import DrinkDetailScreen from '../screens/DrinkDetailScreen';

// createNativeStackNavigator — создаёт стопку экранов для переходов вперёд и назад
const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  // Проверяем в Zustand, авторизован ли сейчас пользователь
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  return (
    // headerShown: false скрывает стандартную шапку Android, так как у нас свой дизайн заголовков
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Условный рендеринг: если пользователь не вошёл — показываем Login, иначе — главный интерфейс */}
      {!isLoggedIn ? (
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={MainTabNavigator} />
          {/* Экран деталей напитка открывается поверх вкладок при нажатии на карточку */}
          <Stack.Screen name="DrinkDetail" component={DrinkDetailScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}