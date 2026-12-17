import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

export default function DetailScreen({ route, navigation }) {
  // Получаем объект напитка, переданный с главного экрана через параметры навигации
  const drink = route.params?.drink || {
    name: 'Чистая вода',
    time: 'Сегодня • 10:15',
    volume: 250,
    effectiveVolume: 250,
    icon: 'water',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    note: 'Утренний стакан воды',
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Верхняя шапка с кнопкой возврата назад */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Детали записи</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Карточка с иконкой и названием напитка */}
      <View style={styles.mainCard}>
        <View style={[styles.iconBox, { backgroundColor: drink.bgColor }]}>
          <Ionicons name={drink.icon} size={32} color={drink.color} />
        </View>
        <Text style={styles.drinkName}>{drink.name}</Text>
        <Text style={styles.drinkTime}>{drink.time}</Text>
      </View>

      {/* Сравнение общего объёма и объёма, зачтённого в дневную норму */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Объём напитка</Text>
          <Text style={styles.statValue}>{drink.volume} мл</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Зачтено в норму</Text>
          <Text style={[styles.statValue, { color: COLORS.primary }]}>
            {drink.effectiveVolume} мл
          </Text>
        </View>
      </View>

      {/* Карточка с заметкой */}
      <View style={styles.noteCard}>
        <Text style={styles.statLabel}>Заметка</Text>
        <Text style={styles.noteText}>{drink.note}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SIZES.padding, paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: SIZES.h3, fontWeight: '700', color: COLORS.textPrimary },
  mainCard: { backgroundColor: COLORS.card, borderRadius: 20, padding: 20, alignItems: 'center', marginBottom: 14 },
  iconBox: { width: 64, height: 64, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  drinkName: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  drinkTime: { fontSize: SIZES.caption, color: COLORS.textSecondary },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  statCard: { flex: 1, backgroundColor: COLORS.card, borderRadius: 16, padding: 16 },
  statLabel: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginBottom: 6 },
  statValue: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary },
  noteCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16 },
  noteText: { fontSize: SIZES.body, color: COLORS.textPrimary },
});