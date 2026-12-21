import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';

/**
 * Кастомная выпадающая панель снизу (Bottom Sheet) на базе стандартного Modal
 * Пропсы:
 * - visible: открыта ли панель (true/false)
 * - onClose: функция закрытия панели
 * - title: заголовок в шапке шторки
 * - children: внутреннее содержимое шторки
 */
export default function AppBottomSheet({ visible, onClose, title, children }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Затемнённый фон 50% (Backdrop): нажатие вне белого блока закрывает окно */}
      <Pressable style={styles.backdrop} onPress={onClose}>
        {/* Белый блок снизу: stopPropagation не даёт клику внутри закрыть шторку */}
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          {/* Горизонтальная полоса-индикатор для свайпа */}
          <View style={styles.handle} />

          {/* Шапка модалки: заголовок и крестик закрытия */}
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={22} color={colors.TEXT_SECONDARY} />
            </TouchableOpacity>
          </View>

          {/* Контент модального окна */}
          <View style={styles.body}>{children}</View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)', // Полупрозрачное затемнение 50%
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.SURFACE,
    borderTopLeftRadius: 24,  // Закруглённые верхние углы
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.BORDER,
    alignSelf: 'center',
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.TEXT_PRIMARY,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.BACKGROUND,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    gap: 12,
  },
});