import React from 'react';
// Импортируем функцию для создания нижнего таб-бара
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// Импортируем векторные иконки Ionicons из Expo
import { Ionicons } from '@expo/vector-icons';
// Подключаем константы цветов
import { colors } from '../constants/theme';

// Импортируем экраны для каждой из 4 вкладок
import DashboardScreen from '../screens/DashboardScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ScannerScreen from '../screens/ScannerScreen';
import ProfileScreen from '../screens/ProfileScreen';

// Создаём экземпляр нижнего таб-бара
const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      // Общие настройки внешнего вида и поведения для всех вкладок
      screenOptions={({ route }) => ({
        headerShown: false,                        // Скрываем стандартную шапку внутри вкладок
        tabBarActiveTintColor: colors.PRIMARY,     // Цвет активной вкладки (#0284C7)
        tabBarInactiveTintColor: colors.TEXT_MUTED, // Цвет неактивной вкладки (#94A3B8)

        // Стили самой нижней панели (высота 64px, верхняя граница и тень)
        tabBarStyle: {
          backgroundColor: colors.CARD,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 1,
          borderTopColor: colors.BORDER,
          // Тень для iOS
          shadowColor: '#0F172A',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          // Тень для Android
          elevation: 8,
        },

        // Стиль подписей под иконками
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },

        // Динамический рендер иконок: залитая иконка при фокусе, контурная (-outline) в покое
        tabBarIcon: ({ focused, color }) => {
          let iconName;

          if (route.name === 'Today') {
            iconName = focused ? 'water' : 'water-outline';
          } else if (route.name === 'History') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Add') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      {/* Регистрируем 4 вкладки нижнего меню */}
      <Tab.Screen name="Today" component={DashboardScreen} options={{ tabBarLabel: 'Сегодня' }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ tabBarLabel: 'История' }} />
      <Tab.Screen name="Add" component={ScannerScreen} options={{ tabBarLabel: 'Добавить' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: 'Профиль' }} />
    </Tab.Navigator>
  );
}