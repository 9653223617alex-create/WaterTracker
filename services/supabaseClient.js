import axios from 'axios';

// 1. Твои реальные ключи и ссылка облачного проекта Supabase
const SUPABASE_URL = 'https://' + 'qudbcpvnekqspfxfrysa' + '.supabase.co/rest/v1';
const SUPABASE_KEY = 'sb_publishable_JAsN_SbrhHRixgFvWlOnwg_uC604Vwx';

// 2. Адрес резервного локального сервера Express на ноутбуке (сработает, если облако заблокировано сетью)
const LOCAL_SERVER_URL = 'http://172.18.19.251' + ':8082/api';

// Клиент для подключения к облачной базе Supabase с передачей твоего API-ключа
const supabaseApi = axios.create({
  baseURL: SUPABASE_URL,
  timeout: 4000,
  headers: {
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json',
    Prefer: 'return=representation', // Сервер сразу вернёт созданную запись
  },
});

// Клиент для подключения к локальному серверу Node.js + Express
const localApi = axios.create({
  baseURL: LOCAL_SERVER_URL,
  timeout: 4000,
});

// 4 простые CRUD-команды для работы с таблицами базы данных (GET, POST, PATCH, DELETE):
// Сначала приложение обращается в Supabase с твоими ключами, а если нет доступа к облаку — на локальный сервер
export const db = {
  // Прочитать записи из таблицы (GET)
  get: async (table, params) => {
    try {
      const response = await supabaseApi.get(`/${table}`, { params });
      return response.data;
    } catch (error) {
      const response = await localApi.get(`/${table}`, { params });
      return response.data;
    }
  },

  // Добавить новую запись в таблицу (POST)
  add: async (table, data) => {
    try {
      const response = await supabaseApi.post(`/${table}`, data);
      return response.data[0];
    } catch (error) {
      const response = await localApi.post(`/${table}`, data);
      return response.data[0];
    }
  },

  // Изменить запись в таблице (PATCH)
  edit: async (table, params, data) => {
    try {
      await supabaseApi.patch(`/${table}`, data, { params });
    } catch (error) {
      await localApi.patch(`/${table}`, data, { params });
    }
  },

  // Удалить запись из таблицы (DELETE)
  remove: async (table, params) => {
    try {
      await supabaseApi.delete(`/${table}`, { params });
    } catch (error) {
      await localApi.delete(`/${table}`, { params });
    }
  },
};