import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../constants/theme';

/**
 * Служебная функция для получения цветов и русского названия статуса
 */
function getStatusConfig(status) {
  switch (status) {
    case 'completed':
      return {
        label: 'Цель выполнена',
        bg: colors.SUCCESS_LIGHT,
        text: colors.SUCCESS,
      };
    case 'in_progress':
      return {
        label: 'В процессе',
        bg: colors.PRIMARY_LIGHT,
        text: colors.PRIMARY,
      };
    case 'cancelled':
      return {
        label: 'Пропущено',
        bg: colors.ERROR_LIGHT,
        text: colors.ERROR,
      };
    case 'pending':
    default:
      return {
        label: 'Ожидает',
        bg: colors.WARNING_LIGHT,
        text: colors.WARNING,
      };
  }
}

/**
 * Компонент статусного бейджа (pill-форма со скруглением 100px)
 */
export default function StatusBadge({ status = 'pending', style }) {
  const config = getStatusConfig(status);

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }, style]}>
      <Text style={[styles.text, { color: config.text }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 100, // Скругление 100px (pill-форма по заданию)
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,      // Жирный шрифт 11-12px по заданию
    fontWeight: '700',
  },
});