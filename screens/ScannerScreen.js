<<<<<<< HEAD
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Modal,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

const DRINK_TYPES = [
  {
    id: 'water',
    name: 'Чистая вода',
    shortName: 'Вода',
    icon: 'water',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    badge: 'Вода 100%',
    ratio: 1,
    photo: 'https://avatars.mds.yandex.net/get-shedevrum/13998349/img_5fd1e04d8edc11ef90a296fbc5f708e6/orig',
  },
  {
    id: 'coffee',
    name: 'Кофе',
    shortName: 'Кофе',
    icon: 'cafe',
    color: '#D97706',
    bgColor: '#FEF3C7',
    badge: 'Кофеин',
    ratio: 0.8,
    photo: 'https://i.pinimg.com/474x/b0/fe/6a/b0fe6adf694735e90999009731575d4a.jpg',
  },
  {
    id: 'tea',
    name: 'Чай',
    shortName: 'Чай',
    icon: 'leaf',
    color: '#16A34A',
    bgColor: '#DCFCE7',
    badge: 'Гидратация 90%',
    ratio: 0.9,
    photo: 'https://png.pngtree.com/png-clipart/20250101/original/pngtree-freshly-brewed-green-tea-in-a-glass-cup-with-leaves-isolated-png-image_18462316.png',
  },
];

