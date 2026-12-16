<<<<<<< HEAD
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import DrinkCard from '../components/DrinkCard';
import { COLORS, SIZES } from '../constants/theme';

const WEEK_DATA = [
  { day: 'Пн', value: 1900, percent: 86 },
  { day: 'Вт', value: 2200, percent: 100 },
  { day: 'Ср', value: 1650, percent: 75 },
  { day: 'Чт', value: 2100, percent: 95 },
  { day: 'Пт', value: 2300, percent: 100 },
  { day: 'Сб', value: 1800, percent: 82 },
  { day: 'Вс', value: 0, percent: 8, active: true },
];

const YESTERDAY_DRINKS = [
  {
    id: '101',
    name: 'Чистая вода',
    time: 'Вчера • 19:40',
    volume: 300,
    effectiveVolume: 300,
    badge: 'Вода 100%',
    icon: 'water',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    note: 'Вечерний стакан воды',
    photo: 'https://yandex.net',
  },
  {
    id: '102',
    name: 'Мятный чай',
    time: 'Вчера • 16:15',
    volume: 250,
    effectiveVolume: 225,
    badge: 'Гидратация 90%',
    icon: 'leaf',
    color: '#16A34A',
    bgColor: '#DCFCE7',
    note: 'Травяной чай без сахара',
    photo: 'https://dreamstime.com',
  },
];

export default function HistoryScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>История и статистика</Text>
        <Text style={styles.headerSubtitle}>Динамика водного баланса за неделю</Text>

        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <View>
              <Text style={styles.chartLabel}>Среднее в день</Text>
              <Text style={styles.chartValue}>1 920 мл</Text>
            </View>
            <View style={styles.goalPill}>
              <Text style={styles.goalPillText}>Цель: 2 200 мл</Text>
            </View>
          </View>

          <View style={styles.barsRow}>
            {WEEK_DATA.map((item) => (
              <View key={item.day} style={styles.barCol}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: `${item.percent}%`,
                        backgroundColor: item.active
                          ? COLORS.primary
                          : item.percent === 100
                          ? COLORS.success
                          : '#7DD3FC',
                      },
                    ]}
                  />
                </View>
                <Text
                  style={[
                    styles.dayLabel,
                    item.active && { color: COLORS.primary, fontWeight: '700' },
                  ]}
                >
                  {item.day}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Вчера, 14 декабря</Text>
        {YESTERDAY_DRINKS.map((item) => (
          <DrinkCard
            key={item.id}
            item={item}
            onPress={() => navigation.navigate('Detail', { drink: item })}
          />
        ))}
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
  },
  headerSubtitle: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 20,
  },
  chartCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  chartLabel: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  chartValue: {
    fontSize: SIZES.h1,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  goalPill: {
    backgroundColor: COLORS.primaryLight,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 100,
  },
  goalPillText: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.primary,
  },
  barsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 130,
    alignItems: 'flex-end',
  },
  barCol: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    width: 16,
    height: 100,
    backgroundColor: '#F1F5F9',
    borderRadius: 100,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    marginBottom: 8,
  },
  barFill: {
    width: '100%',
    borderRadius: 100,
  },
  dayLabel: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
=======
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import DrinkCard from '../components/DrinkCard';
import { COLORS, SIZES } from '../constants/theme';

const WEEK_DATA = [
  { day: 'Пн', value: 1900, percent: 86 },
  { day: 'Вт', value: 2200, percent: 100 },
  { day: 'Ср', value: 1650, percent: 75 },
  { day: 'Чт', value: 2100, percent: 95 },
  { day: 'Пт', value: 2300, percent: 100 },
  { day: 'Сб', value: 1800, percent: 82 },
  { day: 'Вс', value: 0, percent: 8, active: true },
];

const YESTERDAY_DRINKS = [
  {
    id: '101',
    name: 'Чистая вода',
    time: 'Вчера • 19:40',
    volume: 300,
    effectiveVolume: 300,
    badge: 'Вода 100%',
    icon: 'water',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    note: 'Вечерний стакан воды',
    photo: 'https://yandex.net',
  },
  {
    id: '102',
    name: 'Мятный чай',
    time: 'Вчера • 16:15',
    volume: 250,
    effectiveVolume: 225,
    badge: 'Гидратация 90%',
    icon: 'leaf',
    color: '#16A34A',
    bgColor: '#DCFCE7',
    note: 'Травяной чай без сахара',
    photo: 'https://dreamstime.com',
  },
];

export default function HistoryScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>История и статистика</Text>
        <Text style={styles.headerSubtitle}>Динамика водного баланса за неделю</Text>

        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <View>
              <Text style={styles.chartLabel}>Среднее в день</Text>
              <Text style={styles.chartValue}>1 920 мл</Text>
            </View>
            <View style={styles.goalPill}>
              <Text style={styles.goalPillText}>Цель: 2 200 мл</Text>
            </View>
          </View>

          <View style={styles.barsRow}>
            {WEEK_DATA.map((item) => (
              <View key={item.day} style={styles.barCol}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: `${item.percent}%`,
                        backgroundColor: item.active
                          ? COLORS.primary
                          : item.percent === 100
                          ? COLORS.success
                          : '#7DD3FC',
                      },
                    ]}
                  />
                </View>
                <Text
                  style={[
                    styles.dayLabel,
                    item.active && { color: COLORS.primary, fontWeight: '700' },
                  ]}
                >
                  {item.day}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Вчера, 14 декабря</Text>
        {YESTERDAY_DRINKS.map((item) => (
          <DrinkCard
            key={item.id}
            item={item}
            onPress={() => navigation.navigate('Detail', { drink: item })}
          />
        ))}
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
  },
  headerSubtitle: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 20,
  },
  chartCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  chartLabel: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  chartValue: {
    fontSize: SIZES.h1,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  goalPill: {
    backgroundColor: COLORS.primaryLight,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 100,
  },
  goalPillText: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.primary,
  },
  barsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 130,
    alignItems: 'flex-end',
  },
  barCol: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    width: 16,
    height: 100,
    backgroundColor: '#F1F5F9',
    borderRadius: 100,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    marginBottom: 8,
  },
  barFill: {
    width: '100%',
    borderRadius: 100,
  },
  dayLabel: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
>>>>>>> 1724ce9aba081e3993dea258893a13535f2bc88d
});