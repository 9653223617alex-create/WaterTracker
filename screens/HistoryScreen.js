import React, { useState } from 'react';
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
// Подключаем глобальные сторы Zustand
import { useWaterStore } from '../store/useWaterStore';
import { useAuthStore } from '../store/useAuthStore';
import AppCard from '../components/ui/AppCard';
import StatusBadge from '../components/ui/StatusBadge';

const WEEK_DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTH_DAYS = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31, null, null, null,
];

export default function HistoryScreen() {
  const todayNumber = new Date().getDate();
  const [selectedDay, setSelectedDay] = useState(todayNumber);

  // Достаём список всех записей и дневную цель из Zustand
  const drinks = useWaterStore((state) => state.drinks);
  const dailyGoal = useAuthStore((state) => state.dailyGoal);

   // Базовая история за прошедшие дни месяца (чтобы в календаре сразу отображались индикаторы)
  const baseHistory = {
    2: { ml: 2200, goal: dailyGoal },
    4: { ml: 1500, goal: dailyGoal },
    5: { ml: 2350, goal: dailyGoal },
    8: { ml: 2200, goal: dailyGoal },
    10: { ml: 1200, goal: dailyGoal },
    12: { ml: 2400, goal: dailyGoal },
    15: { ml: 2200, goal: dailyGoal },
    18: { ml: 1800, goal: dailyGoal },
    20: { ml: 2250, goal: dailyGoal },
    22: { ml: 2300, goal: dailyGoal },
    24: { ml: 1900, goal: dailyGoal },
  };

  // Накладываем реальные выпитые напитки пользователя из Zustand поверх базовой истории
  const historyMap = drinks.reduce(
    (acc, item) => {
      const d = item.day || todayNumber;
      if (!acc[d]) {
        acc[d] = { ml: 0, goal: dailyGoal };
      }
      acc[d].ml += item.effectiveVolume;
      return acc;
    },
    { ...baseHistory }
  ); 

  const dayData = historyMap[selectedDay] || { ml: 0, goal: dailyGoal };
  const percent = Math.min(100, Math.round((dayData.ml / dayData.goal) * 100));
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

        <AppCard style={styles.calendarCard}>
          <View style={styles.monthHeader}>
            <Text style={styles.monthTitle}>Декабрь 2026</Text>
            <View style={styles.legend}>
              <View style={styles.legendDot} />
              <Text style={styles.legendText}>Цель выполнена</Text>
            </View>
          </View>

          <View style={styles.weekRow}>
            {WEEK_DAYS.map((day) => (
              <Text key={day} style={styles.weekDayText}>{day}</Text>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {MONTH_DAYS.map((day, idx) => {
              if (!day) return <View key={idx} style={styles.dayCell} />;

              const isSelected = day === selectedDay;
              const info = historyMap[day];
              const isGoalDone = info && info.ml >= info.goal;

              return (
                <TouchableOpacity
                  key={idx}
                  style={[styles.dayCell, isSelected && styles.dayCellSelected]}
                  onPress={() => setSelectedDay(day)}
                >
                  <Text style={[styles.dayText, isSelected && styles.dayTextSelected]}>
                    {day}
                  </Text>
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

        <AppCard style={styles.detailCard}>
          <View style={styles.detailTop}>
            <View style={styles.dateRow}>
              <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
              <Text style={styles.dateTitle}>
                {selectedDay} декабря {selectedDay === todayNumber ? '(Сегодня)' : ''}
              </Text>
            </View>
            <StatusBadge status={status} />
          </View>

          <Text style={styles.mlText}>
            Выпито: <Text style={styles.mlBold}>{dayData.ml}</Text> / {dayData.goal} мл ({percent}%)
          </Text>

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
  monthHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  monthTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#16A34A' },
  legendText: { fontSize: 12, color: COLORS.textSecondary },
  weekRow: { flexDirection: 'row', marginBottom: 8 },
  weekDayText: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '600', color: COLORS.textMuted },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: { width: '14.28%', height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 12, marginBottom: 2 },
  dayCellSelected: { backgroundColor: COLORS.primary },
  dayText: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  dayTextSelected: { color: '#FFFFFF', fontWeight: '700' },
  dot: { width: 5, height: 5, borderRadius: 3, marginTop: 2 },
  detailCard: { padding: 18 },
  detailTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary },
  mlText: { fontSize: SIZES.body, color: COLORS.textSecondary, marginBottom: 10 },
  mlBold: { fontWeight: '700', color: COLORS.textPrimary },
  barBg: { height: 8, backgroundColor: COLORS.background, borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
});