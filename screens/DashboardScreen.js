import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { useAuthStore } from '../store/useAuthStore';
import { useWaterStore } from '../store/useWaterStore';
import AppCard from '../components/ui/AppCard';
import StatusBadge from '../components/ui/StatusBadge';

export default function DashboardScreen({ navigation }) {
  // Достаём имя пользователя и его дневную норму воды из хранилища Zustand
  const user = useAuthStore((state) => state.user);
  const goal = useAuthStore((state) => state.dailyGoal);

  // Достаём список напитков, прогноз погоды и функции загрузки/добавления с сервера
  const drinks = useWaterStore((state) => state.drinks);
  const isLoading = useWaterStore((state) => state.isLoading);
  const fetchDrinks = useWaterStore((state) => state.fetchDrinks);
  const addDrink = useWaterStore((state) => state.addDrink);
  const weatherTip = useWaterStore((state) => state.weatherTip);
  const loadWeatherTip = useWaterStore((state) => state.loadWeatherTip);

  // Хук useEffect выполняется один раз при открытии экрана:
  // загружаем записи пользователя с сервера и свежую погоду из API Open-Meteo
  useEffect(() => {
    fetchDrinks();
    loadWeatherTip();
  }, []);

  // Определяем сегодняшнее число месяца и отбираем только сегодняшние записи
  const today = new Date().getDate();
  const todayDrinks = drinks.filter((item) => item.day === today);

  // Суммируем полезный объём всех выпитых за сегодня напитков
  const current = todayDrinks.reduce((sum, item) => sum + item.effectiveVolume, 0);

  // Вычисляем процент выполнения дневной нормы (не более 100%) и статус для плашки
  const percent = Math.min(100, Math.round((current / goal) * 100));
  const dayStatus = percent >= 100 ? 'completed' : percent > 0 ? 'in_progress' : 'pending';

  // Функция быстрого добавления напитка по нажатию на одну из 3 кнопок
  const handleQuickAdd = (name, category, volume, ratio, icon, color, bgColor) => {
    addDrink({
      name,
      category,
      volume,
      effectiveVolume: Math.round(volume * ratio), // Учитываем коэффициент усвоения (вода 100%, кофе 80%, чай 90%)
      ratio,
      icon,
      color,
      bgColor,
      note: 'Быстрое добавление с главного экрана',
      source: 'Главный экран',
    });
  };

  // Берём только имя пользователя (до пробела) для приветствия
  const firstName = user.name ? user.name.split(' ')[0] : 'Друг';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Верхняя строка: приветствие и цветной статус выполнения нормы */}
        <View style={styles.greetingRow}>
          <Text style={styles.headerTitle} numberOfLines={1} adjustsFontSizeToFit>
            Привет, {firstName}! 👋
          </Text>
          <StatusBadge status={dayStatus} />
        </View>

        {/* Главная синяя карточка прогресса за день */}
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

          {/* Шкала прогресса (заполняется пропорционально проценту) */}
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: `${percent}%` }]} />
          </View>
        </View>

        {/* Карточка с погодой и рекомендацией из внешнего API Open-Meteo */}
        {weatherTip && (
          <AppCard style={styles.weatherCard}>
            <View style={styles.weatherHeader}>
              <Ionicons name="partly-sunny-outline" size={20} color={COLORS.primary} />
              <Text style={styles.weatherTitle}>
                Погода ({weatherTip.city}): {weatherTip.temperature}°C
              </Text>
            </View>
            <Text style={styles.weatherAdvice}>{weatherTip.advice}</Text>
          </AppCard>
        )}

        {/* Блок кнопок для быстрого добавления популярных напитков */}
        <Text style={styles.sectionTitle}>Быстрое добавление</Text>
        <View style={styles.quickRow}>
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => handleQuickAdd('Чистая вода', 'Вода', 200, 1, 'water', '#0284C7', '#E0F2FE')}
          >
            <Ionicons name="water" size={22} color="#0284C7" />
            <Text style={styles.quickTitle}>+200 мл</Text>
            <Text style={styles.quickSub}>Вода</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => handleQuickAdd('Кофе', 'Кофе', 150, 0.8, 'cafe', '#B45309', '#FEF3C7')}
          >
            <Ionicons name="cafe" size={22} color="#B45309" />
            <Text style={styles.quickTitle}>+150 мл</Text>
            <Text style={styles.quickSub}>Кофе</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => handleQuickAdd('Зелёный чай', 'Чай', 300, 0.9, 'leaf', '#15803D', '#DCFCE7')}
          >
            <Ionicons name="leaf" size={22} color="#15803D" />
            <Text style={styles.quickTitle}>+300 мл</Text>
            <Text style={styles.quickSub}>Чай</Text>
          </TouchableOpacity>
        </View>

        {/* Заголовок списка записей и спиннер синхронизации с сервером */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>История за сегодня</Text>
          {isLoading && <ActivityIndicator size="small" color={COLORS.primary} />}
        </View>

        {/* Список выпитых за сегодня напитков */}
        {todayDrinks.length === 0 ? (
          <Text style={styles.emptyText}>Сегодня записей пока нет</Text>
        ) : (
          todayDrinks.map((item) => (
            <AppCard
              key={item.id}
              style={styles.drinkCard}
              // При нажатии открываем экран деталей и передаём ID записи
              onPress={() => navigation.navigate('Detail', { drinkId: item.id })}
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
            </AppCard>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 40, paddingBottom: 30 },
  greetingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 16 },
  headerTitle: { flex: 1, fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  progressCard: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 20, marginBottom: 14 },
  progressTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  progressLabel: { fontSize: SIZES.caption, color: 'rgba(255,255,255,0.8)', marginBottom: 4 },
  progressValue: { fontSize: 26, fontWeight: '700', color: '#FFFFFF' },
  progressGoal: { fontSize: 16, fontWeight: '400', color: 'rgba(255,255,255,0.8)' },
  percentBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 100 },
  percentText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  barBg: { height: 8, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: '#FFFFFF', borderRadius: 4 },
  weatherCard: { marginBottom: 20, padding: 14, backgroundColor: '#E0F2FE' },
  weatherHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  weatherTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  weatherAdvice: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 18 },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: SIZES.h3, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 12 },
  quickRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  quickBtn: { flex: 1, backgroundColor: COLORS.card, borderRadius: 16, padding: 14, alignItems: 'center', gap: 4 },
  quickTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary, marginTop: 4 },
  quickSub: { fontSize: 12, color: COLORS.textSecondary },
  emptyText: { textAlign: 'center', color: COLORS.textSecondary, marginTop: 10 },
  drinkCard: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10, padding: 14 },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  drinkName: { fontSize: SIZES.body, fontWeight: '600', color: COLORS.textPrimary },
  drinkTime: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  drinkVolume: { fontSize: SIZES.body, fontWeight: '700', color: COLORS.primary },
});