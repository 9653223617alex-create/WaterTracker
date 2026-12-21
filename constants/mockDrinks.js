/**
 * Шаблоны напитков с коэффициентами гидратации, приоритетами и фотографиями
 */
const DRINK_TEMPLATES = [
  {
    name: 'Чистая артезианская вода',
    category: 'Вода',
    icon: 'water',
    ratio: 1.0, // Коэффициент усвоения 100%
    color: '#0284C7',
    bgColor: '#E0F2FE',
    priority: 'high', // Высокий приоритет для водного баланса
    photo: 'https://media.istockphoto.com/id/492258348/ru/%D1%84%D0%BE%D1%82%D0%BE/%D0%BD%D0%B0%D1%82%D1%83%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9-%D0%B2%D0%BE%D0%B4%D1%8B-%D0%B2-%D1%81%D1%82%D0%B0%D0%BA%D0%B0%D0%BD%D0%B5.jpg?s=612x612&w=0&k=20&c=FTYugSFD9cX8N9ENtE_8IHaUyZRQqbr7MXGTgZOECf0=',
  },
  {
    name: 'Минеральная вода без газа',
    category: 'Вода',
    icon: 'water',
    ratio: 1.0,
    color: '#0369A1',
    bgColor: '#E0F2FE',
    priority: 'high',
    photo: 'https://thumbs.dreamstime.com/b/none-7166544.jpg',
  },
  {
    name: 'Зелёный чай с жасмином',
    category: 'Чай',
    icon: 'leaf',
    ratio: 0.9, // Коэффициент усвоения 90%
    color: '#15803D',
    bgColor: '#DCFCE7',
    priority: 'medium', // Средний приоритет
    photo: 'https://img.povar.ru/main-micro/97/25/0a/3a/zelenii_chai_s_jasminom-280809.JPG',
  },
  {
    name: 'Американо без сахара',
    category: 'Кофе',
    icon: 'cafe',
    ratio: 0.8, // Коэффициент усвоения 80%
    color: '#B45309',
    bgColor: '#FEF3C7',
    priority: 'low', // Низкий приоритет
    photo: 'https://main-cdn.sbermegamarket.ru/big1/hlr-system/-11/201/195/094/281/535/100074267400b0.jpg',
  },
];

// Вложенные локации приёма напитков с адресами и GPS-координатами
const LOCATIONS = [
  {
    placeName: 'Дом (Бирюлёво Восточное)',
    address: 'г. Москва, ул. Липецкая, д. 36/20',
    coordinates: { latitude: 55.5882, longitude: 37.6745 },
  },
  {
    placeName: 'Учебный корпус / Колледж',
    address: 'г. Москва, Варшавское ш., д. 129',
    coordinates: { latitude: 55.6124, longitude: 37.6061 },
  },
  {
    placeName: 'Фитнес-клуб АкваСпорт',
    address: 'г. Москва, ул. Бирюлёвская, д. 51',
    coordinates: { latitude: 55.5841, longitude: 37.6689 },
  },
  {
    placeName: 'Кофейня у парка Царицыно',
    address: 'г. Москва, ул. Дольская, д. 1',
    coordinates: { latitude: 55.6156, longitude: 37.6869 },
  },
];

// Варианты объёмов (мл) и заметок для генерации
const VOLUMES = new Array(200, 250, 300, 350, 500);
const NOTES = [
  'Утренний стакан натощак для запуска метаболизма',
  'Во время лекции для поддержания концентрации',
  'После интенсивной тренировки в зале',
  'Дневной перерыв на прогулке',
  'Вечернее восполнение водного баланса',
];

/**
 * Генерируем массив из 32 реалистичных объектов (от 30 до 40 по заданию).
 * Первые 3 записи относятся к сегодняшнему дню (21 декабря), остальные — к 15–20 декабря.
 */
export const MOCK_DRINKS = Array.from({ length: 32 }, (_, index) => {
  const template = DRINK_TEMPLATES[index % DRINK_TEMPLATES.length];
  const location = LOCATIONS[index % LOCATIONS.length];
  const volume = VOLUMES[index % VOLUMES.length];
  const effectiveVolume = Math.round(volume * template.ratio);

  // Распределяем даты по числам декабря
  const dayOffset = index < 3 ? 0 : Math.floor((index - 3) / 5) + 1;
  const dayNumber = Math.max(15, 21 - dayOffset);
  const hour = String(9 + (index % 11)).padStart(2, '0');
  const minute = String((index * 15) % 60).padStart(2, '0');

  return {
    id: `drink_${1000 + index}`,
    name: template.name,
    category: template.category,
    day: dayNumber,
    time:
      dayNumber === 21
        ? `Сегодня • ${hour}:${minute}`
        : `${dayNumber} декабря • ${hour}:${minute}`,
    volume,
    effectiveVolume,
    ratio: template.ratio,
    icon: template.icon,
    color: template.color,
    bgColor: template.bgColor,
    priority: template.priority, // Приоритет ('high' | 'medium' | 'low')
    status: 'completed',          // Текущий статус записи
    note: NOTES[index % NOTES.length],
    photo: template.photo,        // Ссылка на фотографию напитка

    // Вложенная сущность 1: контакты пользователя и источник создания записи
    userInfo: {
      fullName: 'Анастасия Кузнецова',
      phone: '+7 (965) 322-36-17',
      email: '9653223617alex@gmail.com',
      source: index % 2 === 0 ? 'Быстрый трекер' : 'Ручной ввод',
    },

    // Вложенная сущность 2: адрес и географические координаты
    location: {
      placeName: location.placeName,
      address: location.address,
      coordinates: location.coordinates,
    },

    // Вложенная сущность 3: история изменений статуса записи
    statusHistory: [
      {
        status: 'pending',
        label: 'Запланировано в расписании',
        timestamp: `${dayNumber}.12.2026 ${hour}:00`,
      },
      {
        status: 'completed',
        label: 'Подтверждено и зачтено в норму',
        timestamp: `${dayNumber}.12.2026 ${hour}:${minute}`,
      },
    ],
  };
});