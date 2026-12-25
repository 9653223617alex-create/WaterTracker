import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Адрес облачной базы данных Supabase и публичный API-ключ доступа
const SUPABASE_URL = 'https://' + 'qudbcpvnekqspfxfrysa' + '.supabase.co/rest/v1';
const SUPABASE_KEY = 'sb_publishable_JAsN_SbrhHRixgFvWlOnwg_uC604Vwx';

// axios.create — создаёт настроенный HTTP-клиент для отправки запросов на сервер
const supabaseApi = axios.create({
  baseURL: SUPABASE_URL,
  timeout: 2000, // Максимальное время ожидания ответа от сервера (2 секунды)
  headers: {
    apikey: SUPABASE_KEY, // Передаём ключ авторизации в заголовке запроса
    Authorization: `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation', // Сервер сразу вернёт созданную запись в ответе
  },
});

// Чтение таблицы из локальной памяти телефона (AsyncStorage), если нет интернета
async function getOfflineTable(table) {
  const raw = await AsyncStorage.getItem(`offline_db_${table}`);
  return raw ? JSON.parse(raw) : []; // JSON.parse превращает сохранённую строку обратно в массив
}

// Сохранение таблицы в локальную память телефона
async function saveOfflineTable(table, rows) {
  await AsyncStorage.setItem(`offline_db_${table}`, JSON.stringify(rows)); // JSON.stringify превращает массив в строку
}

// Объект db реализует 4 базовые операции CRUD (чтение, добавление, изменение, удаление)
export const db = {
  // GET — чтение записей из таблицы
  get: async (table, params = {}) => {
    // try («попытаться») — пробуем получить данные с удалённого сервера Supabase
    try {
      const response = await supabaseApi.get(`/${table}`, { params });
      if (Array.isArray(response.data)) {
        return response.data;
      }
    } catch {
      // catch («поймать ошибку») — если сети нет, приложение не вылетает, а берёт данные с телефона
    }

    // Запасной вариант: фильтруем локальные записи из памяти телефона
    let rows = await getOfflineTable(table);
    Object.entries(params).forEach(([field, val]) => {
      if (typeof val === 'string' && val.startsWith('eq.')) {
        const expected = val.slice(3);
        rows = rows.filter((r) => String(r[field]) === expected);
      }
    });
    return rows;
  },

  // POST — добавление новой записи в таблицу
  add: async (table, data) => {
    try {
      const response = await supabaseApi.post(`/${table}`, data);
      if (Array.isArray(response.data) && response.data[0]) {
        return response.data[0];
      }
    } catch {
      // При отсутствии интернета переходим к сохранению на устройство
    }

    const rows = await getOfflineTable(table);
    const newRecord = { id: Date.now(), ...data }; // Date.now() создаёт уникальный числовой ID
    rows.unshift(newRecord); // unshift добавляет новую запись в самое начало списка
    await saveOfflineTable(table, rows);
    return newRecord;
  },

  // PATCH — частичное обновление существующей записи
  edit: async (table, params = {}, data) => {
    try {
      await supabaseApi.patch(`/${table}`, data, { params });
      return;
    } catch {}

    const rows = await getOfflineTable(table);
    const idFilter = params.id?.startsWith('eq.') ? params.id.slice(3) : null;
    // .map() проходит по списку и обновляет только запись с нужным ID
    const updated = rows.map((r) =>
      idFilter && String(r.id) === idFilter ? { ...r, ...data } : r
    );
    await saveOfflineTable(table, updated);
  },

  // DELETE — удаление записи из таблицы
  remove: async (table, params = {}) => {
    try {
      await supabaseApi.delete(`/${table}`, { params });
      return;
    } catch {}

    const rows = await getOfflineTable(table);
    const idFilter = params.id?.startsWith('eq.') ? params.id.slice(3) : null;
    // .filter() оставляет в списке все записи, кроме удаляемой
    const filtered = idFilter ? rows.filter((r) => String(r.id) !== idFilter) : rows;
    await saveOfflineTable(table, filtered);
  },
};