<<<<<<< HEAD
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Switch,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { userStore } from '../store/userStore';

export default function ProfileScreen({ navigation }) {
  const [goal, setGoal] = useState(2200);
  const [reminders, setReminders] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Профиль</Text>

        {/* Карточка пользователя с вашей почтой и именем */}
        <View style={styles.userCard}>
          <Image
            source={{
              uri: 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg',
            }}
            style={styles.avatar}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{userStore.name}</Text>
            <Text style={styles.userEmail}>{userStore.email}</Text>
            <View style={styles.streakBadge}>
              <Ionicons name="flame" size={14} color={COLORS.warning} />
              <Text style={styles.streakText}>Серия: 7 дней подряд</Text>
            </View>
          </View>
        </View>

        {/* Настройка дневной нормы */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Дневная норма воды</Text>
          <Text style={styles.cardSubtitle}>
            Рассчитано с учётом вашей активности
          </Text>

          <View style={styles.goalControls}>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setGoal(Math.max(1000, goal - 100))}
            >
              <Ionicons name="remove" size={22} color={COLORS.primary} />
            </TouchableOpacity>

            <Text style={styles.goalValue}>{goal} мл</Text>

            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setGoal(Math.min(4500, goal + 100))}
            >
              <Ionicons name="add" size={22} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Настройки уведомлений */}
        <View style={styles.card}>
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
              onValueChange={setReminders}
              trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
            />
          </View>
        </View>

        {/* Кнопка выхода */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace('Login')}
        >
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Выйти из аккаунта</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    padding: SIZES.padding,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 20,
  },
  userCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.primaryLight,
  },
  userName: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  userEmail: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 8,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.warningLight,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  streakText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.warning,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  cardSubtitle: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 16,
  },
  goalControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    borderRadius: 14,
    padding: 8,
  },
  stepBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalValue: {
    fontSize: SIZES.h1,
    fontWeight: '700',
    color: COLORS.primary,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  settingDesc: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.errorLight,
    height: 50,
    borderRadius: 14,
    marginTop: 8,
  },
  logoutText: {
    color: COLORS.error,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
=======
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Switch,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { userStore } from '../store/userStore';

export default function ProfileScreen({ navigation }) {
  const [goal, setGoal] = useState(2200);
  const [reminders, setReminders] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Профиль</Text>

        {/* Карточка пользователя с вашей почтой и именем */}
        <View style={styles.userCard}>
          <Image
            source={{
              uri: 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg',
            }}
            style={styles.avatar}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{userStore.name}</Text>
            <Text style={styles.userEmail}>{userStore.email}</Text>
            <View style={styles.streakBadge}>
              <Ionicons name="flame" size={14} color={COLORS.warning} />
              <Text style={styles.streakText}>Серия: 7 дней подряд</Text>
            </View>
          </View>
        </View>

        {/* Настройка дневной нормы */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Дневная норма воды</Text>
          <Text style={styles.cardSubtitle}>
            Рассчитано с учётом вашей активности
          </Text>

          <View style={styles.goalControls}>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setGoal(Math.max(1000, goal - 100))}
            >
              <Ionicons name="remove" size={22} color={COLORS.primary} />
            </TouchableOpacity>

            <Text style={styles.goalValue}>{goal} мл</Text>

            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => setGoal(Math.min(4500, goal + 100))}
            >
              <Ionicons name="add" size={22} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Настройки уведомлений */}
        <View style={styles.card}>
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
              onValueChange={setReminders}
              trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
            />
          </View>
        </View>

        {/* Кнопка выхода */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace('Login')}
        >
          <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Выйти из аккаунта</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    padding: SIZES.padding,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 20,
  },
  userCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.primaryLight,
  },
  userName: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  userEmail: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 8,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.warningLight,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  streakText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.warning,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  cardSubtitle: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 16,
  },
  goalControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    borderRadius: 14,
    padding: 8,
  },
  stepBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalValue: {
    fontSize: SIZES.h1,
    fontWeight: '700',
    color: COLORS.primary,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingTitle: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  settingDesc: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.errorLight,
    height: 50,
    borderRadius: 14,
    marginTop: 8,
  },
  logoutText: {
    color: COLORS.error,
    fontSize: SIZES.body,
    fontWeight: '600',
  },
>>>>>>> 1724ce9aba081e3993dea258893a13535f2bc88d
});