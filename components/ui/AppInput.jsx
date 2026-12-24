import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../../constants/theme';

// Универсальный компонент поля ввода (поддерживает иконку, ошибку и кнопку показа пароля)
export default function AppInput({
  label,            // Подпись над полем ввода (например: "Пароль")
  icon,             // Название иконки слева (например: "lock-closed-outline")
  error,            // Текст ошибки под полем (если есть)
  isPassword = false,       // Флаг: является ли это поле паролем
  secureTextEntry = false,  // Стандартный проп React Native для скрытия текста
  style,            // Дополнительные внешние отступы
  ...props          // Все остальные свойства (value, onChangeText, placeholder и т.д.)
}) {
  // Определяем, нужно ли скрывать вводимые символы (если передан isPassword ИЛИ secureTextEntry)
  const isSecret = isPassword || secureTextEntry;

  // Состояние для кнопки-глазика: true — символы скрыты звёздочками, false — текст виден
  const [hidden, setHidden] = useState(isSecret);

  // Состояние фокуса: true — пользователь нажал на поле и печатает в нём
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.wrapper, style]}>
      {/* Заголовок над полем ввода (показывается, только если передан label) */}
      {label ? <Text style={styles.label}>{label}</Text> : null}

      {/* Контейнер самого поля: меняет цвет рамки при фокусе или при ошибке */}
      <View
        style={[
          styles.inputBox,
          focused && styles.inputBoxFocused,
          error && styles.inputBoxError,
        ]}
      >
        {/* Иконка слева внутри поля (окрашивается в синий при нажатии на поле) */}
        {icon ? (
          <Ionicons
            name={icon}
            size={20}
            color={focused ? COLORS.primary : COLORS.textMuted}
          />
        ) : null}

        {/* Само текстовое поле */}
        <TextInput
          style={styles.input}
          placeholderTextColor={COLORS.textMuted}
          secureTextEntry={isSecret ? hidden : false}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />

        {/* Кнопка-глазик справа (появляется автоматически для полей пароля) */}
        {isSecret ? (
          <TouchableOpacity onPress={() => setHidden(!hidden)} hitSlop={8}>
            <Ionicons
              name={hidden ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Текст ошибки красным шрифтом под полем (если передан error) */}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14, // Отступ снизу между полями формы
  },
  label: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  inputBox: {
    flexDirection: 'row',      // Выстраиваем иконку, текст и глазик в одну строку
    alignItems: 'center',      // Выравниваем по вертикальному центру
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: '#CBD5E1',    // Обычная серая рамка
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    gap: 10,                   // Расстояние между элементами внутри поля
  },
  inputBoxFocused: {
    borderColor: COLORS.primary, // Синяя рамка, когда поле активно
    borderWidth: 1.5,
  },
  inputBoxError: {
    borderColor: COLORS.danger,  // Красная рамка при ошибке валидации
  },
  input: {
    flex: 1,                   // Поле занимает всё свободное место между иконкой и глазиком
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
  },
  error: {
    fontSize: 12,
    color: COLORS.danger,
    marginTop: 4,
  },
});