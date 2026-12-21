import React, { useState, useEffect } from 'react';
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
// Подключаем общее хранилище пользователя, где лежат имя, почта и текущая норма воды
import { userStore } from '../store/userStore';

// Подключаем атомарные компоненты из нашего UI-Kit (День 4)
import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import AppBottomSheet from '../components/ui/AppBottomSheet';

export default function ProfileScreen({ navigation }) {
  // Стейт текущей дневной нормы воды (берём начальное значение из userStore)
  const [goal, setGoal] = useState(userStore.goal);
  // Стейт переключателя уведомлений (включено / выключено)
  const [reminders, setReminders] = useState(true);
  // Стейт видимости нижней выпадающей шторки AppBottomSheet
  const [sheetVisible, setSheetVisible] = useState(false);
  // Стейт текстового поля внутри шторки для ручного ввода нормы
  const [customGoalInput, setCustomGoalInput] = useState(String(userStore.goal));

  // Слушатель фокуса экрана: при каждом переходе на вкладку «Профиль»
  // синхронизируем значение дневной нормы с userStore
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setGoal(userStore.goal);
    });
    return unsubscribe;
  }, [navigation]);

  // Обновляем норму воды и в состоянии экрана, и в общем userStore (чтобы её видел главный экран)
  const updateGoal = (newVal) => {
    setGoal(newVal);
    userStore.goal = newVal;
  };

  // Сохранение нормы, введённой вручную в нижней шторке AppBottomSheet
  const handleSaveCustomGoal = () => {
    const parsed = parseInt(customGoalInput, 10);
    // Проверяем, что число находится в разумных пределах (от 500 до 6000 мл)
    if (parsed >= 500 && parsed <= 6000) {
      updateGoal(parsed);
    }
    setSheetVisible(false); // Закрываем шторку
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Профиль</Text>

        {/* 1. Карточка пользователя на базе AppCard с аватаркой, именем и почтой */}
        <AppCard style={styles.userCard}>
          <Image
            source={{
              uri: 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg',
            }}
            style={styles.avatar}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{userStore.name}</Text>
            <Text style={styles.userEmail}>{userStore.email}</Text>
          </View>
        </AppCard>

        {/* 2. Кликабельная AppCard: нажатие на карточку открывает шторку AppBottomSheet */}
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

          {/* Кнопки быстрого уменьшения (-100 мл) и увеличения (+100 мл) нормы */}
          <View style={styles.goalControls}>
            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => updateGoal(Math.max(1000, goal - 100))}
            >
              <Ionicons name="remove" size={22} color={COLORS.primary} />
            </TouchableOpacity>

            <Text style={styles.goalValue}>{goal} мл</Text>

            <TouchableOpacity
              style={styles.stepBtn}
              onPress={() => updateGoal(Math.min(4500, goal + 100))}
            >
              <Ionicons name="add" size={22} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </AppCard>

        {/* 3. Карточка настройки уведомлений на базе AppCard */}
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
              onValueChange={setReminders}
              trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
            />
          </View>
        </AppCard>

        {/* 4. Кнопка выхода из аккаунта на базе AppButton с вариантом 'danger' */}
        <AppButton
          title="Выйти из аккаунта"
          variant="danger"
          leftIcon="log-out-outline"
          onPress={() => navigation.replace('Login')}
          style={{ marginTop: 8 }}
        />
      </ScrollView>

      {/* 5. Выпадающая снизу шторка AppBottomSheet для ручного ввода дневной нормы */}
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
        <AppButton
          title="Применить"
          variant="primary"
          onPress={handleSaveCustomGoal}
        />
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