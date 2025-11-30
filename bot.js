require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const { nextQuestion } = require('./handlers/comands')

// Получаем токен из переменных окружения
const token = process.env.BOT_TOKEN;

// Создаем экземпляр бота
const bot = new TelegramBot(token, { polling: true });

const userState = {
    stage: 0,
    points: { gryffindor: 0, hufflepuff: 0, ravenclaw: 0, slytherin: 0 },
    gryffindorAnswers: ["Стать невидимым, чтобы исследовать запретные места",
        "Великие магические подвиги и их герои",
        "Смелость и готовность броситься в бой за них",
        "Защита от Тёмных Искусств",
        "Мракоборец",
        "Мантия-невидимка",
        "Прослыть трусом в глазах тех, кто тебе дорог",
        "Гиппогриф",
        "Слава и триумфальная победа!",
        "Сердце, полное отваги!"],
    hufflepuffAnswers: ["Понимать язык животных, чтобы заботиться о них",
        "Магическая энциклопедия флоры и фауны",
        "Доброту, честность и готовность всегда поддержать",
        "Уход за магическими существами",
        "Хилер в госпитале Св. Мунго или владелец магического зоомагазина",
        "Сумка, как у Ньюта Саламандера, с бездонным пространством внутри",
        "Предать собственные моральные принципы или потерять друга",
        "Единорог",
        "Честная игра и командный дух",
        "Очень сложно... огромное сердце и безграничная верность!"],
    ravenclawAnswers: ["Призывать любой предмет к себе силой мысли",
        "Энциклопедия интеллектуальной магии: логика и заклинания",
        "Острый ум и способность найти выход из любой ситуации",
        "Трансфигурация",
        "Учёный-исследователь или прокурор в Визенгамоте",
        "Мыслешрифт (устройство для чтения мыслей)",
        "Потерять рассудок или память",
        "Феникс",
        "Стратегия и точный расчет каждого движения",
        "Пытливый и острый ум!"],
    slytherinAnswers: ["Говорить на языке змей, чтобы повелевать ими",
        "Секреты древнейших и самых влиятельных магических родов",
        "Преданность и железную верность своим принципам",
        "Зельеварение",
        "Чиновник в Министерстве Магии",
        "Омут памяти, чтобы хранить свои самые ценные секреты",
        "Оказаться в подчинении у кого-то менее достойного",
        "Змей",
        "Победа любой ценой, даже с нарушением правил",
        "Жажда власти и великие амбиции.."]
}

const keyboardStart = {
    reply_markup: {
        keyboard: [
            ['Да, я готов'],
            ['Нет, я хочу домой']
        ],
        resize_keyboard: true,     // Подгоняет размер
        one_time_keyboard: true   // Скрыть после нажатия?
    }
};

// Обработчик команды /start
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Добро пожаловать в игру «В каком факультете Хогвартса ты бы учился?»');
    bot.sendPhoto(chatId, './images/Pasted image.png');
    bot.sendMessage(chatId, 'Профессор Макгонагалл произносит твоё имя, и гул стихает. Теперь все взгляды устремлены на тебя.\n\nНо ты смотришь только на неё — старую, потрёпанную, залатанную Распределяющую шляпу, лежащую на табурете. Она выглядит древней, как сам замок.\n\nТы готов подойти к шляпе?', keyboardStart);
});

// Обработчик обычных текстовых сообщений
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;
    if (text === 'Да, я готов') {
        nextQuestion(userState, chatId, bot);
        console.log('проблема в проверке ответа')
    }
    else if (text === 'Нет, я хочу домой') {
        bot.sendMessage('Ты долго ждёшь поезд на станции, понимая что волшебство не твоё...');
    }
    else if (userState.gryffindorAnswers.some(answer => text === answer)) {
        userState.points.gryffindor++;
        console.log(userState.points);
        userState.stage++;
        nextQuestion(userState, chatId, bot);
    }
    else if (userState.hufflepuffAnswers.some(answer => text === answer)) {
        userState.points.hufflepuff++;
        console.log(userState.points);
        userState.stage++;
        nextQuestion(userState, chatId, bot);
    }
    else if (userState.ravenclawAnswers.some(answer => text === answer)) {
        userState.points.ravenclaw++;
        console.log(userState.points);
        userState.stage++;
        nextQuestion(userState, chatId, bot);
    }
    else if (userState.slytherinAnswers.some(answer => text === answer)) {
        userState.points.slytherin++;
        console.log(userState.points);
        userState.stage++;
        nextQuestion(userState, chatId, bot);
    }
    else{
        bot.sendMessage(chatId, 'Косячный ответ, брат')
    }
});

console.log('Бот запущен!');