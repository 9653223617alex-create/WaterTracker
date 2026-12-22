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

const LOCAL_PHOTOS = {
  Вода: require('../assets/water.jpg'),
  Кофе: require('../assets/coffee.jpg'),
  Чай: require('../assets/green tea.jpg'),
};

export default function DetailScreen({ route, navigation }) {
  // Принимаем либо drinkId из локального списка, либо apiDrink, переданный после запроса к API
  const { drinkId, apiDrink } = route.params || {};

  const drink = useWaterStore((state) =>
    state.drinks.find((item) => item.id === drinkId)
  );
  const addDrink = useWaterStore((state) => state.addDrink);
  const updateDrink = useWaterStore((state) => state.updateDrink);
  const deleteDrink = useWaterStore((state) => state.deleteDrink);
  const isLoading = useWaterStore((state) => state.isLoading);

  const [editSheetVisible, setEditSheetVisible] = useState(false);
  const [editVolume, setEditVolume] = useState(drink ? String(drink.volume) : '250');
  const [editNote, setEditNote] = useState(drink ? drink.note : '');

  // Режим 1: Отображение напитка, полученного из внешнего Open Food Facts API
  if (apiDrink) {
    const apiPhoto = LOCAL_PHOTOS[apiDrink.category] || LOCAL_PHOTOS['Вода'];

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
        note: `Из API (${apiDrink.brand}) • ${apiDrink.kcal} ккал/100мл`,
        source: 'Open Food Facts API',
      });
      navigation.navigate('MainTabs', { screen: 'Today' });
    };

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Image source={apiPhoto} style={styles.photo} />

          <AppCard style={styles.mainCard}>
            <View style={[styles.iconBox, { backgroundColor: apiDrink.bgColor }]}>
              <Ionicons name={apiDrink.icon} size={28} color={apiDrink.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.drinkName}>{apiDrink.name}</Text>
              <Text style={styles.drinkTime}>Бренд: {apiDrink.brand}</Text>
            </View>
          </AppCard>

          <View style={styles.statsRow}>
            <AppCard style={styles.statCard}>
              <Text style={styles.statLabel}>Калорийность</Text>
              <Text style={styles.statValue}>{apiDrink.kcal} ккал</Text>
            </AppCard>
            <AppCard style={styles.statCard}>
              <Text style={styles.statLabel}>Коэф. воды</Text>
              <Text style={[styles.statValue, { color: COLORS.primary }]}>
                {Math.round(apiDrink.ratio * 100)}%
              </Text>
            </AppCard>
          </View>

          <AppCard style={styles.sectionCard}>
            <Text style={styles.statLabel}>Состав (из внешнего API)</Text>
            <Text style={styles.bodyText}>{apiDrink.ingredients}</Text>
          </AppCard>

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

  // Режим 2: Отображение обычной записи из дневника
  if (!drink) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.emptyText}>Запись не найдена или была удалена</Text>
      </SafeAreaView>
    );
  }

  const photoSource = LOCAL_PHOTOS[drink.category] || LOCAL_PHOTOS['Вода'];

  const handleSaveEdit = async () => {
    const ml = parseInt(editVolume, 10);
    if (!ml || ml <= 0) {
      Alert.alert('Ошибка', 'Введите корректный объём');
      return;
    }
    await updateDrink(drink.id, {
      volume: ml,
      note: editNote.trim() || drink.note,
    });
    setEditSheetVisible(false);
  };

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
        <Image source={photoSource} style={styles.photo} />

        <AppCard style={styles.mainCard}>
          <View style={[styles.iconBox, { backgroundColor: drink.bgColor }]}>
            <Ionicons name={drink.icon} size={28} color={drink.color} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.drinkName}>{drink.name}</Text>
            <Text style={styles.drinkTime}>{drink.time}</Text>
          </View>
        </AppCard>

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

        <AppCard style={styles.sectionCard}>
          <Text style={styles.statLabel}>Заметка</Text>
          <Text style={styles.bodyText}>{drink.note}</Text>
        </AppCard>

        {drink.location && (
          <AppCard style={styles.sectionCard}>
            <Text style={styles.statLabel}>Место приёма и GPS-координаты</Text>
            <Text style={styles.boldText}>{drink.location.placeName}</Text>
            <Text style={styles.bodyText}>{drink.location.address}</Text>
            <Text style={styles.coordText}>
              GPS: {drink.location.coordinates.latitude}, {drink.location.coordinates.longitude}
            </Text>
          </AppCard>
        )}

        {drink.userInfo && (
          <AppCard style={styles.sectionCard}>
            <Text style={styles.statLabel}>Контакты и источник</Text>
            <Text style={styles.boldText}>{drink.userInfo.fullName}</Text>
            <Text style={styles.bodyText}>{drink.userInfo.phone}</Text>
            <Text style={styles.coordText}>Способ записи: {drink.userInfo.source}</Text>
          </AppCard>
        )}

        {drink.statusHistory && (
          <AppCard style={styles.sectionCard}>
            <Text style={styles.statLabel}>История изменений статуса</Text>
            {drink.statusHistory.map((h, i) => (
              <View key={i} style={styles.historyRow}>
                <Ionicons name="checkmark-circle" size={16} color="#16A34A" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.bodyText}>{h.label}</Text>
                  <Text style={styles.coordText}>{h.timestamp}</Text>
                </View>
              </View>
            ))}
          </AppCard>
        )}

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

        <AppButton
          title="Удалить запись"
          variant="danger"
          leftIcon="trash-outline"
          loading={isLoading}
          onPress={handleDelete}
        />
      </ScrollView>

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
  boldText: { fontSize: SIZES.body, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 2 },
  bodyText: { fontSize: SIZES.body, color: COLORS.textPrimary },
  coordText: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
  historyRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginTop: 8 },
});