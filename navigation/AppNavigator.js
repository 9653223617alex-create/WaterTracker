import React from 'react';
import { TouchableOpacity } from 'react-native';
// Импортируем стековый навигатор (Native Stack)
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';

// Импортируем экраны стека и компонент нижнего меню MainTabNavigator
import LoginScreen from '../screens/LoginScreen';
import MainTabNavigator from './MainTabNavigator';
import DetailScreen from '../screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      // Глобальные параметры переходов и шапки для всех экранов стека
      screenOptions={({ navigation }) => ({
        // Анимация плавного выезда нового экрана справа
        animation: 'slide_from_right',
        headerStyle: {
          backgroundColor: colors.BACKGROUND, // Фон шапки в цвет основного фона
        },
        headerShadowVisible: false, // Убираем стандартную полоску под шапкой
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 18,
          color: colors.TEXT_PRIMARY,
        },
        // Кастомная кнопка возврата назад (показывается только если есть куда вернуться)
        headerLeft: ({ canGoBack }) =>
          canGoBack ? (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                backgroundColor: colors.CARD,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 10,
                borderWidth: 1,
                borderColor: colors.BORDER,
              }}
            >
              <Ionicons name="chevron-back" size={22} color={colors.PRIMARY} />
            </TouchableOpacity>
          ) : null,
      })}
    >
      {/* Экран входа (шапка отключена) */}
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      {/* Основной блок с 4 вкладками (шапка отключена) */}
      <Stack.Screen name="MainTabs" component={MainTabNavigator} options={{ headerShown: false }} />
      {/* Экран деталей напитка (работает с кастомной стрелкой возврата назад) */}
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Детали записи' }} />
    </Stack.Navigator>
  );
}