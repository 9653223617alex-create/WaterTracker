import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Switch,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { useAuthStore } from '../store/useAuthStore';
import AppCard from '../components/ui/AppCard';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

export default function ProfileScreen({ navigation }) {
  // Достаём данные пользователя и настройки из хранилища Zustand
  const user = useAuthStore((state) => state.user);
  const dailyGoal = useAuthStore((state) => state.dailyGoal);
  const remindersEnabled = useAuthStore((state) => state.remindersEnabled);
  const setDailyGoal = useAuthStore((state) => state.setDailyGoal);
  const toggleReminders = useAuthStore((state) => state.toggleReminders);
  const logout = useAuthStore((state) => state.logout);

  // Локальное состояние поля ввода для редактирования дневной нормы
  const [goalInput, setGoalInput] = useState(String(dailyGoal));

  // Функция проверки и сохранения новой дневной нормы воды (в память и на сервер)
  const handleSaveGoal = () => {
    const num = parseInt(goalInput, 10);
    if (!num || num < 500 || num > 6000) {
      Alert.alert('Ошибка', 'Укажите норму от 500 до 6000 мл');
      return;
    }
    setDailyGoal(num);
    Alert.alert('Готово', `Новая дневная норма: ${num} мл`);
  };

  // Функция выхода из аккаунта: сбрасываем авторизацию и возвращаем на экран входа
  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.headerTitle}>Профиль</Text>

        {/* Карточка пользователя с локальной аватаркой avatars.jpg из папки assets */}
        <AppCard style={styles.userCard}>
          <Image source={require('../assets/avatars.jpg')} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        </AppCard>

        {/* Блок настройки ежедневной цели */}
        <AppCard style={styles.sectionCard}>
          <Text style={styles.cardTitle}>Дневная норма воды (мл)</Text>
          <AppInput
            icon="water-outline"
            value={goalInput}
            onChangeText={setGoalInput}
            keyboardType="numeric"
            placeholder="2200"
          />
          <AppButton title="Сохранить норму" onPress={handleSaveGoal} />
        </AppCard>

        {/* Переключатель напоминаний о приёме воды */}
        <AppCard style={styles.switchCard}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
            <Ionicons name="notifications-outline" size={22} color={COLORS.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.switchTitle}>Напоминания о воде</Text>
              <Text style={styles.switchSub}>Уведомления каждые 2 часа</Text>
            </View>
          </View>
          <Switch
            value={remindersEnabled}
            onValueChange={toggleReminders}
            trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
          />
        </AppCard>

        {/* Кнопка выхода из аккаунта */}
        <AppButton
          title="Выйти из аккаунта"
          variant="danger"
          leftIcon="log-out-outline"
          onPress={handleLogout}
          style={{ marginTop: 10 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 40, paddingBottom: 30 },
  headerTitle: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 16 },
  userCard: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#E2E8F0' },
  userName: { fontSize: SIZES.h3, fontWeight: '700', color: COLORS.textPrimary },
  userEmail: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  sectionCard: { marginBottom: 16 },
  cardTitle: { fontSize: SIZES.body, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 10 },
  switchCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  switchTitle: { fontSize: SIZES.body, fontWeight: '600', color: COLORS.textPrimary },
  switchSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
});