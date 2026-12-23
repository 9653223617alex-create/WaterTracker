import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/theme';
import { db } from '../services/supabaseClient';
import { useAuthStore } from '../store/useAuthStore';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

export default function LoginScreen({ navigation }) {
  // Переключатель: false = Вход, true = Регистрация
  const [isRegister, setIsRegister] = useState(false);

  // Поля формы
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Ошибки полей и состояния загрузки
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  // Функция сохранения сессии в Zustand
  const setUserSession = useAuthStore((state) => state.setUserSession);

  // Проверка правильности заполнения полей
  const validateForm = () => {
    const newErrors = {};
    if (isRegister && !name.trim()) newErrors.name = 'Введите ваше имя';
    if (!email.trim()) newErrors.email = 'Введите Email';
    else if (!email.includes('@')) newErrors.email = 'Некорректный Email';
    if (!password) newErrors.password = 'Введите пароль';
    else if (password.length < 6) newErrors.password = 'Минимум 6 символов';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Главная функция входа и регистрации через облачную БД Supabase
  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setServerError('');

    const cleanEmail = email.trim().toLowerCase();

    try {
      if (isRegister) {
        // 1. РЕГИСТРАЦИЯ: проверяем, нет ли уже такого Email в таблице app_users
        const existingUsers = await db.get('app_users', {
          email: `eq.${cleanEmail}`,
        });

        if (existingUsers.length > 0) {
          setServerError('Этот Email уже зарегистрирован. Перейдите во вкладку «Вход»');
          setLoading(false);
          return;
        }

        // 2. Создаём нового пользователя в базе Supabase
        const createdUser = await db.add('app_users', {
          name: name.trim(),
          email: cleanEmail,
          password: password,
          daily_goal: 2200,
        });

        // 3. Сохраняем профиль и переходим на главный экран
        setUserSession(createdUser.name, createdUser.email, createdUser.daily_goal);
        setLoading(false);
        navigation.replace('MainTabs');
      } else {
        // 1. ВХОД: ищем пользователя в таблице app_users по Email и паролю
        const foundUsers = await db.get('app_users', {
          email: `eq.${cleanEmail}`,
          password: `eq.${password}`,
        });

        if (foundUsers.length === 0) {
          setServerError('Неверный Email или пароль. Если вы впервые — нажмите «Регистрация»');
          setLoading(false);
          return;
        }

        // 2. Сохраняем найденный профиль и переходим на главный экран
        const user = foundUsers[0];
        setUserSession(user.name, user.email, user.daily_goal);
        setLoading(false);
        navigation.replace('MainTabs');
      }
    } catch (error) {
      // Показываем понятную причину, если пропал интернет или ответил сервер
      setServerError('Ошибка соединения с сервером: ' + (error.message || 'проверьте интернет'));
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {/* Заголовок */}
          <View style={styles.headerBlock}>
            <Image source={require('../assets/icon.png')} style={styles.logo} />
            <Text style={styles.appTitle}>АкваБаланс</Text>
            <Text style={styles.appSubtitle}>Умный трекер ежедневного водного баланса</Text>
          </View>

          {/* Вкладки Вход / Регистрация */}
          <View style={styles.switcherContainer}>
            <TouchableOpacity
              style={[styles.switchTab, !isRegister && styles.switchTabActive]}
              onPress={() => {
                setIsRegister(false);
                setErrors({});
                setServerError('');
              }}
            >
              <Text style={[styles.switchText, !isRegister && styles.switchTextActive]}>Вход</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.switchTab, isRegister && styles.switchTabActive]}
              onPress={() => {
                setIsRegister(true);
                setErrors({});
                setServerError('');
              }}
            >
              <Text style={[styles.switchText, isRegister && styles.switchTextActive]}>Регистрация</Text>
            </TouchableOpacity>
          </View>

          {/* Поля ввода */}
          <View style={styles.formBlock}>
            {isRegister && (
              <AppInput
                label="Имя пользователя"
                icon="person-outline"
                value={name}
                onChangeText={setName}
                placeholder="Например: Анастасия"
                error={errors.name}
              />
            )}

            <AppInput
              label="Email"
              icon="mail-outline"
              value={email}
              onChangeText={setEmail}
              placeholder="example@mail.ru"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
            />

            <AppInput
              label="Пароль"
              icon="lock-closed-outline"
              isPassword
              value={password}
              onChangeText={setPassword}
              placeholder="Минимум 6 символов"
              error={errors.password}
            />
          </View>

          {/* Красная подсказка, если сервер вернул ошибку */}
          {serverError ? (
            <View style={styles.errorBanner}>
              <Ionicons name="alert-circle-outline" size={20} color="#DC2626" />
              <Text style={styles.errorBannerText}>{serverError}</Text>
            </View>
          ) : null}

          <View style={styles.infoBox}>
            <Ionicons name="cloud-done-outline" size={20} color={colors.PRIMARY} />
            <Text style={styles.infoText}>
              {isRegister
                ? 'Ваш аккаунт сохранится в облачной базе данных Supabase.'
                : 'Войдите под своим аккаунтом, чтобы загрузить записи из облака.'}
            </Text>
          </View>

          <AppButton
            title={isRegister ? 'Зарегистрироваться' : 'Войти'}
            variant="primary"
            size="lg"
            loading={loading}
            onPress={handleSubmit}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.BACKGROUND },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20, paddingVertical: 32, justifyContent: 'center' },
  headerBlock: { alignItems: 'center', marginBottom: 24 },
  logo: { width: 72, height: 72, borderRadius: 20, marginBottom: 12 },
  appTitle: { fontSize: 26, fontWeight: '700', color: colors.TEXT_PRIMARY, marginBottom: 4 },
  appSubtitle: { fontSize: 14, color: colors.TEXT_SECONDARY, textAlign: 'center' },
  switcherContainer: { flexDirection: 'row', backgroundColor: '#E2E8F0', borderRadius: 14, padding: 4, marginBottom: 20 },
  switchTab: { flex: 1, paddingVertical: 10, borderRadius: 11, alignItems: 'center' },
  switchTabActive: { backgroundColor: colors.SURFACE, elevation: 2 },
  switchText: { fontSize: 14, fontWeight: '600', color: colors.TEXT_SECONDARY },
  switchTextActive: { color: colors.PRIMARY },
  formBlock: { marginBottom: 4 },
  errorBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEE2E2', borderRadius: 12, padding: 12, marginBottom: 14, gap: 8 },
  errorBannerText: { flex: 1, fontSize: 13, color: '#B91C1C', fontWeight: '500' },
  infoBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.PRIMARY_LIGHT, borderRadius: 12, padding: 12, marginBottom: 20, gap: 10 },
  infoText: { flex: 1, fontSize: 13, color: colors.TEXT_PRIMARY, lineHeight: 18 },
});