export default function ScannerScreen({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState(DRINK_TYPES[0]);
  const [volume, setVolume] = useState('250');

  const handleSave = () => {
    const numVolume = parseInt(volume, 10) || 250;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')} • Введено вручную`;

    const newDrink = {
      id: Date.now().toString(),
      name: selectedType.name,
      time: timeStr,
      volume: numVolume,
      effectiveVolume: Math.round(numVolume * selectedType.ratio),
      type: selectedType.id,
      badge: selectedType.badge,
      icon: selectedType.icon,
      color: selectedType.color,
      bgColor: selectedType.bgColor,
      note: 'Добавлено через ручной ввод',
      photo: selectedType.photo,
    };

    setModalVisible(false);
    navigation.navigate('Today', { addedDrink: newDrink });
  };

  return (
    <ImageBackground
      source={{
        uri: 'https://avatars.mds.yandex.net/i?id=06e45cc9133afaadb94e04f13620e8e0_l-4633333-images-thumbs&n=13',
      }}
      style={styles.bg}
    >
      <SafeAreaView style={styles.overlay}>
        {/* Верхняя панель */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.circleBtn}
            onPress={() => navigation.navigate('Today')}
          >
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.title}>Сканер напитка</Text>
          <TouchableOpacity style={styles.circleBtn}>
            <Ionicons name="flash" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Рамка наведения по центру */}
        <View style={styles.centerArea}>
          <View style={styles.scanFrame}>
            <View style={styles.laserLine} />
          </View>
          <View style={styles.hintPill}>
            <Text style={styles.hintText}>
              Наведите камеру на штрихкод бутылки
            </Text>
          </View>
        </View>

        {/* Кнопка открытия шторки ручного ввода */}
        <TouchableOpacity
          style={styles.manualBtn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.manualBtnText}>Ввести объем вручную</Text>
        </TouchableOpacity>

        {/* Модальная шторка ручного ввода объёма */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalSheet}>
              <View style={styles.handle} />
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Добавить напиток</Text>
                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={() => setModalVisible(false)}
                >
                  <Ionicons name="close" size={20} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              {/* Выбор типа напитка */}
              <Text style={styles.fieldLabel}>Выберите напиток</Text>
              <View style={styles.typesRow}>
                {DRINK_TYPES.map((item) => {
                  const active = selectedType.id === item.id;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.typeCard,
                        active && {
                          backgroundColor: COLORS.primaryLight,
                          borderColor: COLORS.primary,
                          borderWidth: 2,
                        },
                      ]}
                      onPress={() => setSelectedType(item)}
                    >
                      <Ionicons
                        name={item.icon}
                        size={22}
                        color={active ? COLORS.primary : item.color}
                      />
                      <Text
                        style={[
                          styles.typeName,
                          active && { color: COLORS.primary, fontWeight: '700' },
                        ]}
                      >
                        {item.shortName}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Поле ввода числа миллилитров */}
              <Text style={styles.fieldLabel}>Объем (мл)</Text>
              <View style={styles.volumeInputBox}>
                <TextInput
                  style={styles.volumeInput}
                  value={volume}
                  onChangeText={setVolume}
                  keyboardType="numeric"
                  placeholder="250"
                />
                <Text style={styles.unitText}>мл</Text>
              </View>

              {/* Быстрые кнопки объема */}
              <View style={styles.presetsRow}>
                {['100', '200', '250', '500'].map((val) => (
                  <TouchableOpacity
                    key={val}
                    style={[
                      styles.presetBtn,
                      volume === val && styles.presetBtnActive,
                    ]}
                    onPress={() => setVolume(val)}
                  >
                    <Text
                      style={[
                        styles.presetText,
                        volume === val && { color: COLORS.primary, fontWeight: '700' },
                      ]}
                    >
                      {val} мл
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Сохранить запись</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: COLORS.dark,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'space-between',
    padding: SIZES.padding,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: SIZES.h3,
    fontWeight: '700',
  },
  centerArea: {
    alignItems: 'center',
  },
  scanFrame: {
    width: 260,
    height: 260,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  laserLine: {
    height: 2,
    backgroundColor: '#38BDF8',
    width: '100%',
  },
  hintPill: {
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 100,
  },
  hintText: {
    color: '#FFFFFF',
    fontSize: SIZES.caption,
    fontWeight: '500',
  },
  manualBtn: {
    backgroundColor: COLORS.primary,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  manualBtnText: {
    color: '#FFFFFF',
    fontSize: SIZES.body,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 34,
  },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: '#CBD5E1',
    borderRadius: 100,
    alignSelf: 'center',
    marginBottom: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  modalTitle: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldLabel: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  typesRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  typeCard: {
    flex: 1,
    height: 72,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  typeName: {
    fontSize: SIZES.caption,
color: COLORS.textSecondary,
},
volumeInputBox: {
flexDirection: 'row',
alignItems: 'center',
backgroundColor: COLORS.background,
borderWidth: 1.5,
borderColor: COLORS.primary,
borderRadius: 14,
paddingHorizontal: 16,
height: 56,
marginBottom: 12,
},
volumeInput: {
flex: 1,
fontSize: 26,
fontWeight: '700',
color: COLORS.textPrimary,
},
unitText: {
fontSize: SIZES.h3,
fontWeight: '600',
color: COLORS.textSecondary,
},
presetsRow: {
flexDirection: 'row',
gap: 8,
marginBottom: 22,
},
presetBtn: {
flex: 1,
height: 36,
borderRadius: 10,
borderWidth: 1,
borderColor: COLORS.border,
alignItems: 'center',
justifyContent: 'center',
},
presetBtnActive: {
backgroundColor: COLORS.primaryLight,
borderColor: COLORS.primary,
},
presetText: {
fontSize: SIZES.caption,
color: COLORS.textSecondary,
},
saveBtn: {
backgroundColor: COLORS.primary,
height: 50,
borderRadius: 14,
alignItems: 'center',
justifyContent: 'center',
},
saveBtnText: {
color: '#FFFFFF',
fontSize: SIZES.body,
fontWeight: '600',
},
=======
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Modal,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

const DRINK_TYPES = [
  {
    id: 'water',
    name: 'Чистая вода',
    shortName: 'Вода',
    icon: 'water',
    color: '#0284C7',
    bgColor: '#E0F2FE',
    badge: 'Вода 100%',
    ratio: 1,
    photo: 'https://avatars.mds.yandex.net/get-shedevrum/13998349/img_5fd1e04d8edc11ef90a296fbc5f708e6/orig',
  },
  {
    id: 'coffee',
    name: 'Кофе',
    shortName: 'Кофе',
    icon: 'cafe',
    color: '#D97706',
    bgColor: '#FEF3C7',
    badge: 'Кофеин',
    ratio: 0.8,
    photo: 'https://i.pinimg.com/474x/b0/fe/6a/b0fe6adf694735e90999009731575d4a.jpg',
  },
  {
    id: 'tea',
    name: 'Чай',
    shortName: 'Чай',
    icon: 'leaf',
    color: '#16A34A',
    bgColor: '#DCFCE7',
    badge: 'Гидратация 90%',
    ratio: 0.9,
    photo: 'https://png.pngtree.com/png-clipart/20250101/original/pngtree-freshly-brewed-green-tea-in-a-glass-cup-with-leaves-isolated-png-image_18462316.png',
  },
];

export default function ScannerScreen({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState(DRINK_TYPES[0]);
  const [volume, setVolume] = useState('250');

  const handleSave = () => {
    const numVolume = parseInt(volume, 10) || 250;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')} • Введено вручную`;

    const newDrink = {
      id: Date.now().toString(),
      name: selectedType.name,
      time: timeStr,
      volume: numVolume,
      effectiveVolume: Math.round(numVolume * selectedType.ratio),
      type: selectedType.id,
      badge: selectedType.badge,
      icon: selectedType.icon,
      color: selectedType.color,
      bgColor: selectedType.bgColor,
      note: 'Добавлено через ручной ввод',
      photo: selectedType.photo,
    };

    setModalVisible(false);
    navigation.navigate('Today', { addedDrink: newDrink });
  };

  return (
    <ImageBackground
      source={{
        uri: 'https://avatars.mds.yandex.net/i?id=06e45cc9133afaadb94e04f13620e8e0_l-4633333-images-thumbs&n=13',
      }}
      style={styles.bg}
    >
      <SafeAreaView style={styles.overlay}>
        {/* Верхняя панель */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.circleBtn}
            onPress={() => navigation.navigate('Today')}
          >
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.title}>Сканер напитка</Text>
          <TouchableOpacity style={styles.circleBtn}>
            <Ionicons name="flash" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Рамка наведения по центру */}
        <View style={styles.centerArea}>
          <View style={styles.scanFrame}>
            <View style={styles.laserLine} />
          </View>
          <View style={styles.hintPill}>
            <Text style={styles.hintText}>
              Наведите камеру на штрихкод бутылки
            </Text>
          </View>
        </View>

        {/* Кнопка открытия шторки ручного ввода */}
        <TouchableOpacity
          style={styles.manualBtn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.manualBtnText}>Ввести объем вручную</Text>
        </TouchableOpacity>

        {/* Модальная шторка ручного ввода объёма */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalSheet}>
              <View style={styles.handle} />
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Добавить напиток</Text>
                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={() => setModalVisible(false)}
                >
                  <Ionicons name="close" size={20} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              {/* Выбор типа напитка */}
              <Text style={styles.fieldLabel}>Выберите напиток</Text>
              <View style={styles.typesRow}>
                {DRINK_TYPES.map((item) => {
                  const active = selectedType.id === item.id;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.typeCard,
                        active && {
                          backgroundColor: COLORS.primaryLight,
                          borderColor: COLORS.primary,
                          borderWidth: 2,
                        },
                      ]}
                      onPress={() => setSelectedType(item)}
                    >
                      <Ionicons
                        name={item.icon}
                        size={22}
                        color={active ? COLORS.primary : item.color}
                      />
                      <Text
                        style={[
                          styles.typeName,
                          active && { color: COLORS.primary, fontWeight: '700' },
                        ]}
                      >
                        {item.shortName}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Поле ввода числа миллилитров */}
              <Text style={styles.fieldLabel}>Объем (мл)</Text>
              <View style={styles.volumeInputBox}>
                <TextInput
                  style={styles.volumeInput}
                  value={volume}
                  onChangeText={setVolume}
                  keyboardType="numeric"
                  placeholder="250"
                />
                <Text style={styles.unitText}>мл</Text>
              </View>

              {/* Быстрые кнопки объема */}
              <View style={styles.presetsRow}>
                {['100', '200', '250', '500'].map((val) => (
                  <TouchableOpacity
                    key={val}
                    style={[
                      styles.presetBtn,
                      volume === val && styles.presetBtnActive,
                    ]}
                    onPress={() => setVolume(val)}
                  >
                    <Text
                      style={[
                        styles.presetText,
                        volume === val && { color: COLORS.primary, fontWeight: '700' },
                      ]}
                    >
                      {val} мл
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Сохранить запись</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: COLORS.dark,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'space-between',
    padding: SIZES.padding,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: SIZES.h3,
    fontWeight: '700',
  },
  centerArea: {
    alignItems: 'center',
  },
  scanFrame: {
    width: 260,
    height: 260,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  laserLine: {
    height: 2,
    backgroundColor: '#38BDF8',
    width: '100%',
  },
  hintPill: {
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 100,
  },
  hintText: {
    color: '#FFFFFF',
    fontSize: SIZES.caption,
    fontWeight: '500',
  },
  manualBtn: {
    backgroundColor: COLORS.primary,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  manualBtnText: {
    color: '#FFFFFF',
    fontSize: SIZES.body,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 34,
  },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: '#CBD5E1',
    borderRadius: 100,
    alignSelf: 'center',
    marginBottom: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  modalTitle: {
    fontSize: SIZES.h2,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldLabel: {
    fontSize: SIZES.caption,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  typesRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  typeCard: {
    flex: 1,
    height: 72,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  typeName: {
    fontSize: SIZES.caption,
color: COLORS.textSecondary,
},
volumeInputBox: {
flexDirection: 'row',
alignItems: 'center',
backgroundColor: COLORS.background,
borderWidth: 1.5,
borderColor: COLORS.primary,
borderRadius: 14,
paddingHorizontal: 16,
height: 56,
marginBottom: 12,
},
volumeInput: {
flex: 1,
fontSize: 26,
fontWeight: '700',
color: COLORS.textPrimary,
},
unitText: {
fontSize: SIZES.h3,
fontWeight: '600',
color: COLORS.textSecondary,
},
presetsRow: {
flexDirection: 'row',
gap: 8,
marginBottom: 22,
},
presetBtn: {
flex: 1,
height: 36,
borderRadius: 10,
borderWidth: 1,
borderColor: COLORS.border,
alignItems: 'center',
justifyContent: 'center',
},
presetBtnActive: {
backgroundColor: COLORS.primaryLight,
borderColor: COLORS.primary,
},
presetText: {
fontSize: SIZES.caption,
color: COLORS.textSecondary,
},
saveBtn: {
backgroundColor: COLORS.primary,
height: 50,
borderRadius: 14,
alignItems: 'center',
justifyContent: 'center',
},
saveBtnText: {
color: '#FFFFFF',
fontSize: SIZES.body,
fontWeight: '600',
},
>>>>>>> 1724ce9aba081e3993dea258893a13535f2bc88d
});