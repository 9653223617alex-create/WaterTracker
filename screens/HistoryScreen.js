import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

// Статистические данные за последние 7 дней для отрисовки графика
const WEEK_DATA = [
  { day: 'Пн', ml: 1900, goal: 2200 },
  { day: 'Вт', ml: 2200, goal: 2200 },
  { day: 'Ср', ml: 1650, goal: 2200 },
  { day: 'Чт', ml: 2300, goal: 2200 },
  { day: 'Пт', ml: 2050, goal: 2200 },
  { day: 'Сб', ml: 2200, goal: 2200 },
  { day: 'Вс', ml: 1400, goal: 2200 },
];

export default function HistoryScreen() {
  // Считаем средний объём за неделю через метод массива reduce
  const average = Math.round(
    WEEK_DATA.reduce((sum, item) => sum + item.ml, 0) / WEEK_DATA.length
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>История</Text>

        {/* Карточка со средним показателем за неделю */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Ionicons name="stats-chart" size={24} color={COLORS.primary} />
          </View>
          <View>
            <Text style={styles.summaryLabel}>Среднее за неделю</Text>
            <Text style={styles.summaryValue}>{average} мл / день</Text>
          </View>
        </View>

        {/* Карточка со столбчатым графиком по дням недели */}
        <View style={styles.chartCard}>
          <Text style={styles.cardTitle}>Активность за 7 дней</Text>
          <Text style={styles.cardSub}>Дневная цель: 2 200 мл</Text>

          <View style={styles.barsRow}>
            {WEEK_DATA.map((item) => {
              // Вычисляем высоту столбика в процентах (не выше 100%)
              const percent = Math.min(100, Math.round((item.ml / item.goal) * 100));
              // Если цель выполнена — столбик окрашивается в ярко-голубой цвет
              const isGoalReached = item.ml >= item.goal;

              return (
                <View key={item.day} style={styles.barColumn}>
                  <Text style={styles.barValue}>{item.ml}</Text>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          height: `${percent}%`,
                          backgroundColor: isGoalReached
                            ? COLORS.primary
                            : '#93C5FD',
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.barDay}>{item.day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Список записей по дням */}
        <Text style={styles.sectionTitle}>Детализация по дням</Text>
        {WEEK_DATA.map((item) => {
          const done = item.ml >= item.goal;
          return (
            <View key={item.day} style={styles.dayCard}>
              <View style={styles.dayLeft}>
                <Ionicons
                  name={done ? 'checkmark-circle' : 'time-outline'}
                  size={22}
                  color={done ? '#16A34A' : COLORS.textMuted}
                />
                <Text style={styles.dayName}>{item.day}</Text>
              </View>
              <Text style={styles.dayMl}>
                {item.ml} / {item.goal} мл
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 40 },
  headerTitle: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 16 },
  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryLabel: { fontSize: SIZES.caption, color: COLORS.textSecondary },
  summaryValue: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary, marginTop: 2 },
  chartCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 18,
    marginBottom: 22,
  },
  cardTitle: { fontSize: SIZES.body, fontWeight: '700', color: COLORS.textPrimary },
  cardSub: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginTop: 2, marginBottom: 18 },
  barsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 150,
    paddingTop: 16,
  },
  barColumn: { flex: 1, alignItems: 'center', gap: 6 },
  barValue: { fontSize: 10, color: COLORS.textSecondary },
  barTrack: {
    width: 18,
    height: 100,
    backgroundColor: COLORS.background,
    borderRadius: 9,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: { width: '100%', borderRadius: 9 },
  barDay: { fontSize: 12, fontWeight: '600', color: COLORS.textPrimary },
  sectionTitle: { fontSize: SIZES.h3, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  dayCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dayLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dayName: { fontSize: SIZES.body, fontWeight: '600', color: COLORS.textPrimary },
  dayMl: { fontSize: SIZES.caption, fontWeight: '600', color: COLORS.textSecondary },
});