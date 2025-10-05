import { Category, Event, SkillLevel, User, Chat, Message, Expense } from './types';

export const CATEGORIES: Category[] = ['Спорт', 'Настольные игры', 'Хобби', 'Прогулки', 'Культура', 'Походы', 'IT', 'Образование', 'Бег', 'Другое'];
export const SKILL_LEVELS: SkillLevel[] = ['Любой', 'Новичок', 'Средний', 'Продвинутый'];
export const INTERESTS_SUGGESTIONS = ['#Спорт', '#Культура', '#Фотография', '#Настольные игры', '#Программирование', '#Кино', '#Походы', '#Волейбол', '#Рисование', '#Музыка', '#Путешествия', '#Кулинария', '#IT', '#Бег'];


export const MOCK_USERS: User[] = [
    { 
        id: 1, 
        name: 'Анна', 
        avatar: 'https://picsum.photos/seed/anna/40/40', 
        city: 'Москва', 
        interests: ['#Спорт', '#Культура', '#Фотография'],
        reviews: [
            {
                id: 1,
                eventId: 2,
                eventName: 'Играем в "Дюна: Империум"',
                reviewerId: 2,
                reviewerName: 'Иван',
                reviewerAvatar: 'https://picsum.photos/seed/ivan/40/40',
                rating: 5,
                comment: 'Отличный стратег и приятный собеседник!'
            }
        ] 
    },
    { id: 2, name: 'Иван', avatar: 'https://picsum.photos/seed/ivan/40/40', city: 'Москва', interests: ['#Настольные игры', '#Программирование', '#Кино'], reviews: [] },
    { id: 3, name: 'Мария', avatar: 'https://picsum.photos/seed/maria/40/40', city: 'Ташкент', interests: ['#Походы', '#Волейбол', '#Рисование', '#Бег'], reviews: [] },
    { id: 4, name: 'Петр', avatar: 'https://picsum.photos/seed/petr/40/40', city: 'Санкт-Петербург', interests: ['#Музыка', '#История', '#Прогулки'], reviews: [] },
    { id: 5, name: 'Дмитрий', avatar: 'https://picsum.photos/seed/dmitry/40/40', city: 'Ташкент', interests: ['#Спорт', '#Волейбол'], reviews: [] },
    { id: 6, name: 'Sardor', avatar: 'https://picsum.photos/seed/sardor/40/40', city: 'Ташкент', interests: ['#IT', '#Программирование'], reviews: [] },
    { id: 7, name: 'Tashkent Hikers', avatar: 'https://picsum.photos/seed/hikers/40/40', city: 'Ташкент', interests: ['#Походы', '#Природа'], reviews: [] },
    { id: 8, name: 'Елена', avatar: 'https://picsum.photos/seed/elena/40/40', city: 'Ташкент', interests: ['#Фотография', '#Искусство'], reviews: [] },
    { id: 9, name: 'Анна Т.', avatar: 'https://picsum.photos/seed/anna-t/40/40', city: 'Ташкент', interests: ['#Настольные игры', '#Кино'], reviews: [] },
];

const [userAnna, userIvan, userMaria, userPetr, userDmitry, userSardor, userTashkentHikers, userElena, userAnnaT] = MOCK_USERS;

