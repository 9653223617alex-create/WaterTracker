import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';

/**
 * Универсальный компонент текстового поля (UI-Kit)
 * Пропсы:
 * - label: заголовок над полем
 * - value, onChangeText, placeholder: стандартные параметры ввода
 * - error: текст ошибки (окрашивает рамку в красный и выводит текст снизу)
 * - icon: название левой иконки Ionicons
 * - isPassword: если true — добавляет кнопку «глаз» для показа/скрытия пароля
 * - multiline, numberOfLines: поддержка многострочного ввода для заметок
 */
export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  icon,
  isPassword = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  style,
  ...restProps
}) {
  // Стейт фокуса: при нажатии на поле рамка подсвечивается в colors.PRIMARY
  const [isFocused, setIsFocused] = useState(false);
  // Локальный стейт для скрытия/показа символов пароля
  const [isSecure, setIsSecure] = useState(isPassword);

  // Определяем цвет рамки: приоритет у ошибки, затем фокус, иначе обычный серый
  const getBorderColor = () => {
    if (error) return colors.ERROR;
    if (isFocused) return colors.PRIMARY;
    return colors.BORDER;
  };

  return (
    <View style={[styles.wrapper, style]}>
      {/* Подпись над полем */}
      {label ? <Text style={styles.label}>{label}</Text> : null}

      {/* Контейнер поля ввода с динамической рамкой */}
      <View
        style={[
          styles.inputContainer,
          {
            borderColor: getBorderColor(),
            borderWidth: isFocused || error ? 1.5 : 1,
            // Для многострочного режима увеличиваем высоту и выравниваем текст по верху
            minHeight: multiline ? 90 : 48,
            alignItems: multiline ? 'flex-start' : 'center',
            paddingVertical: multiline ? 10 : 0,
          },
        ]}
      >
        {/* Левая иконка (если передана) */}
        {icon && (
          <Ionicons
            name={icon}
            size={20}
            color={error ? colors.ERROR : isFocused ? colors.PRIMARY : colors.TEXT_MUTED}
            style={multiline ? { marginTop: 2 } : null}
          />
        )}

        {/* Само поле ввода */}
        <TextInput
          style={[
            styles.input,
            multiline && { textAlignVertical: 'top', minHeight: 70 },
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.TEXT_MUTED}
          secureTextEntry={isSecure}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...restProps}
        />

        {/* Иконка переключения видимости пароля (если isPassword === true) */}
        {isPassword && (
          <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
            <Ionicons
              name={isSecure ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={colors.TEXT_MUTED}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Сообщение об ошибке мелким шрифтом под полем */}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.TEXT_PRIMARY,
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: colors.SURFACE,
    borderRadius: 12,
    paddingHorizontal: 14,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.TEXT_PRIMARY,
  },
  errorText: {
    color: colors.ERROR,
    fontSize: 12,
    marginTop: 4,
  },
});