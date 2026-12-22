import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "ru" | "uk" | "en";

const translations = {
  en: {
    language: "Language",
    adminConsole: "Admin Console",
    primaryNavigation: "Primary navigation",
    overview: "Overview",
    usersAndChats: "Users and chats",
    accounts: "Accounts",
    groupsAndChannels: "Groups and channels",
    messages: "Messages",
    bots: "Bots",
    broadcasts: "Broadcasts",
    moderation: "Moderation",
    reports: "Reports",
    verification: "Verification",
    thirdPartyMarks: "Third-party marks",
    content: "Content",
    stickers: "Stickers",
    emoji: "Emoji",
    gifs: "GIFs",
    economy: "Economy",
    premium: "Premium",
    ratings: "Ratings",
    giftCatalog: "Gift catalog",
    giveGifts: "Give gifts",
    usernames: "Usernames",
    server: "Server",
    storage: "Storage",
    operators: "Operators",
    auditLog: "Audit log",
    settings: "Settings",
    connect: "Connect",
    share: "Share",
    logOut: "Log out",
    collapseNavigation: "Collapse navigation",
    expandNavigation: "Expand navigation",
    username: "Username",
    password: "Password",
    next: "Next",
    back: "Back",
    loggingIn: "Logging in",
    logIn: "Log in",
    setupServer: "Let's set up your server",
    firstRunSetup: "First-run setup",
    welcome: "Welcome",
    identity: "Identity",
    network: "Network",
    botApi: "Bot API",
    account: "Account",
    done: "Done",
    hi: "Hi!",
    setupGreeting: "Let's get your server set up — where it keeps its data, a name, an address for clients, and an account of your own. Takes about a minute, and everything here stays editable later.",
    getStarted: "Get started",
    identityHint: "Shown to clients when they add this server, and in the sidebar here.",
    name: "Name",
    description: "Description",
    addServerIcon: "Add server icon",
    continue: "Continue",
    database: "Database",
    chooseStorage: "Choose where the server keeps its data. It is checked before anything is saved.",
    builtInPostgres: "Built-in PostgreSQL (recommended) — nothing to install, it runs with the server",
    dataFolder: "Data folder",
    ownPostgres: "My own PostgreSQL",
    connectionString: "Connection string",
    postgresMustExist: "The database must already exist. It can be empty or already belong to this server.",
    mediaStorage: "Media (photos, files, stickers)",
    localDisk: "Local disk",
    folder: "Folder",
    s3Storage: "S3-compatible storage (AWS S3, MinIO, ...)",
    endpoint: "Endpoint",
    endpointHint: "Host or host:port, without http://. For example s3.amazonaws.com or 127.0.0.1:9000.",
    bucket: "Bucket",
    region: "Region",
    accessKey: "Access key",
    secretKey: "Secret key",
    useHttps: "Use HTTPS",
    pathStyle: "Path-style URLs (needed by MinIO, not by AWS S3)",
    createBucket: "Create the bucket if it does not exist",
    saveAndStart: "Save and start the server"
  },
  ru: {
    language: "Язык",
    adminConsole: "Панель администратора",
    primaryNavigation: "Основная навигация",
    overview: "Обзор",
    usersAndChats: "Пользователи и чаты",
    accounts: "Аккаунты",
    groupsAndChannels: "Группы и каналы",
    messages: "Сообщения",
    bots: "Боты",
    broadcasts: "Рассылки",
    moderation: "Модерация",
    reports: "Жалобы",
    verification: "Верификация",
    thirdPartyMarks: "Сторонние отметки",
    content: "Контент",
    stickers: "Стикеры",
    emoji: "Эмодзи",
    gifs: "GIF",
    economy: "Экономика",
    premium: "Премиум",
    ratings: "Рейтинги",
    giftCatalog: "Каталог подарков",
    giveGifts: "Выдать подарки",
    usernames: "Имена пользователей",
    server: "Сервер",
    storage: "Хранилище",
    operators: "Операторы",
    auditLog: "Журнал аудита",
    settings: "Настройки",
    connect: "Подключить",
    share: "Поделиться",
    logOut: "Выйти",
    collapseNavigation: "Свернуть навигацию",
    expandNavigation: "Развернуть навигацию",
    username: "Имя пользователя",
    password: "Пароль",
    next: "Далее",
    back: "Назад",
    loggingIn: "Вход…",
    logIn: "Войти",
    setupServer: "Настройка сервера",
    firstRunSetup: "Первоначальная настройка",
    welcome: "Приветствие",
    identity: "Идентификация",
    network: "Сеть",
    botApi: "Bot API",
    account: "Учётная запись",
    done: "Готово",
    hi: "Здравствуйте!",
    setupGreeting: "Настроим сервер: выберем хранилище, зададим имя и адрес для клиентов и создадим вашу учётную запись. Это займёт около минуты; настройки можно будет изменить позже.",
    getStarted: "Начать",
    identityHint: "Это имя увидят клиенты при добавлении сервера и в боковой панели.",
    name: "Название",
    description: "Описание",
    addServerIcon: "Добавить значок сервера",
    continue: "Продолжить",
    database: "База данных",
    chooseStorage: "Выберите место хранения данных. Настройки будут проверены до сохранения.",
    builtInPostgres: "Встроенная PostgreSQL (рекомендуется) — отдельно устанавливать не нужно",
    dataFolder: "Каталог данных",
    ownPostgres: "Собственная PostgreSQL",
    connectionString: "Строка подключения",
    postgresMustExist: "База данных должна быть создана заранее. Она может быть пустой или уже использоваться этим сервером.",
    mediaStorage: "Медиа (фото, файлы, стикеры)",
    localDisk: "Локальный диск",
    folder: "Каталог",
    s3Storage: "S3-совместимое хранилище (AWS S3, MinIO и др.)",
    endpoint: "Адрес",
    endpointHint: "Хост или хост:порт без http://, например s3.amazonaws.com или 127.0.0.1:9000.",
    bucket: "Бакет",
    region: "Регион",
    accessKey: "Ключ доступа",
    secretKey: "Секретный ключ",
    useHttps: "Использовать HTTPS",
    pathStyle: "Path-style URL (нужен для MinIO, но не для AWS S3)",
    createBucket: "Создать бакет, если он ещё не существует",
    saveAndStart: "Сохранить и запустить сервер"
  },
  uk: {
    language: "Мова",
    adminConsole: "Панель адміністратора",
    primaryNavigation: "Основна навігація",
    overview: "Огляд",
    usersAndChats: "Користувачі й чати",
    accounts: "Облікові записи",
    groupsAndChannels: "Групи й канали",
    messages: "Повідомлення",
    bots: "Боти",
    broadcasts: "Розсилки",
    moderation: "Модерація",
    reports: "Скарги",
    verification: "Верифікація",
    thirdPartyMarks: "Сторонні позначки",
    content: "Вміст",
    stickers: "Стікери",
    emoji: "Емодзі",
    gifs: "GIF",
    economy: "Економіка",
    premium: "Преміум",
    ratings: "Рейтинги",
    giftCatalog: "Каталог подарунків",
    giveGifts: "Видати подарунки",
    usernames: "Імена користувачів",
    server: "Сервер",
    storage: "Сховище",
    operators: "Оператори",
    auditLog: "Журнал аудиту",
    settings: "Налаштування",
    connect: "Підключити",
    share: "Поділитися",
    logOut: "Вийти",
    collapseNavigation: "Згорнути навігацію",
    expandNavigation: "Розгорнути навігацію",
    username: "Ім’я користувача",
    password: "Пароль",
    next: "Далі",
    back: "Назад",
    loggingIn: "Вхід…",
    logIn: "Увійти",
    setupServer: "Налаштування сервера",
    firstRunSetup: "Початкове налаштування",
    welcome: "Вітання",
    identity: "Ідентифікація",
    network: "Мережа",
    botApi: "Bot API",
    account: "Обліковий запис",
    done: "Готово",
    hi: "Вітаємо!",
    setupGreeting: "Налаштуймо сервер: виберемо сховище, задамо назву й адресу для клієнтів та створимо ваш обліковий запис. Це триватиме близько хвилини; налаштування можна змінити пізніше.",
    getStarted: "Почати",
    identityHint: "Цю назву бачитимуть клієнти під час додавання сервера та в бічній панелі.",
    name: "Назва",
    description: "Опис",
    addServerIcon: "Додати значок сервера",
    continue: "Продовжити",
    database: "База даних",
    chooseStorage: "Виберіть місце зберігання даних. Налаштування буде перевірено перед збереженням.",
    builtInPostgres: "Вбудована PostgreSQL (рекомендовано) — окремо встановлювати не потрібно",
    dataFolder: "Каталог даних",
    ownPostgres: "Власна PostgreSQL",
    connectionString: "Рядок підключення",
    postgresMustExist: "База даних має бути створена заздалегідь. Вона може бути порожньою або вже використовуватися цим сервером.",
    mediaStorage: "Медіа (фото, файли, стікери)",
    localDisk: "Локальний диск",
    folder: "Каталог",
    s3Storage: "S3-сумісне сховище (AWS S3, MinIO тощо)",
    endpoint: "Адреса",
    endpointHint: "Хост або хост:порт без http://, наприклад s3.amazonaws.com або 127.0.0.1:9000.",
    bucket: "Бакет",
    region: "Регіон",
    accessKey: "Ключ доступу",
    secretKey: "Секретний ключ",
    useHttps: "Використовувати HTTPS",
    pathStyle: "Path-style URL (потрібен для MinIO, але не для AWS S3)",
    createBucket: "Створити бакет, якщо його ще немає",
    saveAndStart: "Зберегти й запустити сервер"
  }
} as const;

export type MessageKey = keyof typeof translations.en;
type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: MessageKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function storedLanguage(): Language {
  try {
    const saved = localStorage.getItem("maxgram.admin.language");
    if (saved === "ru" || saved === "uk" || saved === "en") return saved;
  } catch {
    // Keep the Russian default when browser storage is unavailable.
  }
  return "ru";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(storedLanguage);

  function setLanguage(next: Language) {
    setLanguageState(next);
    try {
      localStorage.setItem("maxgram.admin.language", next);
    } catch {
      // The selection remains active for this page even if it cannot persist.
    }
  }

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t: (key) => translations[language][key] }),
    [language]
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used within LanguageProvider");
  return value;
}

export function LanguagePicker() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <label className="language-picker">
      <span>{t("language")}</span>
      <select value={language} onChange={(event) => setLanguage(event.target.value as Language)}>
        <option value="ru">Русский</option>
        <option value="uk">Українська</option>
        <option value="en">English</option>
      </select>
    </label>
  );
}
