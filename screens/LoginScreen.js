import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { userStore } from '../store/userStore';
// Подключаем атомарные компоненты из нашего UI-Kit
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

export default function LoginScreen({ navigation }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorText, setErrorText] = useState('');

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

    if (isRegister) {
      userStore.name = name.trim();
    }
    userStore.email = email.trim();
    setErrorText('');
    navigation.replace('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoWrapper}>
          <Image source={require('../assets/icon.png')} style={styles.logoImage} />
          <Text style={styles.title}>{isRegister ? 'Регистрация' : 'АкваБаланс'}</Text>
          <Text style={styles.subtitle}>
            {isRegister
              ? 'Создайте аккаунт для контроля водного баланса'
              : 'Войдите в свой аккаунт'}
          </Text>
        </View>

        {isRegister && (
          <AppInput
            label="Ваше имя"
            icon="person-outline"
            value={name}
            onChangeText={setName}
            placeholder="Введите ваше имя"
          />
        )}

        <AppInput
          label="Электронная почта"
          icon="mail-outline"
          value={email}
          onChangeText={setEmail}
          placeholder="Введите вашу почту"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <AppInput
          label="Пароль"
          icon="lock-closed-outline"
          isPassword
          value={password}
          onChangeText={setPassword}
          placeholder="Минимум 6 символов"
          error={errorText}
        />

        <AppButton
          title={isRegister ? 'Зарегистрироваться' : 'Войти'}
          onPress={handleSubmit}
          style={{ marginTop: 8, marginBottom: 12 }}
        />

        <AppButton
          title={isRegister ? 'Уже есть аккаунт? Войти' : 'Создать аккаунт'}
          variant="outline"
          onPress={() => {
            setIsRegister(!isRegister);
            setErrorText('');
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { flex: 1, paddingHorizontal: 20, justifyContent: 'center' },
  logoWrapper: { alignItems: 'center', marginBottom: 24 },
  logoImage: { width: 72, height: 72, borderRadius: 20, marginBottom: 14 },
  title: { fontSize: SIZES.h1, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 6 },
  subtitle: { fontSize: SIZES.body, color: COLORS.textSecondary, textAlign: 'center' },
});