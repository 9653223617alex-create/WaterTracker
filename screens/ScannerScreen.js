import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { useWaterStore } from '../store/useWaterStore';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';
import AppCard from '../components/ui/AppCard';

const DRINKS = [
  { id: 'water', name: 'Чистая вода', category: 'Вода', icon: 'water', ratio: 1, color: '#0284C7', bgColor: '#E0F2FE' },
  { id: 'coffee', name: 'Кофе', category: 'Кофе', icon: 'cafe', ratio: 0.8, color: '#B45309', bgColor: '#FEF3C7' },
  { id: 'tea', name: 'Зелёный чай', category: 'Чай', icon: 'leaf', ratio: 0.9, color: '#15803D', bgColor: '#DCFCE7' },
];

export default function ScannerScreen({ navigation }) {
  const [selectedDrink, setSelectedDrink] = useState(DRINKS[0]);
  const [volume, setVolume] = useState('');
  const [note, setNote] = useState('');

  // Поисковый запрос для внешнего API Open Food Facts (День 6)
  const [searchQuery, setSearchQuery] = useState('');

  const addDrink = useWaterStore((state) => state.addDrink);
  const isLoading = useWaterStore((state) => state.isLoading);

  // Данные и экшен из Zustand для поиска напитков через axios
  const apiDrinks = useWaterStore((state) => state.apiDrinks);
  const isApiLoading = useWaterStore((state) => state.isApiLoading);
  const apiError = useWaterStore((state) => state.apiError);
  const searchApiDrinks = useWaterStore((state) => state.searchApiDrinks);

  const handleAdd = async () => {
    const ml = parseInt(volume, 10);
    if (!ml || ml <= 0) {
      Alert.alert('Ошибка', 'Введите корректный объём в мл');
      return;
    }

    await addDrink({
      name: selectedDrink.name,
      category: selectedDrink.category,
      volume: ml,
      effectiveVolume: Math.round(ml * selectedDrink.ratio),
      ratio: selectedDrink.ratio,
      icon: selectedDrink.icon,
      color: selectedDrink.color,
      bgColor: selectedDrink.bgColor,
      note: note.trim() || 'Добавлено вручную',
      source: 'Ручной ввод',
    });

    setVolume('');
    setNote('');
    navigation.navigate('Today');
  };

  // Запуск поиска напитков во внешнем API
  const handleApiSearch = () => {
    searchApiDrinks(searchQuery || 'вода');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.headerTitle}>Новая запись</Text>
        <Text style={styles.subtitle}>Укажите объём вручную или найдите напиток в базе API</Text>

        {/* 1. Блок ручного добавления */}
        <Text style={styles.label}>Напиток</Text>
        <View style={styles.drinksRow}>
          {DRINKS.map((drink) => {
            const active = selectedDrink.id === drink.id;
            return (
              <TouchableOpacity
                key={drink.id}
                style={[styles.drinkBtn, active && styles.drinkBtnActive]}
                onPress={() => setSelectedDrink(drink)}
              >
                <Ionicons name={drink.icon} size={20} color={active ? '#FFFFFF' : drink.color} />
                <Text style={[styles.drinkText, active && styles.drinkTextActive]}>
                  {drink.category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <AppInput
          label="Объём (мл)"
          icon="water-outline"
          value={volume}
          onChangeText={setVolume}
          keyboardType="numeric"
          placeholder="Например: 350"
        />

        <AppInput
          label="Заметка (необязательно)"
          icon="create-outline"
          value={note}
          onChangeText={setNote}
          placeholder="Например: После тренировки"
        />

        <AppButton
          title="Сохранить в дневник"
          loading={isLoading}
          onPress={handleAdd}
          style={{ marginTop: 4, marginBottom: 26 }}
        />

        {/* 2. Поиск напитков через внешний Open Food Facts API (День 6) */}
        <Text style={styles.sectionTitle}>Поиск напитков в базе API</Text>
        <AppInput
          icon="search-outline"
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Введите название (например: Вода, Чай, Кофе)"
        />
        <AppButton
          title="Найти в API"
          variant="secondary"
          leftIcon="cloud-download-outline"
          loading={isApiLoading}
          onPress={handleApiSearch}
          style={{ marginBottom: 14 }}
        />

        {apiError ? <Text style={styles.errorText}>{apiError}</Text> : null}

        {/* Список найденных в API напитков: нажатие передаёт объект в DetailScreen при навигации */}
        {apiDrinks.map((item) => (
          <AppCard
            key={item.apiId}
            style={styles.apiCard}
            onPress={() => navigation.navigate('Detail', { apiDrink: item })}
          >
            <View style={[styles.iconBox, { backgroundColor: item.bgColor }]}>
              <Ionicons name={item.icon} size={22} color={item.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.apiName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.apiBrand}>{item.brand} • {item.kcal} ккал/100мл</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </AppCard>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SIZES.padding, paddingTop: 40, paddingBottom: 30 },
  headerTitle: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  subtitle: { fontSize: SIZES.body, color: COLORS.textSecondary, marginBottom: 20 },
  sectionTitle: { fontSize: SIZES.h3, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 10 },
  label: { fontSize: SIZES.caption, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 8 },
  drinksRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  drinkBtn: { flex: 1, backgroundColor: COLORS.card, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 14, paddingVertical: 12, alignItems: 'center', gap: 6 },
  drinkBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  drinkText: { fontSize: SIZES.caption, fontWeight: '600', color: COLORS.textPrimary },
  drinkTextActive: { color: '#FFFFFF' },
  errorText: { color: '#DC2626', fontSize: 13, marginBottom: 10 },
  apiCard: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10, padding: 14 },
  iconBox: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  apiName: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  apiBrand: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
});