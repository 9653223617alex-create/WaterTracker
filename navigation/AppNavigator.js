import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// Импортируем все экраны из папки screens
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ScannerScreen from '../screens/ScannerScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DetailScreen from '../screens/DetailScreen';
import { COLORS } from '../constants/theme';

// Создаём экземпляры нижнего меню (Tab) и стека экранов (Stack)
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Компонент нижнего меню из 4 вкладок
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,                        // Скрываем стандартную верхнюю шапку
        tabBarActiveTintColor: COLORS.primary,     // Цвет активной вкладки (#0284C7)
        tabBarInactiveTintColor: COLORS.textMuted, // Цвет неактивной вкладки (#94A3B8)
        tabBarStyle: {
          backgroundColor: COLORS.card,
          borderTopColor: COLORS.border,
          height: 64,                              // Высота нижней панели
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        // Динамический выбор иконки в зависимости от названия вкладки и её активности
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
      <Tab.Screen name="Today" component={DashboardScreen} options={{ tabBarLabel: 'Сегодня' }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ tabBarLabel: 'История' }} />
      <Tab.Screen name="Add" component={ScannerScreen} options={{ tabBarLabel: 'Добавить' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: 'Профиль' }} />
    </Tab.Navigator>
  );
}

// Главный стековый навигатор приложения
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* 1. Экран входа и регистрации (открывается первым) */}
        <Stack.Screen name="Login" component={LoginScreen} />
        {/* 2. Основное приложение с нижней панелью вкладок */}
        <Stack.Screen name="MainTabs" component={MainTabs} />
        {/* 3. Экран подробной информации о выпитом напитке */}
        <Stack.Screen name="Detail" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}