const TASHKENT_EVENTS: Event[] = [
    {
        id: 12,
        title: 'Вечерний волейбол на "Пахтакоре"',
        category: 'Спорт',
        location: 'Стадион "Пахтакор", Ташкент',
        dateTime: new Date(new Date().setHours(19, 30, 0, 0)).toISOString(),
        participantsNeeded: 10,
        skillLevel: 'Любой',
        description: 'Собираемся для дружеской игры в волейбол. Уровень любой, главное — желание.',
        creator: userDmitry,
        participants: [userDmitry, userSardor, userElena, userMaria, MOCK_USERS[0], MOCK_USERS[1], MOCK_USERS[3]], // 7 participants
        latitude: 41.3263,
        longitude: 69.2464,
    },
    {
        id: 13,
        title: 'Играем в "Мафию" (для новичков)',
        category: 'Настольные игры',
        location: 'Кафе "Bon!", Ташкент',
        dateTime: new Date(Date.now() + 86400000 * 1).toISOString(),
        participantsNeeded: 12,
        skillLevel: 'Новичок',
        description: 'Ищем мирных жителей и пару мафиози. Объясним правила для всех новеньких.',
        creator: userAnnaT,
        participants: [userAnnaT, userSardor, userElena, userDmitry, userMaria, ...MOCK_USERS.slice(0,6)], // 11 participants
        latitude: 41.3111,
        longitude: 69.2797,
    },
    {
        id: 14,
        title: 'IT-митап: обсуждаем Flutter & AI',
        category: 'IT',
        location: 'Коворкинг GroundZero, Ташкент',
        dateTime: new Date(Date.now() + 86400000 * 2).toISOString(),
        participantsNeeded: 30,
        skillLevel: 'Любой',
        description: 'Обсуждаем последние тренды в мобильной разработке и искусственном интеллекте.',
        creator: userSardor,
        participants: Array.from({ length: 25 }, (_, i) => MOCK_USERS[i % MOCK_USERS.length]),
        latitude: 41.3060,
        longitude: 69.2612,
    },
    {
        id: 15,
        title: 'Поход на Большой Чимган (однодневный)',
        category: 'Походы',
        location: 'Сбор у гостиницы "Узбекистан", Ташкент',
        dateTime: new Date(Date.now() + 86400000 * 4).toISOString(),
        participantsNeeded: 16,
        skillLevel: 'Средний',
        description: 'Живописный маршрут на целый день. Нужна хорошая физическая подготовка.',
        creator: userTashkentHikers,
        participants: Array.from({ length: 16 }, (_, i) => MOCK_USERS[i % MOCK_USERS.length]),
        latitude: 41.3126,
        longitude: 69.2838,
    },
    {
        id: 16,
        title: 'Утренняя пробежка вдоль канала Анхор',
        category: 'Бег',
        location: 'Парк Анхор, Ташкент',
        dateTime: new Date(Date.now() + 86400000 * 3).toISOString(),
        participantsNeeded: 8,
        skillLevel: 'Любой',
        description: 'Легкая пробежка для бодрого начала дня. Темп спокойный.',
        creator: userMaria,
        participants: [userMaria, userDmitry, userAnnaT], // 3 participants
        latitude: 41.3200,
        longitude: 69.2700,
    },
    {
        id: 17,
        title: 'Фотопрогулка по старому городу',
        category: 'Хобби',
        location: 'Медресе Кукельдаш, Ташкент',
        dateTime: new Date(Date.now() + 86400000 * 3.5).toISOString(),
        participantsNeeded: 5,
        skillLevel: 'Любой',
        description: 'Ищем красивые кадры и наслаждаемся атмосферой старого Ташкента.',
        creator: userElena,
        participants: [userElena, userAnnaT], // 2 participants
        latitude: 41.3216,
        longitude: 69.2393,
    }
];


export const INITIAL_EVENTS: Event[] = [
  ...TASHKENT_EVENTS,
  {
    id: 1,
    title: 'Утренняя пробежка в парке',
    category: 'Спорт',
    location: 'Парк Горького, Москва',
    dateTime: new Date(Date.now() + 86400000 * 1).toISOString(),
    participantsNeeded: 5,
    skillLevel: 'Любой',
    description: 'Легкая пробежка 5 км для бодрого начала дня. Присоединяйтесь!',
    creator: userAnna,
    participants: [userAnna, userIvan],
    latitude: 55.7302,
    longitude: 37.6053,
  },
  {
    id: 2,
    title: 'Играем в "Дюна: Империум"',
    category: 'Настольные игры',
    location: 'Антикафе "Зеленая Дверь", Москва',
    dateTime: new Date(Date.now() - 86400000 * 2).toISOString(), // Set to 2 days ago for review testing
    participantsNeeded: 4,
    skillLevel: 'Средний',
    description: 'Ищем одного игрока для полной партии в Дюну. Правила знаем, новичку объясним.',
    creator: userIvan,
    participants: [userIvan, userAnna, MOCK_USERS[2]],
    latitude: 55.7602,
    longitude: 37.6348,
  },
  {
    id: 3,
    title: 'Вечерний волейбол на пляже',
    category: 'Спорт',
    location: 'Пляж у Серебряного Бора, Москва',
    dateTime: new Date(Date.now() + 86400000 * 3).toISOString(),
    participantsNeeded: 6,
    skillLevel: 'Любой',
    description: 'Собираемся поиграть в пляжный волейбол. Мяч есть, нужно только хорошее настроение.',
    creator: MOCK_USERS[2],
    participants: [MOCK_USERS[2], userAnna],
    latitude: 55.7766,
    longitude: 37.4511,
  },
    {
    id: 4,
    title: 'Поход в Третьяковскую галерею',
    category: 'Культура',
    location: 'Третьяковская галерея, Москва',
    dateTime: new Date(Date.now() + 86400000 * 4).toISOString(),
    participantsNeeded: 4,
    skillLevel: 'Любой',
    description: 'Ищу компанию для похода на выставку. Можно обсудить картины за чашкой кофе после.',
    creator: userAnna,
    participants: [userAnna],
    latitude: 55.7414,
    longitude: 37.6209,
  },
   {
    id: 5,
    title: 'Фотопрогулка по центру города',
    category: 'Хобби',
    location: 'Старт у ГУМа, Москва',
    dateTime: new Date(Date.now() + 86400000 * 7).toISOString(),
    participantsNeeded: 8,
    skillLevel: 'Новичок',
    description: 'Дружеская фотопрогулка для начинающих фотографов.',
    creator: userIvan,
    participants: [userIvan, MOCK_USERS[2]],
    latitude: 55.7547,
    longitude: 37.6214,
  },
  {
    id: 6,
    title: 'Скетчинг в Аптекарском огороде',
    category: 'Хобби',
    location: 'Аптекарский огород, Москва',
    dateTime: new Date(Date.now() + 86400000 * 5).toISOString(),
    participantsNeeded: 6,
    skillLevel: 'Любой',
    description: 'Рисуем растения и цветы в красивейшем саду Москвы.',
    creator: MOCK_USERS[2],
    participants: [MOCK_USERS[2], userAnna, userIvan],
    latitude: 55.7797,
    longitude: 37.6334,
  },
  {
    id: 7,
    title: 'Бадминтон для начинающих',
    category: 'Спорт',
    location: 'Нескучный сад, Москва',
    dateTime: new Date(Date.now() + 86400000 * 2.5).toISOString(),
    participantsNeeded: 4,
    skillLevel: 'Новичок',
    description: 'Просто играем в свое удовольствие. Ракетки и воланчик есть.',
    creator: userAnna,
    participants: [userAnna, userIvan, MOCK_USERS[2]],
    latitude: 55.7208,
    longitude: 37.5857,
  },
   {
    id: 8,
    title: 'Мафия в антикафе',
    category: 'Настольные игры',
    location: 'Антикафе "Циферблат", Москва',
    dateTime: new Date(Date.now() + 86400000 * 6).toISOString(),
    participantsNeeded: 10,
    skillLevel: 'Средний',
    description: 'Классическая мафия с ведущим. Ищем мирных жителей и пару мафиози.',
    creator: userIvan,
    participants: [userIvan, MOCK_USERS[2]],
    latitude: 55.7654,
    longitude: 37.6253,
  },
  {
    id: 9,
    title: 'Поход выходного дня',
    category: 'Походы',
    location: 'Станция "Турист", Подмосковье',
    dateTime: new Date(Date.now() + 86400000 * 10).toISOString(),
    participantsNeeded: 5,
    skillLevel: 'Средний',
    description: 'Однодневный поход на 15 км по живописным местам. С собой термос и бутерброды.',
    creator: MOCK_USERS[2],
    participants: [MOCK_USERS[2]],
    latitude: 56.2300,
    longitude: 37.8500,
  },
  {
    id: 10,
    title: 'Экскурсия по крышам Петербурга',
    category: 'Прогулки',
    location: 'Невский проспект, Санкт-Петербург',
    dateTime: new Date(Date.now() + 86400000 * 3).toISOString(),
    participantsNeeded: 6,
    skillLevel: 'Любой',
    description: 'Легальная и безопасная экскурсия с гидом по самым красивым крышам.',
    creator: userPetr,
    participants: [userPetr],
    latitude: 59.9343,
    longitude: 30.3351,
  },
  {
    id: 11,
    title: 'Посещение Эрмитажа',
    category: 'Культура',
    location: 'Эрмитаж, Санкт-Петербург',
    dateTime: new Date(Date.now() + 86400000 * 5).toISOString(),
    participantsNeeded: 3,
    skillLevel: 'Любой',
    description: 'Ищу компанию для неспешного осмотра основной экспозиции.',
    creator: userPetr,
    participants: [userPetr],
    latitude: 59.9398,
    longitude: 30.3146,
  },
];


