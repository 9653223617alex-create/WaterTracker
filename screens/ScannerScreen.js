 import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

// Справочник напитков с коэффициентом гидратации (ratio)
const DRINKS = [
  { id: 'water', name: 'Вода', icon: 'water', ratio: 1, color: '#0284C7', bgColor: '#E0F2FE' },
  { id: 'coffee', name: 'Кофе', icon: 'cafe', ratio: 0.8, color: '#B45309', bgColor: '#FEF3C7' },
  { id: 'tea', name: 'Чай', icon: 'leaf', ratio: 0.9, color: '#15803D', bgColor: '#DCFCE7' },
];

export default function ScannerScreen({ navigation }) {
  // Выбранный напиток, введённый объём и заметка
  const [selectedDrink, setSelectedDrink] = useState(DRINKS[0]);
  const [volume, setVolume] = useState('');
  const [note, setNote] = useState('');

  // Создание новой записи и отправка её на главный экран
  const handleAdd = () => {
    const ml = parseInt(volume, 10);
    if (!ml || ml <= 0) {
      Alert.alert('Ошибка', 'Введите корректный объём в мл');
      return;
    }

    // Формируем текущее время в формате ЧЧ:ММ
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    // Собираем объект новой записи
    const newEntry = {
      id: Date.now().toString(),
      name: selectedDrink.name,
      time: `Сегодня • ${hours}:${minutes}`,
      volume: ml,
      effectiveVolume: Math.round(ml * selectedDrink.ratio), // Объём с учётом коэффициента
      icon: selectedDrink.icon,
      color: selectedDrink.color,
      bgColor: selectedDrink.bgColor,
      note: note.trim() || 'Добавлено вручную',
    };

    // Очищаем поля и переходим на вкладку «Сегодня» с передачей новой записи
    setVolume('');
    setNote('');
    navigation.navigate('Today', { newDrink: newEntry });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.headerTitle}>Новая запись</Text>
        <Text style={styles.subtitle}>Укажите точный объём и заметку</Text>

        {/* Блок выбора типа напитка */}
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
                <Ionicons
                  name={drink.icon}
                  size={20}
                  color={active ? '#FFFFFF' : drink.color}
                />
                <Text style={[styles.drinkText, active && styles.drinkTextActive]}>
                  {drink.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Поле ручного ввода объёма */}
        <Text style={styles.label}>Объём (мл)</Text>
        <TextInput
          style={styles.input}
          value={volume}
          onChangeText={setVolume}
          keyboardType="numeric"
          placeholder="Например: 350"
          placeholderTextColor={COLORS.textMuted}
        />

        {/* Поле для текстовой заметки */}
        <Text style={styles.label}>Заметка (необязательно)</Text>
        <TextInput
          style={styles.input}
          value={note}
          onChangeText={setNote}
          placeholder="Например: После тренировки"
          placeholderTextColor={COLORS.textMuted}
        />

        {/* Кнопка сохранения */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleAdd}>
          <Text style={styles.saveBtnText}>Сохранить в дневник</Text>
        </TouchableOpacity>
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
  drinkBtn: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    gap: 6,
  },
  drinkBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  drinkText: { fontSize: SIZES.caption, fontWeight: '600', color: COLORS.textPrimary },
  drinkTextActive: { color: '#FFFFFF' },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 46,
    fontSize: SIZES.body,
    color: COLORS.textPrimary,
    marginBottom: 18,
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  saveBtnText: { color: '#FFFFFF', fontSize: SIZES.body, fontWeight: '600' },
});