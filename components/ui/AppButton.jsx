import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';

/**
 * Универсальный компонент кнопки (UI-Kit)
 * Пропсы:
 * - title: текст на кнопке
 * - onPress: функция при нажатии
 * - variant: стиль кнопки ('primary' | 'secondary' | 'outline' | 'danger')
 * - size: размер кнопки ('sm' | 'md' | 'lg')
 * - loading: если true — показывает спиннер и блокирует нажатие
 * - disabled: если true — делает кнопку полупрозрачной и блокирует нажатие
 * - leftIcon: название иконки Ionicons слева от текста
 * - style: дополнительные внешние стили
 */
export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  style,
}) {
  // Кнопка заблокирована, если передан disabled или идёт загрузка loading
  const isDisabled = disabled || loading;

  // Динамически определяем цвета фона, рамки и текста в зависимости от variant
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          bg: colors.PRIMARY_LIGHT,
          border: 'transparent',
          text: colors.PRIMARY,
        };
      case 'outline':
        return {
          bg: 'transparent',
          border: colors.BORDER,
          text: colors.TEXT_PRIMARY,
        };
      case 'danger':
        return {
          bg: colors.ERROR_LIGHT,
          border: 'transparent',
          text: colors.ERROR,
        };
      case 'primary':
      default:
        return {
          bg: colors.PRIMARY,
          border: 'transparent',
          text: '#FFFFFF',
        };
    }
  };

  // Динамически определяем высоту, отступы и размер шрифта в зависимости от size
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return { height: 38, paddingHorizontal: 14, fontSize: 13, iconSize: 16 };
      case 'lg':
        return { height: 54, paddingHorizontal: 22, fontSize: 16, iconSize: 22 };
      case 'md':
      default:
        return { height: 48, paddingHorizontal: 18, fontSize: 15, iconSize: 20 };
    }
  };

  const vStyle = getVariantStyles();
  const sStyle = getSizeStyles();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[
        styles.button,
        {
          backgroundColor: vStyle.bg,
          borderColor: vStyle.border,
          borderWidth: variant === 'outline' ? 1.5 : 0,
          height: sStyle.height,
          paddingHorizontal: sStyle.paddingHorizontal,
          // Если disabled === true, применяем полупрозрачность 0.5 по заданию
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {/* Если loading === true — скрываем текст/иконки и показываем ActivityIndicator */}
      {loading ? (
        <ActivityIndicator size="small" color={vStyle.text} />
      ) : (
        <View style={styles.contentRow}>
          {leftIcon && (
            <Ionicons
              name={leftIcon}
              size={sStyle.iconSize}
              color={vStyle.text}
            />
          )}
          <Text
            style={[
              styles.text,
              { color: vStyle.text, fontSize: sStyle.fontSize },
            ]}
          >
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    fontWeight: '600',
  },
});