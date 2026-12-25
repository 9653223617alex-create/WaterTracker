import React from 'react';
import { StatusBar } from 'expo-status-bar';
// Импортируем главный контейнер навигации и базовую тему DefaultTheme
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import AppNavigator from './navigation/RootNavigator';
import { colors } from './constants/theme';

// Создаём кастомную тему навигации на основе стандартной,
// переопределяя системный фон экрана на colors.BACKGROUND (#F8FAFC)
const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.BACKGROUND,
    card: colors.CARD,
    text: colors.TEXT_PRIMARY,
    border: colors.BORDER,
    primary: colors.PRIMARY,
  },
};

export default function App() {
  return (
    // Передаём кастомную тему в корневой NavigationContainer
    <NavigationContainer theme={AppTheme}>
      <StatusBar style="dark" />
      <AppNavigator />
    </NavigationContainer>
  );
} 