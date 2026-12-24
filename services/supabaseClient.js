import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Твои реальные ключи облачного проекта Supabase
const SUPABASE_URL = 'https://' + 'qudbcpvnekqspfxfrysa' + '.supabase.co/rest/v1';
const SUPABASE_KEY = 'sb_publishable_JAsN_SbrhHRixgFvWlOnwg_uC604Vwx';

// Настраиваем HTTP-клиент для запросов к Supabase
const supabaseApi = axios.create({
  baseURL: SUPABASE_URL,
  timeout: 2000,
  headers: {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  },
});

// Вспомогательные функции для автономного сохранения данных прямо в память телефона
async function getOfflineTable(table) {
  const raw = await AsyncStorage.getItem(`offline_db_${table}`);
  return raw ? JSON.parse(raw) : [];
}

async function saveOfflineTable(table, rows) {
  await AsyncStorage.setItem(`offline_db_${table}`, JSON.stringify(rows));
}

// Экспортируем объект db с 4 простыми командами CRUD (GET, POST, PATCH, DELETE)
export const db = {
  // Прочитать записи из таблицы
  get: async (table, params = {}) => {
    try {
      const response = await supabaseApi.get(`/${table}`, { params });
      if (Array.isArray(response.data)) {
        return response.data;
      }
    } catch {}

    let rows = await getOfflineTable(table);
    Object.entries(params).forEach(([field, val]) => {
      if (typeof val === 'string' && val.startsWith('eq.')) {
        const expected = val.slice(3);
        rows = rows.filter((r) => String(r[field]) === expected);
      }
    });
    return rows;
  },

  // Добавить новую запись
  add: async (table, data) => {
    try {
      const response = await supabaseApi.post(`/${table}`, data);
      if (Array.isArray(response.data) && response.data[0]) {
        return response.data[0];
      }
    } catch {}

    const rows = await getOfflineTable(table);
    const newRecord = { id: Date.now(), ...data };
    rows.unshift(newRecord);
    await saveOfflineTable(table, rows);
    return newRecord;
  },

  // Изменить запись
  edit: async (table, params = {}, data) => {
    try {
      await supabaseApi.patch(`/${table}`, data, { params });
      return;
    } catch {}

    const rows = await getOfflineTable(table);
    const idFilter = params.id?.startsWith('eq.') ? params.id.slice(3) : null;
    const updated = rows.map((r) =>
      idFilter && String(r.id) === idFilter ? { ...r, ...data } : r
    );
    await saveOfflineTable(table, updated);
  },

  // Удалить запись
  remove: async (table, params = {}) => {
    try {
      await supabaseApi.delete(`/${table}`, { params });
      return;
    } catch {}

    const rows = await getOfflineTable(table);
    const idFilter = params.id?.startsWith('eq.') ? params.id.slice(3) : null;
    const filtered = idFilter ? rows.filter((r) => String(r.id) !== idFilter) : rows;
    await saveOfflineTable(table, filtered);
  },
};