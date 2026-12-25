import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { useAuthStore } from '../store/useAuthStore';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

export default function LoginScreen({ navigation }) {
  // Переключатель режима: true — экран «Вход», false — экран «Регистрация»
  const [isLoginMode, setIsLoginMode] = useState(true);

  // Локальные состояния для хранения текста из полей ввода
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Достаём функции входа, регистрации, сброса пароля и текст ошибки из Zustand
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const resetPassword = useAuthStore((state) => state.resetPassword);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.authError);

  // Обработка нажатия на главную кнопку «Войти» или «Зарегистрироваться»
  const handleSubmit = async () => {
    // Проверяем, что обязательные поля не пустые
    if (!email.trim() || !password.trim()) {
      Alert.alert('Внимание', 'Введите Email и пароль');
      return;
    }

    // Вызываем нужную функцию из хранилища в зависимости от выбранной вкладки
    const ok = isLoginMode
      ? await login(email, password)
      : await register(name, email, password);

    // Если проверка прошла успешно — переходим на главный экран с вкладками
    if (ok) {
      navigation.replace('MainTabs');
    }
  };

  // Обработка нажатия на ссылку «Забыли пароль?»
  const handleForgotPassword = () => {
    const result = resetPassword(email);
    Alert.alert(result.ok ? 'Восстановление пароля' : 'Внимание', result.message);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Image source={require('../assets/icon.png')} style={styles.logo} />
        <Text style={styles.title}>АкваБаланс</Text>
        <Text style={styles.subtitle}>Умный трекер ежедневного водного баланса</Text>

        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, isLoginMode && styles.tabActive]}
            onPress={() => setIsLoginMode(true)}
          >
            <Text style={[styles.tabText, isLoginMode && styles.tabTextActive]}>Вход</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, !isLoginMode && styles.tabActive]}
            onPress={() => setIsLoginMode(false)}
          >
            <Text style={[styles.tabText, !isLoginMode && styles.tabTextActive]}>
              Регистрация
            </Text>
          </TouchableOpacity>
        </View>

        {!isLoginMode && (
          <AppInput
            label="Ваше имя"
            icon="person-outline"
            value={name}
            onChangeText={setName}
            placeholder="Анастасия"
          />
        )}

        <AppInput
          label="Email"
          icon="mail-outline"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="example@mail.ru"
        />

        <AppInput
          label="Пароль"
          icon="lock-closed-outline"
          isPassword
          value={password}
          onChangeText={setPassword}
          placeholder="Введите пароль"
        />

        {isLoginMode && (
          <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotBtn}>
            <Text style={styles.forgotText}>Забыли пароль?</Text>
          </TouchableOpacity>
        )}

        {authError ? <Text style={styles.errorText}>{authError}</Text> : null}

        <AppButton
          title={isLoginMode ? 'Войти' : 'Зарегистрироваться'}
          loading={isLoading}
          onPress={handleSubmit}
          style={{ marginTop: 10 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

// Стили оформления всех элементов экрана
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    padding: SIZES.padding,
    paddingTop: 50,
    paddingBottom: 30,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    marginTop: 4,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.textPrimary,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginTop: -6,
    marginBottom: 12,
  },
  forgotText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 8,
  },
});