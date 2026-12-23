import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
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

// Список базовых напитков для выбора вручную:
// ratio — коэффициент усвоения воды (вода 100%, кофе 80%, чай 90%)
const DRINKS = [
  { id: 'water', name: 'Чистая вода', category: 'Вода', icon: 'water', ratio: 1, color: '#0284C7', bgColor: '#E0F2FE' },
  { id: 'coffee', name: 'Кофе', category: 'Кофе', icon: 'cafe', ratio: 0.8, color: '#B45309', bgColor: '#FEF3C7' },
  { id: 'tea', name: 'Зелёный чай', category: 'Чай', icon: 'leaf', ratio: 0.9, color: '#15803D', bgColor: '#DCFCE7' },
];

export default function ScannerScreen({ navigation }) {
  // Состояния (useState) для хранения введённых пользователем данных в форме:
  const [selectedDrink, setSelectedDrink] = useState(DRINKS[0]); // Выбранный напиток (по умолчанию — вода)
  const [volume, setVolume] = useState(''); // Объём в миллилитрах
  const [note, setNote] = useState(''); // Необязательная заметка
  const [searchQuery, setSearchQuery] = useState(''); // Текст в строке поиска по внешнему API

  // Достаём из глобального хранилища Zustand нужные функции и списки:
  const addDrink = useWaterStore((state) => state.addDrink); // Функция сохранения записи на сервер и в память
  const isLoading = useWaterStore((state) => state.isLoading); // Флаг загрузки при сохранении
  const apiDrinks = useWaterStore((state) => state.apiDrinks); // Список напитков, найденных через API
  const isApiLoading = useWaterStore((state) => state.isApiLoading); // Флаг загрузки при поиске в API
  const searchApiDrinks = useWaterStore((state) => state.searchApiDrinks); // Функция поиска во внешнем API

  // Проверяем, введён ли текст в поле поиска (если поле пустое — список результатов прячем)
  const hasSearchText = searchQuery.trim().length > 0;

  // Функция сохранения напитка, добавленного вручную
  const handleAdd = async () => {
    // Превращаем текст из поля объёма в целое число
    const ml = parseInt(volume, 10);

    // Проверяем, что пользователь ввёл число больше нуля
    if (!ml || ml <= 0) {
      Alert.alert('Ошибка', 'Введите корректный объём в мл');
      return;
    }

    // Отправляем новую запись в Zustand и на сервер Node.js
    await addDrink({
      name: selectedDrink.name,
      category: selectedDrink.category,
      volume: ml,
      effectiveVolume: Math.round(ml * selectedDrink.ratio), // Считаем реальную пользу для водного баланса
      ratio: selectedDrink.ratio,
      icon: selectedDrink.icon,
      color: selectedDrink.color,
      bgColor: selectedDrink.bgColor,
      note: note.trim() || 'Добавлено вручную',
      source: 'Ручной ввод',
    });

    // Очищаем поля ввода и переходим на главный экран «Сегодня»
    setVolume('');
    setNote('');
    navigation.navigate('Today');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Заголовок экрана */}
        <Text style={styles.headerTitle}>Новая запись</Text>
        <Text style={styles.subtitle}>Укажите объём вручную или найдите напиток в базе API</Text>

        {/* Блок 1: Выбор категории напитка (Вода / Кофе / Чай) */}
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

        {/* Поле ввода объёма в миллилитрах */}
        <AppInput
          label="Объём (мл)"
          icon="water-outline"
          value={volume}
          onChangeText={setVolume}
          keyboardType="numeric"
          placeholder="Например: 350"
        />

        {/* Поле ввода заметки */}
        <AppInput
          label="Заметка (необязательно)"
          icon="create-outline"
          value={note}
          onChangeText={setNote}
          placeholder="Например: После тренировки"
        />

        {/* Кнопка сохранения записи */}
        <AppButton
          title="Сохранить в дневник"
          loading={isLoading}
          onPress={handleAdd}
          style={{ marginTop: 4, marginBottom: 26 }}
        />

        {/* Блок 2: Поиск напитков через внешний API (MediaWiki) */}
        <Text style={styles.sectionTitle}>Поиск напитков в базе API</Text>

        {/* Строка поиска с иконкой лупы и крестиком очистки */}
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={COLORS.textMuted} />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={(val) => setSearchQuery(val)}
            placeholder="Введите название (Вода, Чай, Кофе, Морс)"
            placeholderTextColor={COLORS.textMuted}
          />
          {/* Если текст введён — показываем кнопку-крестик для быстрой очистки */}
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={COLORS.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Кнопка отправки поискового запроса во внешний API */}
        <AppButton
          title="Найти в API"
          variant="secondary"
          leftIcon="cloud-download-outline"
          loading={isApiLoading}
          onPress={() => {
            if (!hasSearchText) return;
            searchApiDrinks(searchQuery);
          }}
          style={{ marginBottom: 14 }}
        />

        {/* Список найденных в API напитков (показывается только если в поиске есть текст) */}
        {hasSearchText &&
          apiDrinks.map((item) => (
            <AppCard
              key={item.apiId}
              style={styles.apiCard}
              // При нажатии передаём объект напитка на экран деталей (DetailScreen)
              onPress={() => navigation.navigate('Detail', { apiDrink: item })}
            >
              <View style={[styles.iconBox, { backgroundColor: item.bgColor }]}>
                <Ionicons name={item.icon} size={22} color={item.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.apiName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.apiBrand}>Категория: {item.category}</Text>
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    marginBottom: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
  },
  apiCard: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10, padding: 14 },
  iconBox: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  apiName: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  apiBrand: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
});