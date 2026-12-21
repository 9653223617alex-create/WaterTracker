import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../constants/theme';

/**
 * Универсальный контейнер-карточка (UI-Kit)
 * Если передан проп onPress — оборачивается в TouchableOpacity и становится кликабельным
 */
export default function AppCard({ children, onPress, style }) {
  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={[styles.card, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.SURFACE, // Фон colors.SURFACE по заданию
    borderRadius: 16,                // Скругление 12-16px по заданию
    padding: 16,
    // Мягкая тень для iOS и Android
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
});