import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';
import { useWaterStore } from '../store/useWaterStore';
import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import AppInput from '../components/ui/AppInput';
import AppBottomSheet from '../components/ui/AppBottomSheet';

// Локальные фотографии напитков из папки assets (используются для записей в дневнике)
const LOCAL_PHOTOS = {
  Вода: require('../assets/water.jpg'),
  Кофе: require('../assets/coffee.jpg'),
  Чай: require('../assets/green tea.jpg'),
};

export default function DetailScreen({ route, navigation }) {
  // Получаем параметры, переданные с предыдущего экрана:
  // drinkId — если открыли запись из дневника, apiDrink — если открыли напиток из поиска API
  const { drinkId, apiDrink } = route.params || {};

  // Достаём нужную запись и CRUD-функции (создание, изменение, удаление) из Zustand
  const drink = useWaterStore((state) => state.drinks.find((item) => item.id === drinkId));
  const addDrink = useWaterStore((state) => state.addDrink);
  const updateDrink = useWaterStore((state) => state.updateDrink);
  const deleteDrink = useWaterStore((state) => state.deleteDrink);
  const isLoading = useWaterStore((state) => state.isLoading);

  // Состояния для всплывающего окна редактирования записи
  const [editSheetVisible, setEditSheetVisible] = useState(false);
  const [editVolume, setEditVolume] = useState(drink ? String(drink.volume) : '250');
  const [editNote, setEditNote] = useState(drink ? drink.note : '');

  // =========================================================================
  // РЕЖИМ 1: Пользователь открыл напиток из поиска по внешнему API
  // =========================================================================
  if (apiDrink) {
    // Функция добавления найденного в API напитка в ежедневный дневник
    const handleAddFromApi = async () => {
      await addDrink({
        name: apiDrink.name,
        category: apiDrink.category,
        volume: 250,
        effectiveVolume: Math.round(250 * apiDrink.ratio),
        ratio: apiDrink.ratio,
        icon: apiDrink.icon,
        color: apiDrink.color,
        bgColor: apiDrink.bgColor,
        note: 'Добавлено из справочника API',
        source: 'Внешний API',
      });
      // Возвращаемся на вкладку «Сегодня»
      navigation.navigate('MainTabs', { screen: 'Today' });
    };

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>
          {/* Карточка с названием и категорией напитка */}
          <AppCard style={styles.mainCard}>
            <View style={[styles.iconBox, { backgroundColor: apiDrink.bgColor }]}>
              <Ionicons name={apiDrink.icon} size={28} color={apiDrink.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.drinkName}>{apiDrink.name}</Text>
              <Text style={styles.drinkTime}>Категория: {apiDrink.category}</Text>
            </View>
          </AppCard>

          {/* Карточка с описанием, полученным от сервера API */}
          <AppCard style={styles.sectionCard}>
            <Text style={styles.statLabel}>Описание напитка (из API)</Text>
            <Text style={styles.bodyText}>{apiDrink.ingredients}</Text>
          </AppCard>

          {/* Кнопка сохранения напитка в дневник */}
          <AppButton
            title="Добавить 250 мл в дневник"
            leftIcon="add-circle-outline"
            loading={isLoading}
            onPress={handleAddFromApi}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  // =========================================================================
  // РЕЖИМ 2: Пользователь открыл свою запись из дневника (с фото из assets)
  // =========================================================================
  if (!drink) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.emptyText}>Запись не найдена</Text>
      </SafeAreaView>
    );
  }

  // Выбираем фотографию из папки assets в зависимости от категории напитка
  const photoSource = LOCAL_PHOTOS[drink.category] || LOCAL_PHOTOS['Вода'];

  // Функция сохранения отредактированного объёма и заметки (запрос PATCH на сервер)
  const handleSaveEdit = async () => {
    const ml = parseInt(editVolume, 10);
    if (!ml || ml <= 0) {
      Alert.alert('Ошибка', 'Введите корректный объём');
      return;
    }
    await updateDrink(drink.id, { volume: ml, note: editNote.trim() || drink.note });
    setEditSheetVisible(false);
  };

  // Функция удаления записи с подтверждением (запрос DELETE на сервер)
  const handleDelete = () => {
    Alert.alert('Удалить запись?', 'Объём будет вычтен из дневной статистики.', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Удалить',
        style: 'destructive',
        onPress: async () => {
          await deleteDrink(drink.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Локальная фотография напитка из папки assets */}
        <Image source={photoSource} style={styles.photo} />

        {/* Название напитка и время добавления */}
        <AppCard style={styles.mainCard}>
          <View style={[styles.iconBox, { backgroundColor: drink.bgColor }]}>
            <Ionicons name={drink.icon} size={28} color={drink.color} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.drinkName}>{drink.name}</Text>
            <Text style={styles.drinkTime}>{drink.time}</Text>
          </View>
        </AppCard>

        {/* Две карточки: общий объём и объём, зачтённый с учётом коэффициента */}
        <View style={styles.statsRow}>
          <AppCard style={styles.statCard}>
            <Text style={styles.statLabel}>Объём напитка</Text>
            <Text style={styles.statValue}>{drink.volume} мл</Text>
          </AppCard>
          <AppCard style={styles.statCard}>
            <Text style={styles.statLabel}>Зачтено в норму</Text>
            <Text style={[styles.statValue, { color: COLORS.primary }]}>
              {drink.effectiveVolume} мл
            </Text>
          </AppCard>
        </View>

        {/* Карточка с заметкой */}
        <AppCard style={styles.sectionCard}>
          <Text style={styles.statLabel}>Заметка</Text>
          <Text style={styles.bodyText}>{drink.note || 'Без заметки'}</Text>
        </AppCard>

        {/* Кнопка открытия окна редактирования */}
        <AppButton
          title="Редактировать запись"
          variant="secondary"
          leftIcon="create-outline"
          onPress={() => {
            setEditVolume(String(drink.volume));
            setEditNote(drink.note);
            setEditSheetVisible(true);
          }}
          style={{ marginBottom: 10 }}
        />

        {/* Кнопка удаления записи */}
        <AppButton
          title="Удалить запись"
          variant="danger"
          leftIcon="trash-outline"
          loading={isLoading}
          onPress={handleDelete}
        />
      </ScrollView>

      {/* Всплывающая панель (BottomSheet) для редактирования записи */}
      <AppBottomSheet
        visible={editSheetVisible}
        onClose={() => setEditSheetVisible(false)}
        title="Редактирование записи"
      >
        <AppInput
          label="Объём (мл)"
          icon="water-outline"
          value={editVolume}
          onChangeText={setEditVolume}
          keyboardType="numeric"
        />
        <AppInput
          label="Заметка"
          icon="create-outline"
          value={editNote}
          onChangeText={setEditNote}
        />
        <AppButton title="Сохранить изменения" loading={isLoading} onPress={handleSaveEdit} />
      </AppBottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingTop: 12, paddingBottom: 30 },
  emptyText: { textAlign: 'center', marginTop: 40, color: COLORS.textSecondary },
  photo: { width: '100%', height: 180, borderRadius: 20, marginBottom: 14 },
  mainCard: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 12 },
  iconBox: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  drinkName: { fontSize: SIZES.h3, fontWeight: '700', color: COLORS.textPrimary },
  drinkTime: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  statCard: { flex: 1 },
  statLabel: { fontSize: SIZES.caption, color: COLORS.textSecondary, marginBottom: 6 },
  statValue: { fontSize: SIZES.h2, fontWeight: '700', color: COLORS.textPrimary },
  sectionCard: { marginBottom: 12 },
  bodyText: { fontSize: SIZES.body, color: COLORS.textPrimary },
});