<<<<<<< HEAD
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
import { setUserData } from '../store/userStore';

export default function LoginScreen({ navigation }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleSubmit = () => {
    if (isRegister && !name.trim()) {
      setErrorText('Введите ваше имя');
      return;
    }
    if (!email.trim()) {
      setErrorText('Введите электронную почту');
      return;
    }
    if (password.length < 6) {
      setErrorText('Пароль должен содержать минимум 6 символов');
      return;
    }

    // Сохраняем введённые имя и почту для Профиля
    const displayName = isRegister
      ? name.trim()
      : email.split('@')[0]; // Если обычный вход, берём имя из начала почты

    setUserData(displayName, email.trim());
    setErrorText('');
    navigation.replace('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoWrapper}>
          <Image
            source={require('../assets/icon.png')}
            style={styles.logoImage}
          />
          <Text style={styles.title}>
            {isRegister ? 'Регистрация' : 'АкваБаланс'}
          </Text>
          <Text style={styles.subtitle}>
            {isRegister
              ? 'Создайте аккаунт для контроля водного баланса'
              : 'Следите за водным режимом каждый день'}
          </Text>
        </View>

        {isRegister && (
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

        <Text style={styles.label}>Пароль</Text>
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

        {errorText ? <Text style={styles.errorLabel}>{errorText}</Text> : null}

        <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryButtonText}>
            {isRegister ? 'Зарегистрироваться' : 'Войти'}
          </Text>
        </TouchableOpacity>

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
    marginBottom: 16,
    gap: 10,
  },
  inputError: {
    borderColor: COLORS.error,
    borderWidth: 1.5,
    marginBottom: 6,
  },
  errorLabel: {
    color: COLORS.error,
    fontSize: SIZES.caption,
    marginBottom: 14,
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
    marginTop: 8,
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
=======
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
import { setUserData } from '../store/userStore';

export default function LoginScreen({ navigation }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleSubmit = () => {
    if (isRegister && !name.trim()) {
      setErrorText('Введите ваше имя');
      return;
    }
    if (!email.trim()) {
      setErrorText('Введите электронную почту');
      return;
    }
    if (password.length < 6) {
      setErrorText('Пароль должен содержать минимум 6 символов');
      return;
    }

    // Сохраняем введённые имя и почту для Профиля
    const displayName = isRegister
      ? name.trim()
      : email.split('@')[0]; // Если обычный вход, берём имя из начала почты

    setUserData(displayName, email.trim());
    setErrorText('');
    navigation.replace('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoWrapper}>
          <Image
            source={require('../assets/icon.png')}
            style={styles.logoImage}
          />
          <Text style={styles.title}>
            {isRegister ? 'Регистрация' : 'АкваБаланс'}
          </Text>
          <Text style={styles.subtitle}>
            {isRegister
              ? 'Создайте аккаунт для контроля водного баланса'
              : 'Следите за водным режимом каждый день'}
          </Text>
        </View>

        {isRegister && (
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

        <Text style={styles.label}>Пароль</Text>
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

        {errorText ? <Text style={styles.errorLabel}>{errorText}</Text> : null}

        <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
          <Text style={styles.primaryButtonText}>
            {isRegister ? 'Зарегистрироваться' : 'Войти'}
          </Text>
        </TouchableOpacity>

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
    marginBottom: 16,
    gap: 10,
  },
  inputError: {
    borderColor: COLORS.error,
    borderWidth: 1.5,
    marginBottom: 6,
  },
  errorLabel: {
    color: COLORS.error,
    fontSize: SIZES.caption,
    marginBottom: 14,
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
    marginTop: 8,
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
>>>>>>> 1724ce9aba081e3993dea258893a13535f2bc88d
});