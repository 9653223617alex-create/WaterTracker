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

// Начальный список выпитых напитков для демонстрации интерфейса
const INITIAL_DRINKS = [
  {
    id: '1',
    name: 'Чистая вода',
    time: 'Сегодня • 10:15',
    volume: 250,
    effectiveVolume: 250,
    icon: 'water',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    note: 'Утренний стакан воды',
  },
  {
    id: '2',
    name: 'Кофе',
    time: 'Сегодня • 12:30',
    volume: 200,
    effectiveVolume: 160,
    icon: 'cafe',
    color: '#B45309',
    bgColor: '#FEF3C7',
    note: 'Американо без сахара',
  },
];

export default function DashboardScreen({ route, navigation }) {
  const goal = 2200; // Дневная норма воды (мл)
  const [current, setCurrent] = useState(410);
  const [todayList, setTodayList] = useState(INITIAL_DRINKS);

  // Отслеживаем передачу новой записи со вкладки «Добавить» (ScannerScreen)
  useEffect(() => {
    if (route.params?.newDrink) {
      const item = route.params.newDrink;
      setCurrent((prev) => prev + item.effectiveVolume);
      setTodayList((prev) => [item, ...prev]);
    }
  }, [route.params?.newDrink]);

  // Вычисляем процент выполнения дневной нормы (не больше 100%)
  const percent = Math.min(100, Math.round((current / goal) * 100));

  // Быстрое добавление напитка по нажатию на нижние кнопки
  const handleQuickAdd = (name, volume, ratio, icon, color, bgColor) => {
    const effective = Math.round(volume * ratio);
    const now = new Date();
    const timeStr = `Сегодня • ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const newItem = {
      id: Date.now().toString(),
      name,
      time: timeStr,
      volume,
      effectiveVolume: effective,
      icon,
      color,
      bgColor,
      note: 'Быстрое добавление',
    };

    setCurrent((prev) => prev + effective);
    setTodayList((prev) => [newItem, ...prev]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>Сегодня</Text>

        {/* Карточка прогресса выполнения дневной нормы */}
        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.progressLabel}>Выпито за день</Text>
              <Text style={styles.progressValue}>
                {current} <Text style={styles.progressGoal}>/ {goal} мл</Text>
              </Text>
            </View>
            <View style={styles.percentBadge}>
              <Text style={styles.percentText}>{percent}%</Text>
            </View>
          </View>

          {/* Полоса прогресса */}
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: `${percent}%` }]} />
          </View>
        </View>

        {/* Блок быстрых кнопок в 1 клик */}
        <Text style={styles.sectionTitle}>Быстрое добавление</Text>
        <View style={styles.quickRow}>
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => handleQuickAdd('Вода', 200, 1, 'water', '#0284C7', '#E0F2FE')}
          >
            <Ionicons name="water" size={20} color="#0284C7" />
            <Text style={styles.quickTitle}>+200 мл</Text>
            <Text style={styles.quickSub}>Вода</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => handleQuickAdd('Кофе', 150, 0.8, 'cafe', '#B45309', '#FEF3C7')}
          >
            <Ionicons name="cafe" size={20} color="#B45309" />
            <Text style={styles.quickTitle}>+150 мл</Text>
            <Text style={styles.quickSub}>Кофе</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => handleQuickAdd('Чай', 300, 0.9, 'leaf', '#15803D', '#DCFCE7')}
          >
            <Ionicons name="leaf" size={20} color="#15803D" />
            <Text style={styles.quickTitle}>+300 мл</Text>
            <Text style={styles.quickSub}>Чай</Text>
          </TouchableOpacity>
        </View>

        {/* Список записей за сегодня (при нажатии открывается экран Detail) */}
        <Text style={styles.sectionTitle}>История за сегодня</Text>
        {todayList.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.drinkCard}
            onPress={() => navigation.navigate('Detail', { drink: item })}
          >
            <View style={[styles.iconBox, { backgroundColor: item.bgColor }]}>
              <Ionicons name={item.icon} size={22} color={item.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.drinkName}>{item.name}</Text>
              <Text style={styles.drinkTime}>{item.time}</Text>
            </View>
            <Text style={styles.drinkVolume}>+{item.effectiveVolume} мл</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 40 },
  headerTitle: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 16 },
  progressCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 22,
  },
  progressTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  progressLabel: { fontSize: SIZES.caption, color: 'rgba(255,255,255,0.8)', marginBottom: 4 },
  progressValue: { fontSize: 26, fontWeight: '700', color: '#FFFFFF' },
  progressGoal: { fontSize: 16, fontWeight: '400', color: 'rgba(255,255,255,0.8)' },
  percentBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 100 },
  percentText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  barBg: { height: 8, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: '#FFFFFF', borderRadius: 4 },
  sectionTitle: { fontSize: SIZES.h3, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  quickRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  quickBtn: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    gap: 4,
  },
  quickTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginTop: 4 },
  quickSub: { fontSize: 12, color: COLORS.textSecondary },
  drinkCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  drinkName: { fontSize: SIZES.body, fontWeight: '600', color: COLORS.textPrimary },
  drinkTime: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  drinkVolume: { fontSize: SIZES.body, fontWeight: '700', color: COLORS.primary },
});