// MOCK CHAT DATA
const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();
const oneHourAgo = new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString();
const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();

const MOCK_MESSAGES_VOLLEYBALL: Message[] = [
  { id: 101, senderId: 3, text: "Всем привет! Рада, что вы присоединились. По прогнозу погода будет отличная!", timestamp: twoHoursAgo, status: 'read' },
  { id: 102, senderId: 1, text: "Супер! Я уже в предвкушении. Нужно брать с собой воду?", timestamp: oneHourAgo, status: 'read' },
  { id: 103, senderId: 3, text: "Да, лучше возьмите. И может быть какой-нибудь перекус. На месте ничего нет.", timestamp: tenMinutesAgo, status: 'delivered' },
];

const MOCK_MESSAGES_PERSONAL: Message[] = [
  { id: 201, senderId: 2, text: "Привет, Анна! Видел, ты тоже увлекаешься настолками. Не хочешь как-нибудь сыграть в 'Серп'?", timestamp: oneHourAgo, status: 'read' },
  { id: 202, senderId: 1, text: "Привет, Иван! О, 'Серп' - отличная игра! Я с удовольствием. Когда ты свободен?", timestamp: fiveMinutesAgo, status: 'sent' },
];

const MOCK_EXPENSES_VOLLEYBALL: Expense[] = [
    { id: 1, description: 'Аренда сетки', amount: 500, paidByUserIds: [1] },
    { id: 2, description: 'Вода и снеки', amount: 750, paidByUserIds: [] }
]


export const MOCK_CHATS: Chat[] = [
    {
        id: 1,
        type: 'group',
        participantIds: [3, 1], // Maria, Anna
        messages: MOCK_MESSAGES_VOLLEYBALL,
        eventId: 3, // Corresponds to 'Вечерний волейбол на пляже'
        pinnedMessage: "ВАЖНО: Встречаемся у главного входа на пляж. Не опаздывать!",
        expenses: MOCK_EXPENSES_VOLLEYBALL
    },
    {
        id: 2,
        type: 'personal',
        participantIds: [1, 2], // Anna, Ivan
        messages: MOCK_MESSAGES_PERSONAL,
    }
];