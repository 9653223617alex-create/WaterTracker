import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { userStore } from '../store/userStore';

export default function LoginScreen({ navigation }) {
  // Переключатель режима: false — вход, true — регистрация
  const [isRegister, setIsRegister] = useState(false);

  // Состояния полей ввода и отображения пароля
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorText, setErrorText] = useState('');

  // Обработка нажатия на кнопку «Войти» / «Зарегистрироваться»
  const handleSubmit = () => {
    if (isRegister && !name.trim()) {
      setErrorText('Введите ваше имя');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorText('Введите корректную почту');
      return;
    }
    if (password.length < 6) {
      setErrorText('Пароль должен быть не менее 6 символов');
      return;
    }

    // Сохраняем введённые данные в userStore для отображения в профиле
    if (isRegister) {
      userStore.name = name.trim();
    }
    userStore.email = email.trim();

    setErrorText('');
    // Переходим на главный экран с вкладками (replace не даёт вернуться назад по стрелке)
    navigation.replace('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Логотип и заголовок */}
        <View style={styles.logoWrapper}>
          <Image source={require('../assets/icon.png')} style={styles.logoImage} />
          <Text style={styles.title}>{isRegister ? 'Регистрация' : 'АкваБаланс'}</Text>
          <Text style={styles.subtitle}>
            {isRegister
              ? 'Создайте аккаунт для контроля водного баланса'
              : 'Войдите в свой аккаунт'}
          </Text>
        </View>

        {/* Поле «Ваше имя» показывается только при регистрации */}
        {isRegister && (
          <>
            <Text style={styles.label}>Ваше имя</Text>
            <View style={styles.inputBox}>
              <Ionicons name="person-outline" size={20} color={COLORS.textMuted} />
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Введите ваше имя"
                placeholderTextColor={COLORS.textMuted}
              />
            </View>
          </>
        )}

        {/* Поле «Электронная почта» */}
        <Text style={styles.label}>Электронная почта</Text>
        <View style={styles.inputBox}>
          <Ionicons name="mail-outline" size={20} color={COLORS.textMuted} />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Введите вашу почту"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Поле «Пароль» с кнопкой показа/скрытия символов */}
        <Text style={styles.label}>Пароль</Text>
        <View style={[styles.inputBox, errorText ? styles.inputError : null]}>
          <Ionicons name="lock-closed-outline" size={20} color={COLORS.textMuted} />
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            placeholder="Минимум 6 символов"
            placeholderTextColor={COLORS.textMuted}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? 'eye-outline' : 'eye-off-outline'}
              size={20}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        </View>

        {/* Текст ошибки валидации */}
        {errorText ? <Text style={styles.errorLabel}>{errorText}</Text> : null}

        {/* Основная кнопка входа/регистрации */}
        <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryButtonText}>
            {isRegister ? 'Зарегистрироваться' : 'Войти'}
          </Text>
        </TouchableOpacity>

        {/* Кнопка переключения между входом и регистрацией */}
        <TouchableOpacity
          style={styles.outlineButton}
          onPress={() => {
            setIsRegister(!isRegister);
            setErrorText('');
          }}
        >
          <Text style={styles.outlineButtonText}>
            {isRegister ? 'Уже есть аккаунт? Войти' : 'Создать аккаунт'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { flex: 1, paddingHorizontal: 20, justifyContent: 'center' },
  logoWrapper: { alignItems: 'center', marginBottom: 28 },
  logoImage: { width: 72, height: 72, borderRadius: 20, marginBottom: 14 },
  title: { fontSize: SIZES.h1, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 },
  subtitle: { fontSize: SIZES.body, color: COLORS.textSecondary, textAlign: 'center' },
  label: { fontSize: SIZES.caption, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 6 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 16,
    gap: 10,
  },
  inputError: { borderColor: COLORS.error, borderWidth: 1.5, marginBottom: 6 },
  errorLabel: { color: COLORS.error, fontSize: SIZES.caption, marginBottom: 14 },
  input: { flex: 1, fontSize: SIZES.body, color: COLORS.textPrimary },
  primaryButton: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: SIZES.body, fontWeight: '600' },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonText: { color: COLORS.textPrimary, fontSize: SIZES.body, fontWeight: '600' },
});