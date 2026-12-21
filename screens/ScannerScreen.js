import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
// Подключаем доменное хранилище Zustand
import { useWaterStore } from '../store/useWaterStore';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

const DRINKS = [
  { id: 'water', name: 'Чистая вода', category: 'Вода', icon: 'water', ratio: 1, color: '#0284C7', bgColor: '#E0F2FE' },
  { id: 'coffee', name: 'Кофе', category: 'Кофе', icon: 'cafe', ratio: 0.8, color: '#B45309', bgColor: '#FEF3C7' },
  { id: 'tea', name: 'Зелёный чай', category: 'Чай', icon: 'leaf', ratio: 0.9, color: '#15803D', bgColor: '#DCFCE7' },
];

export default function ScannerScreen({ navigation }) {
  const [selectedDrink, setSelectedDrink] = useState(DRINKS[0]);
  const [volume, setVolume] = useState('');
  const [note, setNote] = useState('');

  // Берём асинхронный экшен создания записи и статус загрузки
  const addDrink = useWaterStore((state) => state.addDrink);
  const isLoading = useWaterStore((state) => state.isLoading);

  const handleAdd = async () => {
    const ml = parseInt(volume, 10);
    if (!ml || ml <= 0) {
      Alert.alert('Ошибка', 'Введите корректный объём в мл');
      return;
    }

    // Вызываем CRUD-операцию CREATE в Zustand (сохранится в AsyncStorage)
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.headerTitle}>Новая запись</Text>
        <Text style={styles.subtitle}>Укажите точный объём и заметку</Text>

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
          style={{ marginTop: 8 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { flex: 1, padding: SIZES.padding, paddingTop: 40 },
  headerTitle: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  subtitle: { fontSize: SIZES.body, color: COLORS.textSecondary, marginBottom: 20 },
  label: { fontSize: SIZES.caption, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 8 },
  drinksRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  drinkBtn: { flex: 1, backgroundColor: COLORS.card, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 14, paddingVertical: 12, alignItems: 'center', gap: 6 },
  drinkBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  drinkText: { fontSize: SIZES.caption, fontWeight: '600', color: COLORS.textPrimary },
  drinkTextActive: { color: '#FFFFFF' },
});