import React, { useEffect } from 'react';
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
// Подключаем глобальные хранилища Zustand
import { useAuthStore } from '../store/useAuthStore';
import { useWaterStore } from '../store/useWaterStore';
// Подключаем наши переиспользуемые UI-компоненты
import AppCard from '../components/ui/AppCard';
import StatusBadge from '../components/ui/StatusBadge';

export default function DashboardScreen({ navigation }) {
  // Достаём данные пользователя (имя и дневную норму) из хранилища useAuthStore
  const user = useAuthStore((state) => state.user);
  const dailyGoal = useAuthStore((state) => state.dailyGoal);

  // Достаём список выпитых напитков и данные о погоде из хранилища useWaterStore
  const drinks = useWaterStore((state) => state.drinks);
  const weather = useWaterStore((state) => state.weather);
  const fetchWeather = useWaterStore((state) => state.fetchWeather);

  // useEffect с пустым массивом [] выполняется один раз сразу при открытии экрана (загружает погоду)
  useEffect(() => {
    fetchWeather();
  }, []);

  // Получаем сегодняшнее число месяца (например, 25) и имя пользователя
  const todayNumber = new Date().getDate();
  const firstName = user?.name || 'Анастасия';

  // .filter() отбирает из всего массива только те напитки, которые выпиты сегодня
  const todayDrinks = drinks.filter((d) => d.day === todayNumber);

  // .reduce() складывает эффективные миллилитры всех сегодняшних напитков в одно итоговое число
  const totalMl = todayDrinks.reduce((sum, item) => sum + item.effectiveVolume, 0);

  // Прибавляем к личной норме пользователя погодную надбавку (например, +300 мл в жару)
  const weatherBonus = weather?.bonus || 0;
  const effectiveGoal = dailyGoal + weatherBonus;

  // Считаем процент выполнения нормы (Math.min не даёт полоске прогресса выйти за 100%)
  const percent = Math.min(100, Math.round((totalMl / effectiveGoal) * 100));

  // Определяем текущий статус дня для цветного бейджа в шапке
  const status =
    totalMl >= effectiveGoal ? 'completed' : totalMl > 0 ? 'in_progress' : 'pending';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Верхняя строка с именем пользователя и цветным значком статуса */}
        <View style={styles.greetingRow}>
          <Text style={styles.headerTitle} numberOfLines={1} adjustsFontSizeToFit>
            Привет, {firstName}! 👋
          </Text>
          <StatusBadge status={status} />
        </View>

        {/* Главная карточка с прогрессом выпитой за сегодня воды */}
        <AppCard style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.cardLabel}>Выпито сегодня</Text>
            <Text style={styles.percentText}>{percent}%</Text>
          </View>

          <Text style={styles.mlValue}>
            {totalMl} <Text style={styles.mlGoal}>/ {effectiveGoal} мл</Text>
          </Text>

          {/* Полоска прогресса (синяя заливка меняет ширину в зависимости от процента) */}
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${percent}%`,
                  backgroundColor: totalMl >= effectiveGoal ? '#16A34A' : COLORS.primary,
                },
              ]}
            />
          </View>

          <Text style={styles.hintText}>
            {totalMl >= effectiveGoal
              ? 'Отлично! Дневная норма выполнена 🎉'
              : `Осталось выпить ещё ${Math.max(0, effectiveGoal - totalMl)} мл`}
          </Text>
        </AppCard>

        {/* Карточка погоды, загруженной из внешнего API Open-Meteo */}
        <AppCard style={styles.weatherCard}>
          <View style={styles.weatherLeft}>
            <View style={styles.weatherIconBox}>
              <Ionicons name="partly-sunny-outline" size={24} color={COLORS.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.weatherTitle}>
                Погода сейчас: {weather?.temp ?? 18}°C
              </Text>
              <Text style={styles.weatherSub}>
                {weatherBonus > 0
                  ? `Рекомендовано +${weatherBonus} мл к норме`
                  : 'Комфортная температура, норма без изменений'}
              </Text>
            </View>
          </View>
        </AppCard>

        {/* Заголовок списка сегодняшних записей и кнопка быстрого добавления */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Сегодняшние напитки</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Добавить')}>
            <Text style={styles.addLink}>+ Добавить</Text>
          </TouchableOpacity>
        </View>

        {/* Условный рендеринг: если записей за сегодня нет — показываем заглушку, иначе — список */}
        {todayDrinks.length === 0 ? (
          <AppCard style={styles.emptyCard}>
            <Ionicons name="water-outline" size={32} color={COLORS.textMuted} />
            <Text style={styles.emptyText}>Сегодня записей пока нет</Text>
            <Text style={styles.emptySub}>Нажмите «+ Добавить», чтобы отметить первый стакан</Text>
          </AppCard>
        ) : (
          // .map() превращает каждый объект напитка из массива в интерактивную карточку
          todayDrinks.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              // При нажатии открываем экран деталей и передаём туда ID выбранного напитка
              onPress={() => navigation.navigate('DrinkDetail', { drinkId: item.id })}
            >
              <AppCard style={styles.drinkItem}>
                <View style={[styles.drinkIcon, { backgroundColor: item.color + '20' }]}>
                  <Ionicons name={item.icon || 'water'} size={22} color={item.color || COLORS.primary} />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.drinkName}>{item.type}</Text>
                  <Text style={styles.drinkMeta}>
                    {item.time} • Усвоение {Math.round(item.factor * 100)}%
                  </Text>
                </View>

                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.drinkVolume}>+{item.effectiveVolume} мл</Text>
                  <Text style={styles.drinkRaw}>из {item.volume} мл</Text>
                </View>
              </AppCard>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// Стили оформления элементов главного экрана
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 44, paddingBottom: 30 },
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  headerTitle: {
    flex: 1,
    fontSize: 21,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  progressCard: { padding: 18, marginBottom: 14 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  cardLabel: { fontSize: 14, fontWeight: '600', color: COLORS.textSecondary },
  percentText: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  mlValue: { fontSize: 30, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 12 },
  mlGoal: { fontSize: 16, fontWeight: '500', color: COLORS.textSecondary },
  progressBarBg: {
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressBarFill: { height: '100%', borderRadius: 6 },
  hintText: { fontSize: 13, color: COLORS.textSecondary },
  weatherCard: { padding: 14, marginBottom: 20 },
  weatherLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  weatherIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E0F2FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  weatherTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  weatherSub: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  addLink: { fontSize: 14, fontWeight: '700', color: COLORS.primary },
  emptyCard: { padding: 24, alignItems: 'center' },
  emptyText: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary, marginTop: 8 },
  emptySub: { fontSize: 13, color: COLORS.textSecondary, textAlign: 'center', marginTop: 4 },
  drinkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  drinkIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  drinkName: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
  drinkMeta: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  drinkVolume: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  drinkRaw: { fontSize: 12, color: COLORS.textMuted },
});