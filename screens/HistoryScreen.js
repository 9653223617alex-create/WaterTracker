import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
// Подключаем общее хранилище, чтобы видеть актуальный прогресс за сегодня
import { userStore } from '../store/userStore';
// Подключаем атомарные компоненты из нашего UI-Kit
import AppCard from '../components/ui/AppCard';
import StatusBadge from '../components/ui/StatusBadge';

// Заголовки дней недели для шапки календаря
const WEEK_DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

// Сетка чисел на Декабрь 2026 года (1 декабря приходится на вторник, поэтому первая ячейка null)
const MONTH_DAYS = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31, null, null, null,
];

// Архивные данные за прошедшие дни до текущей даты (21 декабря)
const PAST_DAYS = {
  16: { ml: 2200, goal: 2200 },
  17: { ml: 1850, goal: 2200 },
  18: { ml: 2300, goal: 2200 },
  19: { ml: 1500, goal: 2200 },
  20: { ml: 2200, goal: 2200 },
};

export default function HistoryScreen({ navigation }) {
  // Автоматически определяем сегодняшнее число месяца из системных часов устройства (21)
  const todayNumber = new Date().getDate();

  // Выбранный в календаре день (по умолчанию открывается сегодняшнее число)
  const [selectedDay, setSelectedDay] = useState(todayNumber);
  // Локальные состояния для актуальных показателей за сегодня
  const [todayCurrent, setTodayCurrent] = useState(userStore.current);
  const [todayGoal, setTodayGoal] = useState(userStore.goal);

  // Слушатель фокуса вкладки: каждый раз при переходе на «История»
  // обновляем данные за сегодня из userStore (если пользователь выпил воду на главном экране)
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setTodayCurrent(userStore.current);
      setTodayGoal(userStore.goal);
    });
    return unsubscribe;
  }, [navigation]);

  // Объединяем архив прошлых дней с живыми данными за сегодняшнее число
  const historyMap = {
    ...PAST_DAYS,
    [todayNumber]: { ml: todayCurrent, goal: todayGoal },
  };

  // Получаем статистику для выбранного пользователем дня (если записей не было — ставим 0 мл)
  const dayData = historyMap[selectedDay] || { ml: 0, goal: todayGoal };

  // Считаем процент выполнения нормы для полосы прогресса
  const percent = Math.min(100, Math.round((dayData.ml / dayData.goal) * 100));

  // Определяем статус для компонента StatusBadge:
  // 'completed' — цель выполнена (зелёный)
  // 'in_progress' — выпита часть нормы (голубой)
  // 'pending' — записей за этот день нет (оранжевый)
  const status =
    dayData.ml >= dayData.goal
      ? 'completed'
      : dayData.ml > 0
      ? 'in_progress'
      : 'pending';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>История</Text>
        <Text style={styles.subtitle}>Выберите дату для просмотра статистики</Text>

        {/* 1. Карточка календаря на базе компонента AppCard */}
        <AppCard style={styles.calendarCard}>
          {/* Заголовок месяца и легенда */}
          <View style={styles.monthHeader}>
            <Text style={styles.monthTitle}>Декабрь 2026</Text>
            <View style={styles.legend}>
              <View style={styles.legendDot} />
              <Text style={styles.legendText}>Цель выполнена</Text>
            </View>
          </View>

          {/* Строка с названиями дней недели */}
          <View style={styles.weekRow}>
            {WEEK_DAYS.map((day) => (
              <Text key={day} style={styles.weekDayText}>
                {day}
              </Text>
            ))}
          </View>

          {/* Сетка всех чисел месяца */}
          <View style={styles.daysGrid}>
            {MONTH_DAYS.map((day, idx) => {
              // Для пустых ячеек в начале и конце месяца рисуем пустой блок
              if (!day) return <View key={idx} style={styles.dayCell} />;

              const isSelected = day === selectedDay; // Выбран ли этот день сейчас
              const info = historyMap[day];           // Есть ли записи за этот день
              const isGoalDone = info && info.ml >= info.goal; // Выполнена ли норма

              return (
                <TouchableOpacity
                  key={idx}
                  style={[styles.dayCell, isSelected && styles.dayCellSelected]}
                  onPress={() => setSelectedDay(day)}
                >
                  <Text
                    style={[
                      styles.dayText,
                      isSelected && styles.dayTextSelected,
                    ]}
                  >
                    {day}
                  </Text>

                  {/* Маленькая цветная точка под числом, если в этот день пили воду */}
                  {info && (
                    <View
                      style={[
                        styles.dot,
                        {
                          backgroundColor: isSelected
                            ? '#FFFFFF'
                            : isGoalDone
                            ? '#16A34A'
                            : COLORS.primary,
                        },
                      ]}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </AppCard>

        {/* 2. Нижняя карточка со статистикой выбранного дня на базе AppCard и StatusBadge */}
        <AppCard style={styles.detailCard}>
          <View style={styles.detailTop}>
            <View style={styles.dateRow}>
              <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
              <Text style={styles.dateTitle}>
                {selectedDay} декабря {selectedDay === todayNumber ? '(Сегодня)' : ''}
              </Text>
            </View>
            {/* Динамический статусный бейдж из нашего UI-Kit */}
            <StatusBadge status={status} />
          </View>

          <Text style={styles.mlText}>
            Выпито: <Text style={styles.mlBold}>{dayData.ml}</Text> / {dayData.goal} мл ({percent}%)
          </Text>

          {/* Горизонтальная шкала прогресса за выбранный день */}
          <View style={styles.barBg}>
            <View
              style={[
                styles.barFill,
                {
                  width: `${percent}%`,
                  backgroundColor: dayData.ml >= dayData.goal ? '#16A34A' : COLORS.primary,
                },
              ]}
            />
          </View>
        </AppCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 40 },
  headerTitle: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary },
  subtitle: { fontSize: SIZES.body, color: COLORS.textSecondary, marginTop: 2, marginBottom: 16 },
  calendarCard: { marginBottom: 16, padding: 16 },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  monthTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#16A34A' },
  legendText: { fontSize: 12, color: COLORS.textSecondary },
  weekRow: { flexDirection: 'row', marginBottom: 8 },
  weekDayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: {
    width: '14.28%', // Ровно 1/7 ширины строки (7 дней недели)
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    marginBottom: 2,
  },
  dayCellSelected: { backgroundColor: COLORS.primary },
  dayText: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  dayTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  dot: { width: 4, height: 4, borderRadius: 2, marginTop: 2 },
  detailCard: { padding: 18 },
  detailTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  mlText: { fontSize: SIZES.body, color: COLORS.textSecondary, marginBottom: 10 },
  mlBold: { fontWeight: '700', color: COLORS.textPrimary },
  barBg: {
    height: 8,
    backgroundColor: COLORS.background,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: 4 },
});