<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DrinkCard from '../components/DrinkCard';
import { COLORS, SIZES, INITIAL_DRINKS } from '../constants/theme';
import { userStore } from '../store/userStore';

export default function DashboardScreen({ route, navigation }) {
  const [drinks, setDrinks] = useState(INITIAL_DRINKS);
  const dailyGoal = 2200;

  useEffect(() => {
    if (route.params?.addedDrink) {
      setDrinks((prev) => [route.params.addedDrink, ...prev]);
      navigation.setParams({ addedDrink: undefined });
    }
  }, [route.params?.addedDrink]);

  const totalVolume = drinks.reduce((sum, item) => sum + item.effectiveVolume, 0);
  const percentage = Math.min(Math.round((totalVolume / dailyGoal) * 100), 100);
  const remaining = Math.max(dailyGoal - totalVolume, 0);

  const handleQuickAdd = (name, volume, effectiveVolume, type, badge, icon, color, bgColor, photo) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')} • Только что`;

    const newDrink = {
      id: Date.now().toString(),
      name,
      time: timeStr,
      volume,
      effectiveVolume,
      type,
      badge,
      icon,
      color,
      bgColor,
      note: 'Быстрое добавление с главного экрана',
      photo,
    };

    setDrinks([newDrink, ...drinks]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Шапка */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Привет, {userStore.name} 👋</Text>
            <Text style={styles.date}>Вторник, 15 декабря</Text>
          </View>
          <Image
            source={{
              uri: 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg',
            }}
            style={styles.avatarImage}
          />
        </View>

        {/* Главный синий виджет прогресса (начинается с 0) */}
        <View style={styles.widget}>
          <View style={styles.widgetTop}>
            <Text style={styles.widgetLabel}>Дневная норма</Text>
            <View style={styles.percentBadge}>
              <Text style={styles.percentText}>{percentage}% выполнено</Text>
            </View>
          </View>

          <View style={styles.volumeRow}>
            <Text style={styles.currentVolume}>{totalVolume} </Text>
            <Text style={styles.goalVolume}>/ {dailyGoal} мл</Text>
          </View>

          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${percentage}%` }]} />
          </View>

          <Text style={styles.widgetFooter}>
            {totalVolume === 0
              ? 'Выпейте первый стакан воды сегодня'
              : remaining > 0
              ? `Осталось выпить ${remaining} мл (≈ ${Math.ceil(remaining / 250)} стакана)`
              : 'Поздравляем! Дневная норма выполнена 🎉'}
          </Text>
        </View>

        {/* Блок быстрого добавления */}
        <Text style={styles.sectionTitle}>Быстро добавить</Text>
        <View style={styles.quickRow}>
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() =>
              handleQuickAdd(
                'Чистая вода',
                200,
                200,
                'water',
                'Вода 100%',
                'water',
                '#0284C7',
                '#E0F2FE',
                'https://avatars.mds.yandex.net/get-shedevrum/13998349/img_5fd1e04d8edc11ef90a296fbc5f708e6/orig'
              )
            }
          >
            <Ionicons name="water" size={22} color={COLORS.primary} />
            <Text style={styles.quickVol}>+ 200 мл</Text>
            <Text style={styles.quickName}>Вода</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() =>
              handleQuickAdd(
                'Кофе',
                150,
                120,
                'coffee',
                'Кофеин',
                'cafe',
                '#D97706',
                '#FEF3C7',
                'https://i.pinimg.com/474x/2f/53/13/2f53139ff4cb36a33ff4a9582b5be6a9.jpg'
              )
            }
          >
            <Ionicons name="cafe" size={22} color={COLORS.warning} />
            <Text style={styles.quickVol}>+ 150 мл</Text>
            <Text style={styles.quickName}>Кофе</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() =>
              handleQuickAdd(
                'Чай',
                300,
                270,
                'tea',
                'Гидратация 90%',
                'leaf',
                '#16A34A',
                '#DCFCE7',
                'https://png.pngtree.com/png-clipart/20250101/original/pngtree-freshly-brewed-green-tea-in-a-glass-cup-with-leaves-isolated-png-image_18462316.png'
              )
            }
          >
            <Ionicons name="leaf" size={22} color={COLORS.success} />
            <Text style={styles.quickVol}>+ 300 мл</Text>
            <Text style={styles.quickName}>Чай</Text>
          </TouchableOpacity>
        </View>

        {/* Список записей или пустое состояние */}
        <Text style={styles.sectionTitle}>Сегодня выпито</Text>
        {drinks.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconBox}>
              <Ionicons name="water-outline" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.emptyTitle}>Записей пока нет</Text>
            <Text style={styles.emptySubtitle}>
              Нажмите на любую кнопку выше, чтобы добавить первый напиток
            </Text>
          </View>
        ) : (
          drinks.map((item) => (
            <DrinkCard
              key={item.id}
              item={item}
              onPress={() => navigation.navigate('Detail', { drink: item })}
            />
          ))
        )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  date: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
  },
  widget: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },
  widgetTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  widgetLabel: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: SIZES.body,
  },
  percentBadge: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 100,
  },
  percentText: {
    color: '#FFFFFF',
    fontSize: SIZES.caption,
    fontWeight: '600',
  },
  volumeRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  currentVolume: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '700',
  },
  goalVolume: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 18,
    fontWeight: '500',
  },
  progressBg: {
    width: '100%',
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 100,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 100,
  },
  widgetFooter: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: SIZES.caption,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  quickRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  quickBtn: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  quickVol: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 6,
  },
  quickName: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
  },
  emptyIconBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
=======
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DrinkCard from '../components/DrinkCard';
import { COLORS, SIZES, INITIAL_DRINKS } from '../constants/theme';
import { userStore } from '../store/userStore';

export default function DashboardScreen({ route, navigation }) {
  const [drinks, setDrinks] = useState(INITIAL_DRINKS);
  const dailyGoal = 2200;

  useEffect(() => {
    if (route.params?.addedDrink) {
      setDrinks((prev) => [route.params.addedDrink, ...prev]);
      navigation.setParams({ addedDrink: undefined });
    }
  }, [route.params?.addedDrink]);

  const totalVolume = drinks.reduce((sum, item) => sum + item.effectiveVolume, 0);
  const percentage = Math.min(Math.round((totalVolume / dailyGoal) * 100), 100);
  const remaining = Math.max(dailyGoal - totalVolume, 0);

  const handleQuickAdd = (name, volume, effectiveVolume, type, badge, icon, color, bgColor, photo) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')} • Только что`;

    const newDrink = {
      id: Date.now().toString(),
      name,
      time: timeStr,
      volume,
      effectiveVolume,
      type,
      badge,
      icon,
      color,
      bgColor,
      note: 'Быстрое добавление с главного экрана',
      photo,
    };

    setDrinks([newDrink, ...drinks]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Шапка */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Привет, {userStore.name} 👋</Text>
            <Text style={styles.date}>Вторник, 15 декабря</Text>
          </View>
          <Image
            source={{
              uri: 'https://i.pinimg.com/originals/33/82/b7/3382b7e289d62567cf4a12696983ff8b.jpg',
            }}
            style={styles.avatarImage}
          />
        </View>

        {/* Главный синий виджет прогресса (начинается с 0) */}
        <View style={styles.widget}>
          <View style={styles.widgetTop}>
            <Text style={styles.widgetLabel}>Дневная норма</Text>
            <View style={styles.percentBadge}>
              <Text style={styles.percentText}>{percentage}% выполнено</Text>
            </View>
          </View>

          <View style={styles.volumeRow}>
            <Text style={styles.currentVolume}>{totalVolume} </Text>
            <Text style={styles.goalVolume}>/ {dailyGoal} мл</Text>
          </View>

          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${percentage}%` }]} />
          </View>

          <Text style={styles.widgetFooter}>
            {totalVolume === 0
              ? 'Выпейте первый стакан воды сегодня'
              : remaining > 0
              ? `Осталось выпить ${remaining} мл (≈ ${Math.ceil(remaining / 250)} стакана)`
              : 'Поздравляем! Дневная норма выполнена 🎉'}
          </Text>
        </View>

        {/* Блок быстрого добавления */}
        <Text style={styles.sectionTitle}>Быстро добавить</Text>
        <View style={styles.quickRow}>
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() =>
              handleQuickAdd(
                'Чистая вода',
                200,
                200,
                'water',
                'Вода 100%',
                'water',
                '#0284C7',
                '#E0F2FE',
                'https://avatars.mds.yandex.net/get-shedevrum/13998349/img_5fd1e04d8edc11ef90a296fbc5f708e6/orig'
              )
            }
          >
            <Ionicons name="water" size={22} color={COLORS.primary} />
            <Text style={styles.quickVol}>+ 200 мл</Text>
            <Text style={styles.quickName}>Вода</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() =>
              handleQuickAdd(
                'Кофе',
                150,
                120,
                'coffee',
                'Кофеин',
                'cafe',
                '#D97706',
                '#FEF3C7',
                'https://i.pinimg.com/474x/2f/53/13/2f53139ff4cb36a33ff4a9582b5be6a9.jpg'
              )
            }
          >
            <Ionicons name="cafe" size={22} color={COLORS.warning} />
            <Text style={styles.quickVol}>+ 150 мл</Text>
            <Text style={styles.quickName}>Кофе</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() =>
              handleQuickAdd(
                'Чай',
                300,
                270,
                'tea',
                'Гидратация 90%',
                'leaf',
                '#16A34A',
                '#DCFCE7',
                'https://png.pngtree.com/png-clipart/20250101/original/pngtree-freshly-brewed-green-tea-in-a-glass-cup-with-leaves-isolated-png-image_18462316.png'
              )
            }
          >
            <Ionicons name="leaf" size={22} color={COLORS.success} />
            <Text style={styles.quickVol}>+ 300 мл</Text>
            <Text style={styles.quickName}>Чай</Text>
          </TouchableOpacity>
        </View>

        {/* Список записей или пустое состояние */}
        <Text style={styles.sectionTitle}>Сегодня выпито</Text>
        {drinks.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconBox}>
              <Ionicons name="water-outline" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.emptyTitle}>Записей пока нет</Text>
            <Text style={styles.emptySubtitle}>
              Нажмите на любую кнопку выше, чтобы добавить первый напиток
            </Text>
          </View>
        ) : (
          drinks.map((item) => (
            <DrinkCard
              key={item.id}
              item={item}
              onPress={() => navigation.navigate('Detail', { drink: item })}
            />
          ))
        )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  date: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
  },
  widget: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
  },
  widgetTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  widgetLabel: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: SIZES.body,
  },
  percentBadge: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 100,
  },
  percentText: {
    color: '#FFFFFF',
    fontSize: SIZES.caption,
    fontWeight: '600',
  },
  volumeRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  currentVolume: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '700',
  },
  goalVolume: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 18,
    fontWeight: '500',
  },
  progressBg: {
    width: '100%',
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 100,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 100,
  },
  widgetFooter: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: SIZES.caption,
  },
  sectionTitle: {
    fontSize: SIZES.h3,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  quickRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  quickBtn: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  quickVol: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 6,
  },
  quickName: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
  },
  emptyIconBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: SIZES.body,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: SIZES.caption,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
>>>>>>> 1724ce9aba081e3993dea258893a13535f2bc88d
});