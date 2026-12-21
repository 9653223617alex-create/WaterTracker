import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { useAuthStore } from '../store/useAuthStore';

import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import AppBottomSheet from '../components/ui/AppBottomSheet';

export default function ProfileScreen({ navigation }) {
  // Подключаем глобальное состояние профиля из Zustand + AsyncStorage
  const user = useAuthStore((state) => state.user);
  const goal = useAuthStore((state) => state.dailyGoal);
  const setDailyGoal = useAuthStore((state) => state.setDailyGoal);
  const reminders = useAuthStore((state) => state.remindersEnabled);
  const toggleReminders = useAuthStore((state) => state.toggleReminders);
  const logout = useAuthStore((state) => state.logout);

  const [sheetVisible, setSheetVisible] = useState(false);
  const [customGoalInput, setCustomGoalInput] = useState(String(goal));

  const handleSaveCustomGoal = () => {
    const parsed = parseInt(customGoalInput, 10);
    if (parsed >= 500 && parsed <= 6000) {
      setDailyGoal(parsed);
    }
    setSheetVisible(false);
  };

  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Профиль</Text>

        {/* Карточка пользователя */}
        <AppCard style={styles.userCard}>
          <Image source={{ uri: 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg'  }} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        </AppCard>

        {/* Карточка настройки дневной нормы */}
        <AppCard
          style={styles.card}
          onPress={() => {
            setCustomGoalInput(String(goal));
            setSheetVisible(true);
          }}
        >
          <View style={styles.goalHeader}>
            <View>
              <Text style={styles.cardTitle}>Дневная норма воды</Text>
              <Text style={styles.cardSubtitle}>Нажмите на карточку, чтобы ввести вручную</Text>
            </View>
            <Ionicons name="create-outline" size={20} color={COLORS.primary} />
          </View>

          <View style={styles.goalControls}>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setDailyGoal(Math.max(1000, goal - 100))}
            >
              <Ionicons name="remove" size={22} color={COLORS.primary} />
            </TouchableOpacity>

            <Text style={styles.goalValue}>{goal} мл</Text>

            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setDailyGoal(Math.min(4500, goal + 100))}
            >
              <Ionicons name="add" size={22} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </AppCard>

        {/* Карточка уведомлений */}
        <AppCard style={styles.card}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconBox, { backgroundColor: COLORS.primaryLight }]}>
                <Ionicons name="notifications-outline" size={20} color={COLORS.primary} />
              </View>
              <View>
                <Text style={styles.settingTitle}>Напоминания о воде</Text>
                <Text style={styles.settingDesc}>Каждые 2 часа с 09:00 до 21:00</Text>
              </View>
            </View>
            <Switch
              value={reminders}
              onValueChange={toggleReminders}
              trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
            />
          </View>
        </AppCard>

        {/* Кнопка выхода */}
        <AppButton
          title="Выйти из аккаунта"
          variant="danger"
          leftIcon="log-out-outline"
          onPress={handleLogout}
          style={{ marginTop: 8 }}
        />
      </ScrollView>

      {/* Выпадающая шторка ручного ввода нормы */}
      <AppBottomSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        title="Настройка дневной нормы"
      >
        <AppInput
          label="Введите целевой объём (от 500 до 6000 мл)"
          icon="water-outline"
          value={customGoalInput}
          onChangeText={setCustomGoalInput}
          keyboardType="numeric"
          placeholder="Например: 2500"
        />
        <AppButton title="Применить" variant="primary" onPress={handleSaveCustomGoal} />
      </AppBottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 40 },
  headerTitle: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 20 },
  userCard: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.primaryLight },
  userName: { fontSize: SIZES.h3, fontWeight: '700', color: COLORS.textPrimary },
  userEmail: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  card: { marginBottom: 16 },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
  cardTitle: { fontSize: SIZES.body, fontWeight: '700', color: COLORS.textPrimary },
  cardSubtitle: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  goalControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    borderRadius: 14,
    padding: 8,
  },
  stepBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.card, alignItems: 'center', justifyContent: 'center' },
  goalValue: { fontSize: SIZES.h1, fontWeight: '700', color: COLORS.primary },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  settingTitle: { fontSize: SIZES.body, fontWeight: '600', color: COLORS.textPrimary },
  settingDesc: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
});