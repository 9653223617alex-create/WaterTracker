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
// Импортируем глобальное хранилище пользователя Zustand
import { useAuthStore } from '../store/useAuthStore';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

export default function LoginScreen({ navigation }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Достаём функцию login из Zustand-стора
  const login = useAuthStore((state) => state.login);

  const handleSwitchMode = (registerMode) => {
    setIsRegister(registerMode);
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    if (isRegister && !name.trim()) newErrors.name = 'Введите ваше имя';
    if (!email.trim()) newErrors.email = 'Введите электронную почту';
    else if (!email.includes('@')) newErrors.email = 'Почта должна содержать символ @';
    if (!password) newErrors.password = 'Введите пароль';
    else if (password.length < 6) newErrors.password = 'Пароль должен содержать минимум 6 символов';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    setIsLoading(true);

    // Имитация сетевого запроса (1000 мс) с последующим сохранением в Zustand + AsyncStorage
    setTimeout(() => {
      login(email, isRegister ? name : '');
      setIsLoading(false);
      navigation.replace('MainTabs');
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.headerBlock}>
            <Image source={require('../assets/icon.png')} style={styles.logo} />
            <Text style={styles.appTitle}>АкваБаланс</Text>
            <Text style={styles.appSubtitle}>Умный трекер ежедневного водного баланса</Text>
          </View>

          <View style={styles.switcherContainer}>
            <TouchableOpacity
              style={[styles.switchTab, !isRegister && styles.switchTabActive]}
              onPress={() => handleSwitchMode(false)}
            >
              <Text style={[styles.switchText, !isRegister && styles.switchTextActive]}>Вход</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.switchTab, isRegister && styles.switchTabActive]}
              onPress={() => handleSwitchMode(true)}
            >
              <Text style={[styles.switchText, isRegister && styles.switchTextActive]}>Регистрация</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formBlock}>
            {isRegister && (
              <AppInput
                label="Имя пользователя"
                icon="person-outline"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  if (errors.name) setErrors({ ...errors, name: null });
                }}
                placeholder="Например: Анастасия"
                error={errors.name}
              />
            )}

            <AppInput
              label="Email"
              icon="mail-outline"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors({ ...errors, email: null });
              }}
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
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors({ ...errors, password: null });
              }}
              placeholder="Минимум 6 символов"
              error={errors.password}
            />
          </View>

          <View style={styles.infoBox}>
            <Ionicons name="information-circle-outline" size={20} color={colors.PRIMARY} />
            <Text style={styles.infoText}>
              {isRegister
                ? 'После регистрации вы сможете настроить свою дневную норму воды в профиле.'
                : 'Для входа укажите любой корректный email (с @) и пароль от 6 символов.'}
            </Text>
          </View>

          <AppButton
            title={isRegister ? 'Зарегистрироваться' : 'Войти'}
            variant="primary"
            size="lg"
            loading={isLoading}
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
  infoBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.PRIMARY_LIGHT, borderRadius: 12, padding: 12, marginBottom: 20, gap: 10 },
  infoText: { flex: 1, fontSize: 13, color: colors.TEXT_PRIMARY, lineHeight: 18 },
});