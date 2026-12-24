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
  // Режим экрана: true — Вход, false — Регистрация
  const [isLoginMode, setIsLoginMode] = useState(true);

  // Поля формы
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Подключаем функции и текст ошибки из Zustand
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);
  const authError = useAuthStore((state) => state.authError);

  // Обработка нажатия на кнопку «Войти» или «Зарегистрироваться»
  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Внимание', 'Введите Email и пароль');
      return;
    }

    const ok = isLoginMode
      ? await login(email, password)
      : await register(name, email, password);

    // Переходим на главный экран, только если проверка пароля прошла успешно
    if (ok) {
      navigation.replace('MainTabs');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Image source={require('../assets/icon.png')} style={styles.logo} />
        <Text style={styles.title}>АкваБаланс</Text>
        <Text style={styles.subtitle}>Умный трекер ежедневного водного баланса</Text>

        {/* Переключатель Вход / Регистрация */}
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

        {/* Поле «Ваше имя» показывается только при регистрации */}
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

        {/* Выводим красную подсказку, если аккаунт не найден или пароль неверный */}
        {authError ? (
          <Text style={{ color: '#EF4444', textAlign: 'center', marginBottom: 8, fontSize: 13 }}>
            {authError}
          </Text>
        ) : null}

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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 50, paddingBottom: 30 },
  logo: { width: 80, height: 80, borderRadius: 20, alignSelf: 'center', marginBottom: 14 },
  title: { fontSize: 26, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center' },
  subtitle: { fontSize: 14, color: COLORS.textSecondary, textAlign: 'center', marginBottom: 24, marginTop: 4 },
  tabs: { flexDirection: 'row', backgroundColor: '#E2E8F0', borderRadius: 12, padding: 4, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  tabActive: { backgroundColor: '#FFFFFF' },
  tabText: { fontSize: 14, fontWeight: '600', color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.textPrimary },
  errorText: { color: '#EF4444', fontSize: 13, textAlign: 'center', marginBottom: 8 },
});