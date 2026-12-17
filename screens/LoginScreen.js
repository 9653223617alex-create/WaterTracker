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
import { registerUser, loginUser, resetPassword } from '../store/userStore';

export default function LoginScreen({ navigation }) {
  // Режимы: 'login' | 'register' | 'forgot'
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [successText, setSuccessText] = useState('');

  const switchMode = (newMode) => {
    setMode(newMode);
    setErrorText('');
    setSuccessText('');
  };

    const handleSubmit = async () => {
    setErrorText('');
    setSuccessText('');

    if (mode === 'register' && !name.trim()) {
      setErrorText('Введите ваше имя');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorText('Введите корректную почту');
      return;
    }
    if (password.length < 6) {
      setErrorText('Минимум 6 символов');
      return;
    }

    if (mode === 'forgot') {
      const result = await resetPassword(email, password);
      if (!result.success) {
        setErrorText(result.error);
        return;
      }
      setPassword('');
      setMode('login');
      setSuccessText('Пароль обновлён! Войдите с новым паролем');
      return;
    }

    if (mode === 'register') {
      const result = await registerUser(name, email, password);
      if (!result.success) {
        setErrorText(result.error);
        return;
      }
    } else {
      const result = await loginUser(email, password);
      if (!result.success) {
        setErrorText(result.error);
        return;
      }
    }

    navigation.replace('MainTabs');
  };
 

  const getTitle = () => {
    if (mode === 'register') return 'Регистрация';
    if (mode === 'forgot') return 'Сброс пароля';
    return 'АкваБаланс';
  };

  const getSubtitle = () => {
    if (mode === 'register') return 'Создайте аккаунт для контроля водного баланса';
    if (mode === 'forgot') return 'Укажите почту аккаунта и задайте новый пароль';
    return 'Войдите в свой аккаунт';
  };

  const getButtonText = () => {
    if (mode === 'register') return 'Зарегистрироваться';
    if (mode === 'forgot') return 'Сохранить новый пароль';
    return 'Войти';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoWrapper}>
          <Image
            source={require('../assets/icon.png')}
            style={styles.logoImage}
          />
          <Text style={styles.title}>{getTitle()}</Text>
          <Text style={styles.subtitle}>{getSubtitle()}</Text>
        </View>

        {mode === 'register' && (
          <>
            <Text style={styles.label}>Ваше имя</Text>
            <View style={styles.inputBox}>
              <Ionicons name="person-outline" size={20} color={COLORS.textMuted} />
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  setErrorText('');
                }}
                placeholder="Например: Анастасия"
                placeholderTextColor={COLORS.textMuted}
              />
            </View>
          </>
        )}

        <Text style={styles.label}>Электронная почта</Text>
        <View style={styles.inputBox}>
          <Ionicons name="mail-outline" size={20} color={COLORS.textMuted} />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setErrorText('');
            }}
            placeholder="Введите вашу почту"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {email.length > 0 && (
            <TouchableOpacity onPress={() => setEmail('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.label}>
          {mode === 'forgot' ? 'Новый пароль' : 'Пароль'}
        </Text>
        <View style={[styles.inputBox, errorText ? styles.inputError : null]}>
          <Ionicons name="lock-closed-outline" size={20} color={COLORS.textMuted} />
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setErrorText('');
            }}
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

        {/* Одна общая строка: ошибка слева и «Забыли пароль?» справа */}
        {(errorText || mode === 'login') && (
          <View style={styles.helperRow}>
            <Text style={styles.errorLabel}>{errorText}</Text>
            {mode === 'login' && (
              <TouchableOpacity onPress={() => switchMode('forgot')}>
                <Text style={styles.forgotLinkText}>Забыли пароль?</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {successText ? <Text style={styles.successLabel}>{successText}</Text> : null}

        <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryButtonText}>{getButtonText()}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.outlineButton}
          onPress={() =>
            switchMode(mode === 'login' ? 'register' : 'login')
          }
        >
          <Text style={styles.outlineButtonText}>
            {mode === 'login' ? 'Создать аккаунт' : 'Вернуться ко входу'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  logoWrapper: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoImage: {
    width: 72,
    height: 72,
    borderRadius: 20,
    marginBottom: 14,
  },
  title: {
    fontSize: SIZES.h1,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: SIZES.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  label: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 8,
    gap: 10,
  },
  inputError: {
    borderColor: COLORS.error,
    borderWidth: 1.5,
  },
  helperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
    gap: 8,
  },
  errorLabel: {
    flex: 1,
    color: COLORS.error,
    fontSize: SIZES.caption,
  },
  forgotLinkText: {
    color: COLORS.primary,
    fontSize: SIZES.caption,
    fontWeight: '600',
  },
  successLabel: {
    color: '#16A34A',
    fontSize: SIZES.caption,
    fontWeight: '600',
    marginBottom: 12,
  },
  input: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: SIZES.body,
    fontWeight: '600',
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButtonText: {
    color: COLORS.textPrimary,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
});