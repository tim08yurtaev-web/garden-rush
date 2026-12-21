/* =============================================================
   GARDEN RUSH — игровой движок
   -------------------------------------------------------------
   Структура файла (ищите по этим заголовкам через Ctrl+F):
   1. КОНФИГ И ДАННЫЕ УРОВНЕЙ   — сюда добавляются новые уровни
   2. ХРАНИЛИЩЕ ПРОГРЕССА       — localStorage
   3. ЗВУК                      — простые синтезированные эффекты
   4. GEM SPACE BRIDGE          — интеграция с мини-приложением
   5. УТИЛИТЫ                   — общие вспомогательные функции
   6. МЕНЕДЖЕР ЭКРАНОВ          — меню / карта / игра
   7. КАРТА УРОВНЕЙ             — рендер пути с уровнями
   8. ИГРОВОЙ ДВИЖОК (Board)    — вся логика match-3
   9. ИНИЦИАЛИЗАЦИЯ             — точка входа
   ============================================================= */


/* =============================================================
   1. КОНФИГ И ДАННЫЕ УРОВНЕЙ
   -------------------------------------------------------------
   Чтобы добавить новый уровень — достаточно добавить один
   объект в массив LEVELS. Никакой отдельной логики писать
   не нужно, движок универсален для любых целей из GOAL_TYPES.
   ============================================================= */

// Типы элементов поля. Чтобы добавить новый обычный элемент —
// достаточно дописать сюда запись с уникальным id.
const LANGUAGE_STORAGE_KEY = 'gardenRushLanguage_v1';
const TEXT = {
  ru: {
    winterArea: 'Морозный сад', flowers: 'Морозные цветы', goalFlower: 'Вырастить цветы: {amount}', loseFlower: 'Вырастить цветы',
    flowerHelp: '✿ Собери фрукт прямо в фиолетовой клетке — получишь цветок. Комбинация рядом не считается. Усилитель должен попасть в эту клетку. 🔒 Сначала убери лёд или корни, затем собери фрукт. ✓ Цветок уже собран.',
    welcomeTitle: 'Добро пожаловать в сад!',
    welcomeIntro: 'Давай соберём первый урожай вместе.',
    welcomeMatch: 'Меняй местами соседние фишки: собери 3 или больше одинаковых в ряд по горизонтали или вертикали.',
    welcomeControls: 'Перетащи фишку к соседней или нажми на обе по очереди.',
    welcomeGoal: 'Твоя первая цель — собрать {amount} яблок за {moves} ходов. Цель и оставшиеся ходы показаны над полем.',
    welcomeBonus: 'Собирай 4 и больше фишек, чтобы создавать усилители. Они помогут собрать урожай!',
    welcomeStart: 'Начнём!',
    howToPlay: 'Как играть',
    endlessTitle: 'Бесконечный сад',
    endlessRules: 'Начни с 20 ходов. За каждое задание получай +8 ходов, в запасе до 40. Каждая стадия — новое поле со своей формой, препятствиями и спецфишками. На каждой стадии — по заряду каждого предмета; за каждую вторую стадию — награда в запас, не больше двух в день.',
    endlessLocked: 'Доступно с 10-го уровня.',
    endlessStart: 'Начать забег', endlessResume: 'Продолжить забег',
    endlessStage: '∞ ЗАДАНИЕ {stage}', endlessAdvance: 'Задание выполнено! +{moves} ходов',
    endlessStageTransitionKicker: 'Задание {stage}', endlessStageTransitionTitle: 'Новое поле!',
    endlessHud: 'Выполнено: {stages} · За задание +{reward} ходов',
    endlessSaved: 'Сохранено: задание {stage} · {moves} ходов · {score} очков',
    endlessBest: 'Рекорды: {stages} заданий · {score} очков',
    endlessEnd: 'Забег завершён!', endlessCompleted: 'Заданий выполнено',
    endlessRetry: 'Новый забег', endlessSaveHint: 'Прогресс сохраняется после каждого хода. Можно выйти на карту и продолжить позже.',
    endlessRestart: 'Начать заново',
    endlessChoiceHint: 'Сохранённый забег: задание {stage} · {moves} ходов · {score} очков. Продолжить или начать заново?',
    description: 'Garden Rush — весёлая игра «три в ряд» про сад',
    sound: 'Звук', switchLanguage: 'Сменить язык на английский',
    menuSubtitle: 'Собери урожай в три ряда!', play: 'Играть', progress: 'Пройдено уровней: {completed} / {total}',
    mapHome: 'В меню', mapTitle: 'Карта сада', mapPages: 'Переключение участка карты', previousArea: 'Предыдущий участок', nextArea: 'Следующий участок', area: 'Участок {current} из {total}',
    back: 'Назад', moves: 'Ходы', score: 'Очки',
    winTitle: 'Уровень пройден!', winTotal: 'Итого', points: 'Очки', movesLeft: 'Осталось ходов', next: 'Далее',
    boosters: 'Предметы', boosterShovel: 'Лопата', boosterRake: 'Грабли', boosterHammer: 'Молот', boosterWatering: 'Лейка',
    boosterEmpty: 'Заряды закончились', boosterSelect: 'Выбери клетку для предмета «{name}»', boosterCancel: 'Предмет отменён',
    boosterWait: 'Дождись окончания хода', boosterTutorial: 'В обучении предметы недоступны',
    boosterFlowerOnly: 'Лейку можно применить только на свободной клумбе', boosterNoSpace: 'Запас предметов полон',
    boosterNoPacks: 'Пока нет звёздных наград',
    boosterInvalid: 'Сюда предмет применить нельзя',
    boosterEarned: 'Награда: +1 «{name}»',
    boosterStarPackCount: 'Звёздных наград: {count}', boosterChoiceTitle: 'Выбери предмет',
    boosterChoiceHint: 'Каждые 5 новых звёзд дают один заряд на выбор.', boosterChoiceClose: 'Закрыть',
    boosterEndlessHint: 'В бесконечном режиме заряды обновляются на каждой стадии.',
    boosterTutorialShovel: 'Лопата открыта! Шаг 1: нажми на неё внизу. Шаг 2: нажми на подсвеченную фишку — она уберётся без хода.',
    boosterTutorialRake: 'Грабли открыты! Шаг 1: нажми на них внизу. Шаг 2: нажми на подсвеченную фишку — очистятся её строка и столбец.',
    boosterTutorialHammer: 'Молот открыт! Шаг 1: нажми на него внизу. Шаг 2: нажми на подсвеченную фишку — разобьётся область 3×3 вместе с корнями и льдом.',
    boosterTutorialWatering: 'Лейка открыта! Шаг 1: нажми на неё внизу. Шаг 2: нажми на подсвеченную клумбу — цветок распустится без хода.',
    boosterTutorialPickCell: 'Шаг 2: нажми на подсвеченную клетку.',
    boosterTutorialWrong: 'Сначала используй подсвеченный предмет.',
    boosterUnlocked: '«{name}» теперь в твоём наборе!',
    boosterNoUnlocked: 'Предметы откроются по мере прохождения уровней.',
    boosterUpdateTitle: 'В саду появились предметы!',
    boosterUpdateText: 'Предметы теперь открываются по мере прохождения. Твой прогресс учтён: эти помощники уже доступны, заряды начислены.',
    boosterUpdateClose: 'Отлично',
    starPackEarned: 'Звёздная награда: +{count} на выбор!', starPackAvailable: 'Звёздные награды: {count}. Выбери предмет в панели.',
    endlessAdvanceWithBooster: 'Задание выполнено! +{moves} ходов. Награда: +1 «{name}»',
    endlessUnlockToast: 'Бесконечный сад откроется на 10-м уровне.',
    leaderboardTitle: 'Лучшие игроки',
    leaderboardOpen: 'Лучшие игроки',
    menuRecords: 'Рекорды',
    leaderboardRefresh: 'Обновить',
    leaderboardNote: 'Лучший результат каждого игрока в бесконечном режиме.',
    leaderboardLoading: 'Загружаем таблицу…',
    leaderboardEmpty: 'Пока никто не играл. Стань первым!',
    leaderboardError: 'Не удалось связаться с таблицей. Проверь интернет и попробуй ещё раз.',
    leaderboardPlayer: 'Игрок', leaderboardTasks: 'Задания', leaderboardPoints: 'Очки',
    leaderboardPersonal: 'Твоё место: {rank} · {score} очков · {stages} заданий',
    leaderboardNotRanked: 'Ты пока не в таблице — отправь результат забега.',
    leaderboardSubmitTitle: 'Отправить в таблицу рекордов',
    leaderboardNickPlaceholder: 'Имя (2–16 букв)',
    leaderboardSend: 'Отправить', leaderboardSendAgain: 'Ещё раз', leaderboardSending: 'Отправляем…',
    leaderboardSent: 'Результат в таблице! Твоё место: {rank}',
    leaderboardSentBest: 'В таблице остался твой лучший результат: {score} очков, {stages} заданий (место {rank})',
    leaderboardNickError: 'Ник не подошёл: 2–16 букв, цифр, пробелов или _ - . Без ругательств.',
    leaderboardNickInvalid: 'Введи имя: 2–16 букв, цифр, пробелов или _ - .',
    leaderboardRateError: 'Слишком часто. Подожди минуту и попробуй снова.',
    leaderboardErrorShort: 'Не получилось отправить результат. Попробуй ещё раз.',
    loseTitle: 'Попробуй ещё!', map: 'На карту', retry: 'Повторить',
    close: 'Закрыть', goals: 'Цели', playLevel: 'Играть',
    lockedLevel: 'Уровень {id}, закрыт', level: 'Уровень',
    lockedToast: 'Сначала пройди предыдущий уровень 🌿',
    allStars: 'Получены все 3 звезды!',
    nextStar2: '2 звезды — {score} итоговых очков',
    nextStar3: '3 звезды — {score} итоговых очков',
    starRules: '★ Победа · ★★ {second} · ★★★ {third}',
    starBadgeWin: 'Победа',
    moveBonusRule: '+{points} очков за каждый оставшийся ход',
    finaleTitle: 'Урожай собран!', finaleSkip: 'Нажми, чтобы перейти к результату',
    finaleSpecials: 'Срабатывают оставшиеся усилители', finaleMoves: 'Бонус за ходы: +{score}',
    baseScore: 'За игру', specialBonus: 'Финальные усилители', moveBonus: 'Ходы: {moves} × {points}',
    loseRemaining: 'До победы осталось:', loseCollect: 'Осталось {item}',
    loseRoots: 'Освободить от корней', loseIce: 'Растопить лёд', loseScore: 'Набрать очки',
    firstStar: '1 звезда — за прохождение уровня.',
    goalCollect: 'Собрать {amount} {items}', goalScore: 'Набрать {amount} очков',
    goalCageOne: 'Освободить {amount} фрукт от корней', goalCageMany: 'Освободить {amount} фруктов от корней',
    goalIceOne: 'Растопить лёд на {amount} фрукте', goalIceMany: 'Растопить лёд на {amount} фруктах',
    roots: 'Корни', ice: 'Лёд',
    introRocket: 'Используй ракеты, чтобы набрать очки быстрее!',
    tutorialFlowers: 'Сдвинь яблоко по стрелке: комбинация пройдёт через фиолетовую клумбу и соберёт цветок.',
    tutorialFlowerRoots: 'Ходи по стрелке: два удара уберут корни, потом собери фрукт на клумбе.',
    tutorialFlowerIce: 'Ходи по стрелке: сначала треснет лёд, цветок на клумбе соберётся следующим ходом.',
    tutorialRocket: 'Обменяй подсвеченные фишки и создай цветочную ракету.',
    tutorialPumpkin: 'Сделай подсвеченный ход и собери уголок — получится тыква.',
    tutorialRainbow: 'Сделай подсвеченный ход и собери 5 фишек для радужного цветка.',
    tutorialCombo: 'Объедини ракету и тыкву одним ходом. Спецфишку можно сдвинуть на соседнюю клетку — она сработает.',
    tutorialRainbowCombo: 'Соедини радугу и ракету: ракета ударит по всем фишкам своего цвета.',
    tutorialRoots: 'Комбинация рядом ослабит корни. Нужно два удара, чтобы освободить фрукт.',
    tutorialIce: 'Собери комбинацию с замороженным фруктом: лёд треснет, а фрукт останется на поле.',
    noMoves: 'Нет ходов — перемешиваем поле…', combo: 'КОМБО ×', comboSpecial: 'КОМБО!', newRecord: 'Новый рекорд!',
    bestRecord: 'Рекорд: {score} очков · запас {moves} ходов',
    waitMove: 'Дождитесь завершения хода', allLevels: 'Это все уровни на данный момент. Спасибо за игру! 🌻',
    gemAppleOne: 'яблоко', gemAppleMany: 'яблок', gemCornOne: 'кукурузина', gemCornMany: 'кукурузин',
    gemCucumberOne: 'огурец', gemCucumberMany: 'огурцов', gemBerryOne: 'ягода', gemBerryMany: 'ягод',
    gemEggplantOne: 'баклажан', gemEggplantMany: 'баклажанов',
    specialRocket: 'цветочная ракета', specialPumpkin: 'тыква', specialRainbow: 'радужный цветок',
    obstacleRoots: ', оплетён корнями: ещё {hits} удара', obstacleIce: ', заморожен',
  },
  en: {
    winterArea: 'Frost Garden', flowers: 'Frost flowers', goalFlower: 'Grow {amount} flowers', loseFlower: 'Grow flowers',
    flowerHelp: '✿ Match the fruit IN a purple flowerbed to collect its flower. Matches nearby do not count. Power-ups must hit the bed. 🔒 Clear ice or roots first, then match the fruit. ✓ Already collected.',
    welcomeTitle: 'Welcome to the garden!',
    welcomeIntro: 'Let’s gather your first harvest together.',
    welcomeMatch: 'Swap neighboring tiles to match 3 or more of the same kind in a horizontal or vertical row.',
    welcomeControls: 'Drag a tile toward its neighbor, or tap the two tiles one after another.',
    welcomeGoal: 'Your first goal: collect {amount} apples in {moves} moves. Your goal and remaining moves are shown above the board.',
    welcomeBonus: 'Match 4 or more tiles to create power-ups. They will help you gather your harvest!',
    welcomeStart: 'Let’s go!',
    howToPlay: 'How to play',
    endlessTitle: 'Endless Garden',
    endlessRules: 'Start with 20 moves. Every task awards +8 moves, keep up to 40 in reserve. Each stage brings a new board with its own shape, obstacles and power-ups. Each task gives one charge of every power-up; every second task adds one charge to your stock, up to two per day.',
    endlessLocked: 'Unlocked from level 10.',
    endlessStart: 'Start run', endlessResume: 'Continue run',
    endlessStage: '∞ TASK {stage}', endlessAdvance: 'Task complete! +{moves} moves',
    endlessStageTransitionKicker: 'Task {stage}', endlessStageTransitionTitle: 'A new board!',
    endlessHud: 'Completed: {stages} · +{reward} moves per task',
    endlessSaved: 'Saved: task {stage} · {moves} moves · {score} points',
    endlessBest: 'Records: {stages} tasks · {score} points',
    endlessEnd: 'Run complete!', endlessCompleted: 'Tasks completed',
    endlessRetry: 'New run', endlessSaveHint: 'Progress saves after every move. Return to the map and continue later.',
    endlessRestart: 'Start over',
    endlessChoiceHint: 'Saved run: task {stage} · {moves} moves · {score} points. Continue or start over?',
    description: 'Garden Rush — a cheerful garden match-3 game',
    sound: 'Sound', switchLanguage: 'Switch language to Russian',
    menuSubtitle: 'Match fruits and grow your harvest!', play: 'Play', progress: 'Levels completed: {completed} / {total}',
    mapHome: 'Main menu', mapTitle: 'Garden Map', mapPages: 'Map area navigation', previousArea: 'Previous area', nextArea: 'Next area', area: 'Area {current} of {total}',
    back: 'Back', moves: 'Moves', score: 'Score',
    winTitle: 'Level complete!', winTotal: 'Total', points: 'Points', movesLeft: 'Moves left', next: 'Continue',
    boosters: 'Power-ups', boosterShovel: 'Shovel', boosterRake: 'Rake', boosterHammer: 'Hammer', boosterWatering: 'Watering can',
    boosterEmpty: 'No charges left', boosterSelect: 'Pick a tile for {name}', boosterCancel: 'Power-up cancelled',
    boosterWait: 'Wait for the move to finish', boosterTutorial: 'Power-ups are unavailable during the tutorial',
    boosterFlowerOnly: 'The watering can only be used on an empty flowerbed', boosterNoSpace: 'Power-up storage is full',
    boosterNoPacks: 'No star rewards yet',
    boosterInvalid: 'This power-up cannot be used here',
    boosterEarned: 'Reward: +1 {name}',
    boosterStarPackCount: 'Star rewards: {count}', boosterChoiceTitle: 'Choose a power-up',
    boosterChoiceHint: 'Every 5 new stars gives one charge of your choice.', boosterChoiceClose: 'Close',
    boosterEndlessHint: 'In Endless Garden, charges refresh every task.',
    boosterTutorialShovel: 'Shovel unlocked! Step 1: tap it below. Step 2: tap the highlighted tile — it clears without using a move.',
    boosterTutorialRake: 'Rake unlocked! Step 1: tap it below. Step 2: tap the highlighted tile — its row and column will be cleared.',
    boosterTutorialHammer: 'Hammer unlocked! Step 1: tap it below. Step 2: tap the highlighted tile — a 3×3 area breaks, including roots and ice.',
    boosterTutorialWatering: 'Watering can unlocked! Step 1: tap it below. Step 2: tap the highlighted flowerbed — the flower blooms without using a move.',
    boosterTutorialPickCell: 'Step 2: tap the highlighted cell.',
    boosterTutorialWrong: 'Use the highlighted power-up first.',
    boosterUnlocked: '{name} is now in your kit!',
    boosterNoUnlocked: 'Power-ups unlock as you progress through levels.',
    boosterUpdateTitle: 'New power-ups in the garden!',
    boosterUpdateText: 'Power-ups now unlock as you progress. Your progress is saved: these tools are already available and their charges are in your kit.',
    boosterUpdateClose: 'Great',
    starPackEarned: 'Star reward: +{count} to choose!', starPackAvailable: 'Star rewards: {count}. Choose a power-up in the panel.',
    endlessAdvanceWithBooster: 'Task complete! +{moves} moves. Reward: +1 {name}',
    endlessUnlockToast: 'Endless Garden unlocks at level 10.',
    leaderboardTitle: 'Top players',
    leaderboardOpen: 'Top players',
    menuRecords: 'Records',
    leaderboardRefresh: 'Refresh',
    leaderboardNote: 'Best result of each player in Endless Garden.',
    leaderboardLoading: 'Loading the leaderboard…',
    leaderboardEmpty: 'No players yet. Be the first!',
    leaderboardError: 'Could not reach the leaderboard. Check your connection and try again.',
    leaderboardPlayer: 'Player', leaderboardTasks: 'Tasks', leaderboardPoints: 'Points',
    leaderboardPersonal: 'Your place: {rank} · {score} points · {stages} tasks',
    leaderboardNotRanked: 'You are not on the board yet — submit a run result.',
    leaderboardSubmitTitle: 'Submit to the leaderboard',
    leaderboardNickPlaceholder: 'Name (2–16 letters)',
    leaderboardSend: 'Submit', leaderboardSendAgain: 'Again', leaderboardSending: 'Sending…',
    leaderboardSent: 'Submitted! Your place: {rank}',
    leaderboardSentBest: 'Your best stays on the board: {score} points, {stages} tasks (place {rank})',
    leaderboardNickError: 'Nickname not accepted: 2–16 letters, digits, spaces or _ - . No rude words.',
    leaderboardNickInvalid: 'Enter a name: 2–16 letters, digits, spaces or _ - .',
    leaderboardRateError: 'Too many attempts. Wait a minute and try again.',
    leaderboardErrorShort: 'Could not submit the result. Please try again.',
    loseTitle: 'Try again!', map: 'Map', retry: 'Retry',
    close: 'Close', goals: 'Goals', playLevel: 'Play',
    lockedLevel: 'Level {id}, locked', level: 'Level',
    lockedToast: 'Complete the previous level first 🌿',
    allStars: 'You earned all 3 stars!',
    nextStar2: '2 stars: {score} total points',
    nextStar3: '3 stars: {score} total points',
    starRules: '★ Victory · ★★ {second} · ★★★ {third}',
    starBadgeWin: 'Victory',
    moveBonusRule: '+{points} points for each remaining move',
    finaleTitle: 'Harvest complete!', finaleSkip: 'Tap to see your result',
    finaleSpecials: 'Activating remaining power-ups', finaleMoves: 'Move bonus: +{score}',
    baseScore: 'During play', specialBonus: 'Final power-ups', moveBonus: 'Moves: {moves} × {points}',
    loseRemaining: 'Still needed to win:', loseCollect: 'Remaining {item}',
    loseRoots: 'Free from roots', loseIce: 'Melt ice', loseScore: 'Earn points',
    firstStar: 'Earn 1 star by completing the level.',
    goalCollect: 'Collect {amount} {items}', goalScore: 'Score {amount} points',
    goalCageOne: 'Free {amount} fruit from the roots', goalCageMany: 'Free {amount} fruits from the roots',
    goalIceOne: 'Melt the ice on {amount} fruit', goalIceMany: 'Melt the ice on {amount} fruits',
    roots: 'Roots', ice: 'Ice',
    introRocket: 'Use rockets to score more points!',
    tutorialFlowers: 'Move the apple along the arrow: the match will cross the purple flowerbed and collect a flower.',
    tutorialFlowerRoots: 'Follow the arrow: two hits clear the roots, then match the fruit on the bed.',
    tutorialFlowerIce: 'Follow the arrow: ice breaks first, the flower blooms on a later hit.',
    tutorialRocket: 'Swap the highlighted tiles to create a flower rocket.',
    tutorialPumpkin: 'Make the highlighted move to form a corner of tiles and create a pumpkin.',
    tutorialRainbow: 'Make the highlighted move to match 5 tiles and create a rainbow flower.',
    tutorialCombo: 'Combine the rocket and pumpkin in one move. Swipe any power-up onto a neighbour to fire it.',
    tutorialRainbowCombo: 'Combine the rainbow flower and the rocket: the rocket clears every tile of its color.',
    tutorialRoots: 'Match next to the roots to weaken them. It takes two hits to free the fruit.',
    tutorialIce: 'Match next to the frozen fruit: the ice will crack, but the fruit will stay on the board.',
    noMoves: 'No moves available — shuffling…', combo: 'COMBO ×', comboSpecial: 'COMBO!', newRecord: 'New record!',
    bestRecord: 'Best: {score} points · {moves} moves left',
    waitMove: 'Wait for the move to finish', allLevels: 'That’s all the levels for now. Thanks for playing! 🌻',
    gemAppleOne: 'apple', gemAppleMany: 'apples', gemCornOne: 'ear of corn', gemCornMany: 'ears of corn',
    gemCucumberOne: 'cucumber', gemCucumberMany: 'cucumbers', gemBerryOne: 'berry', gemBerryMany: 'berries',
    gemEggplantOne: 'eggplant', gemEggplantMany: 'eggplants',
    specialRocket: 'flower rocket', specialPumpkin: 'pumpkin', specialRainbow: 'rainbow flower',
    obstacleRoots: ', wrapped in roots: {hits} hits left', obstacleIce: ', frozen',
  },
};

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'ru' || saved === 'en') return saved;
  } catch (e) {}
  return /^en(?:-|$)/i.test((navigator.language || '').toLowerCase()) ? 'en' : 'ru';
}

let currentLanguage = getInitialLanguage();

function t(key, values = {}) {
  const template = TEXT[currentLanguage][key] || TEXT.ru[key] || key;
  return template.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
}

function formatNumber(value) {
  return Number(value).toLocaleString(currentLanguage === 'en' ? 'en-US' : 'ru-RU');
}

function levelTitle(id) { return `${t('level')} ${id}`; }

function gemName(gem, amount = 2) {
  const key = `gem${gem[0].toUpperCase()}${gem.slice(1)}${amount === 1 ? 'One' : 'Many'}`;
  return t(key);
}

function specialName(special) {
  const keys = { 'rocket-row': 'specialRocket', 'rocket-col': 'specialRocket', pumpkin: 'specialPumpkin', rainbow: 'specialRainbow' };
  return t(keys[special] || 'specialRocket');
}

const GEM_IDS = ['apple', 'corn', 'cucumber', 'berry', 'eggplant'];
// Значение важно только как признак известного типа; имена берутся из TEXT.
const GEM_TYPES = Object.fromEntries(GEM_IDS.map((id) => [id, { id }]));

// Цвета искр при уничтожении — совпадают с цветами элементов в style.css
const SPARKLE_COLORS = {
  apple: '#f4483d',
  corn: '#ffc93c',
  cucumber: '#5fbf52',
  berry: '#4a90e2',
  eggplant: '#a24fc4',
};

const FLOWER_ROCKET_IMAGE = 'assets/gems/flower-rocket.png?v=20261020c';
const SPECIAL_IMAGES = {
  'rocket-row': FLOWER_ROCKET_IMAGE,
  'rocket-col': FLOWER_ROCKET_IMAGE,
  pumpkin: 'assets/gems/pumpkin.png?v=20261020c',
  rainbow: 'assets/gems/rainbow-flower.png?v=20261020c',
};

const BOARD_SIZE = 8;
// Базовые очки за один собранный элемент в рамках хода игрока.
// Множитель каскада (см. resolveCascade/cascadeLevel) даёт прогрессию
// 50 -> 100 -> 150 -> 200 ... за каждую следующую автоматическую
// комбинацию, образовавшуюся от падения элементов за один ход.
const POINTS_PER_GEM = 50;
const POINTS_PER_UNUSED_MOVE = 125;
// Верхний предел множителя каскада за один ход игрока. Без ограничения
// очень длинная цепочка каскадов от одного свайпа (особенно после ракеты)
// могла бы дать тысячи очков за один ход — с потолком прогрессия всё ещё
// ощущается (50→100→150→200→250), но не даёт проходить уровень "очки"
// за 2-3 хода.
const MAX_CASCADE_MULTIPLIER = 5;

// Активные предметы. Заряды копятся в progress.boosters, а в бесконечном
// режиме на каждую стадию выдаётся временный набор (не тратит запас).
const BOOSTER_IDS = ['shovel', 'rake', 'hammer', 'watering'];
const BOOSTER_CAP = 3;
const BOOSTER_META = {
  shovel: { nameKey: 'boosterShovel' },
  rake: { nameKey: 'boosterRake' },
  hammer: { nameKey: 'boosterHammer' },
  watering: { nameKey: 'boosterWatering' },
};
// Каждый предмет открывается на своём уровне. Уровни выбраны без
// существующих уроков, чтобы новые подсказки не перекрывались.
const BOOSTER_UNLOCK_LEVELS = { shovel: 5, rake: 9, hammer: 13, watering: 32 };
const BOOSTER_TUTORIAL_KEYS = {
  shovel: 'boosterTutorialShovel',
  rake: 'boosterTutorialRake',
  hammer: 'boosterTutorialHammer',
  watering: 'boosterTutorialWatering',
};
const STAR_PACK_SIZE = 5;
const ENDLESS_UNLOCK_LEVEL = 10;
const ENDLESS_DAILY_REWARD_LIMIT = 2;
const ENDLESS_START_MOVES = 20;
const ENDLESS_MOVE_REWARD = 8;
const ENDLESS_MOVE_CAP = 40;
const ENDLESS_MAX_GOALS = 4;
const ENDLESS_BASE_AREA = 52;
// Лидерборд бесконечного режима (Cloudflare Worker + D1).
const LEADERBOARD_URL = 'https://garden-rush.tim08yurtaev.workers.dev';
const LEADERBOARD_NICK_MIN = 2;
const LEADERBOARD_NICK_MAX = 16;
const LEADERBOARD_DEVICE_RE = /^[A-Za-z0-9_-]{8,64}$/;
const LEADERBOARD_NICK_RE = /^[\p{L}\p{N} _.\-]+$/u;

// Описание целей уровня. type: 'collect' (собрать N элементов
// определённого вида) или 'score' (набрать N очков).
// При добавлении новых типов целей — расширьте:
//  - функцию goalProgressText() и isGoalComplete() в разделе HUD,
//  - обработчик регистрации прогресса в Board.registerClearedGems().
// Форма поля уровня: 8 строк по 8 символов, '1' — игровая клетка,
// '0' — клетка вне поля (её нет ни физически, ни в геймплее).
// Внутренние вырезы тоже поддерживаются (см. уровень 4 и 5) — гравитация
// и генерация корректно обрабатывают "отдельные острова" в столбце.
const SHAPES = {
  // Скруглённые углы — просторное поле для обучающего уровня.
  rounded: [
    '00111100',
    '01111110',
    '11111111',
    '11111111',
    '11111111',
    '11111111',
    '01111110',
    '00111100',
  ],
  // Ромб — уже, вводит первую специальную механику на более компактном поле.
  diamond: [
    '00011000',
    '00111100',
    '01111110',
    '11111111',
    '11111111',
    '01111110',
    '00111100',
    '00011000',
  ],
  // Песочные часы — широкие верх/низ, узкая перемычка посередине.
  hourglass: [
    '11111111',
    '11111111',
    '01111110',
    '00111100',
    '00111100',
    '01111110',
    '11111111',
    '11111111',
  ],
  // Кольцо — с вырезом 2×2 прямо в центре поля.
  ring: [
    '00111100',
    '01111110',
    '11111111',
    '11100111',
    '11100111',
    '11111111',
    '01111110',
    '00111100',
  ],
  // Цветок — несколько симметричных вырезов, самое "дырявое" поле.
  flower: [
    '00111100',
    '01100110',
    '11111111',
    '10111101',
    '10111101',
    '11111111',
    '01100110',
    '00111100',
  ],
  // Пирамида — сужается к низу, узкий "хвост" из 2 колонок внизу.
  pyramid: [
    '11111111',
    '11111111',
    '01111110',
    '01111110',
    '00111100',
    '00111100',
    '00011000',
    '00011000',
  ],
  // Крест — плоские "плечи" сверху и снизу, широкая перекладина в центре.
  cross: [
    '00111100',
    '00111100',
    '11111111',
    '11111111',
    '11111111',
    '11111111',
    '00111100',
    '00111100',
  ],
  // Большое кольцо — вырез 4×4 в центре, самая крупная внутренняя дыра.
  bigring: [
    '01111110',
    '11111111',
    '11000011',
    '11000011',
    '11000011',
    '11000011',
    '11111111',
    '01111110',
  ],
  // Стрела/флаг — узкий заострённый верх, широкое "древко" вниз.
  arrow: [
    '00011000',
    '00111100',
    '01111110',
    '01111110',
    '01111110',
    '01111110',
    '01111110',
    '01111110',
  ],
  // Открытое поле — самое просторное, с россыпью мелких вырезов для финала.
  openfield: [
    '11111111',
    '10111101',
    '11111111',
    '11100111',
    '11100111',
    '11111111',
    '10111101',
    '11111111',
  ],
};

const LEVELS = [
  {
    id: 1,
    title: 'Уровень 1',
    moves: 20,
    goals: [{ type: 'collect', gem: 'apple', amount: 14 }],
    intro: null,
    starThresholds: [900, 1500, 2200],
    shape: SHAPES.rounded,
  },
  {
    id: 2,
    title: 'Уровень 2',
    moves: 22,
    goals: [{ type: 'collect', gem: 'corn', amount: 14 }],
    intro: null,
    starThresholds: [900, 1500, 2200],
    shape: SHAPES.diamond,
  },
  {
    id: 3,
    title: 'Уровень 3',
    moves: 26,
    goals: [{ type: 'score', amount: 6000 }],
    introKey: 'introRocket',
    starThresholds: [3000, 4500, 6000],
    shape: SHAPES.hourglass,
  },
  {
    id: 4,
    title: 'Уровень 4',
    moves: 25,
    goals: [
      { type: 'collect', gem: 'apple', amount: 16 },
      { type: 'collect', gem: 'berry', amount: 16 },
    ],
    intro: null,
    starThresholds: [1000, 1700, 2500],
    shape: SHAPES.ring,
  },
  {
    id: 5,
    title: 'Уровень 5',
    moves: 26,
    goals: [{ type: 'score', amount: 6000 }],
    intro: null,
    starThresholds: [3000, 4500, 6000],
    shape: SHAPES.flower,
  },
  {
    id: 6,
    title: 'Уровень 6',
    moves: 22,
    goals: [{ type: 'collect', gem: 'cucumber', amount: 14 }],
    intro: null,
    starThresholds: [900, 1500, 2200],
    shape: SHAPES.pyramid,
  },
  {
    id: 7,
    title: 'Уровень 7',
    moves: 27,
    goals: [
      { type: 'collect', gem: 'cucumber', amount: 18 },
      { type: 'collect', gem: 'eggplant', amount: 18 },
    ],
    intro: null,
    starThresholds: [1100, 1900, 2700],
    shape: SHAPES.cross,
  },
  {
    id: 8,
    title: 'Уровень 8',
    moves: 30,
    goals: [{ type: 'score', amount: 5000 }],
    intro: null,
    starThresholds: [2500, 3750, 5000],
    shape: SHAPES.bigring,
  },
  {
    id: 9,
    title: 'Уровень 9',
    moves: 28,
    goals: [
      { type: 'collect', gem: 'apple', amount: 13 },
      { type: 'collect', gem: 'corn', amount: 13 },
      { type: 'collect', gem: 'berry', amount: 13 },
    ],
    intro: null,
    starThresholds: [1600, 2600, 3600],
    shape: SHAPES.arrow,
  },
  {
    id: 10,
    title: 'Уровень 10',
    moves: 30,
    goals: [
      { type: 'collect', gem: 'eggplant', amount: 16 },
      { type: 'score', amount: 6500 },
    ],
    intro: null,
    starThresholds: [3250, 5000, 6500],
    shape: SHAPES.openfield,
  },
  {
    id: 11,
    title: 'Уровень 11',
    moves: 30,
    goals: [{ type: 'cage', amount: 3 }],
    obstacles: { cages: [[2, 3], [5, 1], [5, 6]] },
    intro: null,
    starThresholds: [2500, 4200, 6000],
    shape: SHAPES.rounded,
  },
  {
    id: 12,
    title: 'Уровень 12',
    moves: 28,
    goals: [{ type: 'score', amount: 8000 }],
    intro: null,
    starThresholds: [3800, 5900, 8000],
    shape: SHAPES.hourglass,
  },
  {
    id: 13,
    title: 'Уровень 13',
    moves: 26,
    goals: [{ type: 'cage', amount: 4 }],
    obstacles: { cages: [[1, 3, 3], [4, 2], [6, 4], [3, 4]] },
    intro: null,
    starThresholds: [2500, 4000, 6000],
    shape: SHAPES.diamond,
  },
  {
    id: 14,
    title: 'Уровень 14',
    moves: 31,
    goals: [
      { type: 'collect', gem: 'apple', amount: 24 },
      { type: 'score', amount: 5000 },
    ],
    intro: null,
    starThresholds: [3200, 5000, 7000],
    shape: SHAPES.ring,
  },
  {
    id: 15,
    title: 'Уровень 15',
    moves: 30,
    goals: [{ type: 'ice', amount: 3 }],
    obstacles: { ice: [[3, 3], [2, 7], [5, 0]] },
    intro: null,
    starThresholds: [3500, 5500, 7500],
    shape: SHAPES.flower,
  },
  {
    id: 16,
    title: 'Уровень 16',
    moves: 31,
    goals: [
      { type: 'collect', gem: 'cucumber', amount: 21 },
      { type: 'score', amount: 7800 },
    ],
    intro: null,
    starThresholds: [3900, 5850, 7800],
    shape: SHAPES.pyramid,
  },
  {
    id: 17,
    title: 'Уровень 17',
    moves: 29,
    goals: [
      { type: 'cage', amount: 3 },
      { type: 'ice', amount: 2 },
    ],
    obstacles: { cages: [[2, 2, 3], [2, 5], [5, 5]], ice: [[4, 3], [1, 3]] },
    intro: null,
    starThresholds: [4600, 6900, 9200],
    shape: SHAPES.cross,
  },
  {
    id: 18,
    title: 'Уровень 18',
    moves: 32,
    goals: [
      { type: 'collect', gem: 'apple', amount: 16 },
      { type: 'collect', gem: 'corn', amount: 16 },
      { type: 'collect', gem: 'eggplant', amount: 16 },
    ],
    intro: null,
    starThresholds: [4000, 6000, 8000],
    shape: SHAPES.bigring,
  },
  {
    id: 19,
    title: 'Уровень 19',
    moves: 32,
    goals: [
      { type: 'cage', amount: 4 },
      { type: 'ice', amount: 3 },
    ],
    obstacles: { cages: [[1, 2, 3], [4, 5], [6, 4, 3], [3, 2]], ice: [[2, 5], [5, 3], [6, 1]] },
    intro: null,
    starThresholds: [4000, 6000, 8000],
    shape: SHAPES.arrow,
  },
  {
    id: 20,
    title: 'Уровень 20',
    moves: 35,
    goals: [
      { type: 'collect', gem: 'eggplant', amount: 21 },
      { type: 'score', amount: 8700 },
    ],
    intro: null,
    starThresholds: [4350, 6500, 8700],
    shape: SHAPES.openfield,
  },
  {
    id: 21,
    title: 'Уровень 21',
    moves: 30,
    goals: [{ type: 'cage', amount: 5 }],
    obstacles: { cages: [[1, 2, 3], [2, 5], [4, 1, 3], [5, 5], [6, 3]] },
    intro: null,
    starThresholds: [3000, 4700, 6500],
    shape: SHAPES.rounded,
  },
  {
    id: 22,
    title: 'Уровень 22',
    moves: 31,
    goals: [{ type: 'score', amount: 9500 }],
    intro: null,
    starThresholds: [4800, 7200, 9500],
    shape: SHAPES.hourglass,
  },
  {
    id: 23,
    title: 'Уровень 23',
    moves: 29,
    goals: [{ type: 'ice', amount: 5 }],
    obstacles: { ice: [[1, 2], [2, 5], [3, 1], [5, 6], [6, 3]] },
    intro: null,
    starThresholds: [3200, 5000, 6800],
    shape: SHAPES.diamond,
  },
  {
    id: 24,
    title: 'Уровень 24',
    moves: 32,
    goals: [
      { type: 'collect', gem: 'apple', amount: 22 },
      { type: 'collect', gem: 'corn', amount: 22 },
    ],
    intro: null,
    starThresholds: [4000, 6100, 8200],
    shape: SHAPES.ring,
  },
  {
    id: 25,
    title: 'Уровень 25',
    moves: 32,
    goals: [
      { type: 'cage', amount: 5 },
      { type: 'ice', amount: 3 },
    ],
    obstacles: {
      cages: [[1, 2, 3], [2, 5], [4, 2], [5, 6, 3], [6, 2]],
      ice: [[2, 2], [3, 5], [5, 2]],
    },
    intro: null,
    starThresholds: [4000, 6200, 8400],
    shape: SHAPES.flower,
  },
  {
    id: 26,
    title: 'Уровень 26',
    moves: 33,
    goals: [{ type: 'score', amount: 10500 }],
    intro: null,
    starThresholds: [5300, 7900, 10500],
    shape: SHAPES.pyramid,
  },
  {
    id: 27,
    title: 'Уровень 27',
    moves: 31,
    goals: [{ type: 'cage', amount: 6 }],
    obstacles: { cages: [[1, 2, 3], [2, 5, 3], [3, 1], [4, 6], [5, 3, 3], [6, 5]] },
    intro: null,
    starThresholds: [3800, 5900, 8000],
    shape: SHAPES.cross,
  },
  {
    id: 28,
    title: 'Уровень 28',
    moves: 34,
    goals: [
      { type: 'collect', gem: 'berry', amount: 24 },
      { type: 'collect', gem: 'eggplant', amount: 24 },
      { type: 'score', amount: 10000 },
    ],
    intro: null,
    starThresholds: [5000, 7500, 10000],
    shape: SHAPES.bigring,
  },
  {
    id: 29,
    title: 'Уровень 29',
    moves: 34,
    goals: [
      { type: 'cage', amount: 6 },
      { type: 'ice', amount: 5 },
    ],
    obstacles: {
      cages: [[1, 2, 3], [2, 5], [3, 1, 3], [4, 6], [5, 3, 3], [6, 5]],
      ice: [[1, 5], [2, 2], [3, 6], [5, 1], [6, 3]],
    },
    intro: null,
    starThresholds: [5000, 7600, 10200],
    shape: SHAPES.arrow,
  },
  {
    id: 30,
    title: 'Уровень 30',
    moves: 35,
    goals: [
      { type: 'collect', gem: 'cucumber', amount: 24 },
      { type: 'collect', gem: 'eggplant', amount: 24 },
      { type: 'score', amount: 12000 },
    ],
    intro: null,
    starThresholds: [6000, 9000, 12000],
    shape: SHAPES.openfield,
  },
];

// Frost Garden: coordinate-bound flowerbeds never move with fruit.
LEVELS.push(
  { id: 31, title: 'Уровень 31', theme: 'winter', moves: 22,
    shape: SHAPES.rounded, flowerbeds: [[3,2],[3,3],[3,4]],
    goals: [{"type":"flower","amount":3}], obstacles: {},
    starThresholds: [2000, 4000, 6000] },
  { id: 32, title: 'Уровень 32', theme: 'winter', moves: 25,
    shape: SHAPES.diamond, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3]],
    goals: [{"type":"flower","amount":5}], obstacles: {},
    starThresholds: [2000, 4350, 6450] },
  { id: 33, title: 'Уровень 33', theme: 'winter', moves: 28,
    shape: SHAPES.rounded, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4]],
    goals: [{"type":"flower","amount":6},{"type":"collect","gem":"berry","amount":18}], obstacles: {},
    starThresholds: [2000, 4700, 6900] },
  { id: 34, title: 'Уровень 34', theme: 'winter', moves: 30,
    shape: SHAPES.cross, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5]],
    goals: [{"type":"flower","amount":8},{"type":"collect","gem":"apple","amount":20}], obstacles: {},
    starThresholds: [2000, 5050, 7350] },
  { id: 35, title: 'Уровень 35', theme: 'winter', moves: 30,
    shape: SHAPES.rounded, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4]],
    goals: [{"type":"flower","amount":6},{"type":"cage","amount":3}], obstacles: {"cages":[[3,2],[2,5],[5,2]]},
    starThresholds: [2000, 5400, 7800] },
  { id: 36, title: 'Уровень 36', theme: 'winter', moves: 32,
    shape: SHAPES.cross, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5]],
    goals: [{"type":"flower","amount":8},{"type":"cage","amount":4}], obstacles: {"cages":[[3,3],[4,4],[2,2],[5,5]]},
    starThresholds: [2000, 5750, 8250] },
  { id: 37, title: 'Уровень 37', theme: 'winter', moves: 32,
    shape: SHAPES.rounded, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5]],
    goals: [{"type":"flower","amount":8},{"type":"ice","amount":4}], obstacles: {"ice":[[3,2],[3,4],[4,3],[2,5]]},
    starThresholds: [2000, 6100, 8700] },
  { id: 38, title: 'Уровень 38', theme: 'winter', moves: 34,
    shape: SHAPES.hourglass, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5]],
    goals: [{"type":"flower","amount":8},{"type":"ice","amount":5}], obstacles: {"ice":[[3,2],[4,4],[2,2],[5,5],[1,3]]},
    starThresholds: [2000, 6450, 9150] },
  { id: 39, title: 'Уровень 39', theme: 'winter', moves: 36,
    shape: SHAPES.cross, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5]],
    goals: [{"type":"flower","amount":10},{"type":"ice","amount":4},{"type":"collect","gem":"corn","amount":24}], obstacles: {"ice":[[3,2],[4,4],[2,5],[5,2]]},
    starThresholds: [2000, 6800, 9600] },
  { id: 40, title: 'Уровень 40', theme: 'winter', moves: 38,
    shape: SHAPES.rounded, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4]],
    goals: [{"type":"flower","amount":12},{"type":"cage","amount":3},{"type":"ice","amount":4}], obstacles: {"cages":[[3,3],[2,5],[6,4]],"ice":[[3,2],[4,4],[5,2],[1,3]]},
    starThresholds: [2000, 7150, 10050] },
  // Frost Garden, вторая половина: уровни 41–60.
  { id: 41, title: 'Уровень 41', theme: 'winter', moves: 36,
    shape: SHAPES.rounded, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5]],
    goals: [{"type":"flower","amount":10},{"type":"collect","gem":"apple","amount":24}], obstacles: {},
    starThresholds: [2000, 7500, 10500] },
  { id: 42, title: 'Уровень 42', theme: 'winter', moves: 36,
    shape: SHAPES.cross, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5]],
    goals: [{"type":"flower","amount":10},{"type":"ice","amount":4}], obstacles: {"ice":[[3,3],[4,4],[2,2],[5,5]]},
    starThresholds: [2000, 7850, 10950] },
  { id: 43, title: 'Уровень 43', theme: 'winter', moves: 38,
    shape: SHAPES.hourglass, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4]],
    goals: [{"type":"flower","amount":12},{"type":"collect","gem":"berry","amount":26}], obstacles: {},
    starThresholds: [2000, 8200, 11400] },
  { id: 44, title: 'Уровень 44', theme: 'winter', moves: 38,
    shape: SHAPES.arrow, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4]],
    goals: [{"type":"flower","amount":12},{"type":"cage","amount":4}], obstacles: {"cages":[[3,3],[4,4],[2,2],[5,5]]},
    starThresholds: [2000, 8550, 11850] },
  { id: 45, title: 'Уровень 45', theme: 'winter', moves: 38,
    shape: SHAPES.diamond, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4]],
    goals: [{"type":"flower","amount":12},{"type":"score","amount":12000}], obstacles: {},
    starThresholds: [2000, 8900, 12300] },
  { id: 46, title: 'Уровень 46', theme: 'winter', moves: 38,
    shape: SHAPES.pyramid, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4]],
    goals: [{"type":"flower","amount":12},{"type":"ice","amount":5}], obstacles: {"ice":[[3,2],[3,4],[4,3],[2,5],[5,2]]},
    starThresholds: [2000, 9250, 12750] },
  { id: 47, title: 'Уровень 47', theme: 'winter', moves: 38,
    shape: SHAPES.flower, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,3],[2,4],[2,5],[5,2],[5,5]],
    goals: [{"type":"flower","amount":12},{"type":"collect","gem":"cucumber","amount":28}], obstacles: {},
    starThresholds: [2000, 9600, 13200] },
  { id: 48, title: 'Уровень 48', theme: 'winter', moves: 38,
    shape: SHAPES.ring, flowerbeds: [[1,3],[1,4],[2,2],[2,3],[2,4],[5,2],[5,3],[5,4],[6,3],[6,4]],
    goals: [{"type":"flower","amount":10},{"type":"ice","amount":5}], obstacles: {"ice":[[1,3],[2,2],[2,3],[5,3],[5,4]]},
    starThresholds: [2000, 9950, 13650] },
  { id: 49, title: 'Уровень 49', theme: 'winter', moves: 39,
    shape: SHAPES.bigring, flowerbeds: [[0,2],[0,3],[0,4],[0,5],[1,2],[1,5],[6,2],[6,5],[7,3],[7,4]],
    goals: [{"type":"flower","amount":10},{"type":"collect","gem":"eggplant","amount":26},{"type":"score","amount":11000}], obstacles: {},
    starThresholds: [2000, 10300, 14100] },
  { id: 50, title: 'Уровень 50', theme: 'winter', moves: 40,
    shape: SHAPES.openfield, flowerbeds: [[3,1],[3,2],[4,1],[4,2],[3,5],[3,6],[4,5],[4,6],[2,3],[2,4]],
    goals: [{"type":"flower","amount":10},{"type":"cage","amount":5}], obstacles: {"cages":[[2,3,3],[2,4],[3,1],[4,6],[3,5]]},
    starThresholds: [2000, 10650, 14550] },
  { id: 51, title: 'Уровень 51', theme: 'winter', moves: 40,
    shape: SHAPES.rounded, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4]],
    goals: [{"type":"flower","amount":12},{"type":"ice","amount":6}], obstacles: {"ice":[[3,2],[3,4],[4,3],[2,5],[5,2],[1,3]]},
    starThresholds: [2000, 11000, 15000] },
  { id: 52, title: 'Уровень 52', theme: 'winter', moves: 40,
    shape: SHAPES.cross, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4]],
    goals: [{"type":"flower","amount":12},{"type":"collect","gem":"corn","amount":28},{"type":"score","amount":12500}], obstacles: {},
    starThresholds: [2000, 11350, 15450] },
  { id: 53, title: 'Уровень 53', theme: 'winter', moves: 40,
    shape: SHAPES.diamond, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4],[2,1],[2,6]],
    goals: [{"type":"flower","amount":14},{"type":"cage","amount":5}], obstacles: {"cages":[[1,3,3],[6,4],[2,1],[2,6],[4,3]]},
    starThresholds: [2000, 11700, 15900] },
  { id: 54, title: 'Уровень 54', theme: 'winter', moves: 40,
    shape: SHAPES.hourglass, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4],[0,3],[0,4]],
    goals: [{"type":"flower","amount":14},{"type":"ice","amount":6}], obstacles: {"ice":[[3,2],[3,4],[4,2],[4,4],[0,3],[0,4]]},
    starThresholds: [2000, 12050, 16350] },
  { id: 55, title: 'Уровень 55', theme: 'winter', moves: 40,
    shape: SHAPES.arrow, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4],[1,2],[1,5]],
    goals: [{"type":"flower","amount":14},{"type":"collect","gem":"berry","amount":28}], obstacles: {},
    starThresholds: [2000, 12400, 16800] },
  { id: 56, title: 'Уровень 56', theme: 'winter', moves: 41,
    shape: SHAPES.flower, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,3],[2,4],[2,5],[5,2],[5,5],[5,3],[5,4]],
    goals: [{"type":"flower","amount":14},{"type":"cage","amount":5}], obstacles: {"cages":[[3,2],[3,4],[4,3],[2,2],[5,5]]},
    starThresholds: [2000, 12750, 17250] },
  { id: 57, title: 'Уровень 57', theme: 'winter', moves: 42,
    shape: SHAPES.pyramid, flowerbeds: [[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[2,2],[2,5],[5,2],[5,5],[1,3],[6,4]],
    goals: [{"type":"flower","amount":12},{"type":"ice","amount":6},{"type":"collect","gem":"apple","amount":28}], obstacles: {"ice":[[3,2],[3,4],[4,2],[4,4],[2,5],[5,2]]},
    starThresholds: [2000, 13100, 17700] },
  { id: 58, title: 'Уровень 58', theme: 'winter', moves: 42,
    shape: SHAPES.ring, flowerbeds: [[1,3],[1,4],[2,2],[2,3],[2,4],[5,2],[5,3],[5,4],[6,3],[6,4],[1,2],[1,5]],
    goals: [{"type":"flower","amount":12},{"type":"collect","gem":"eggplant","amount":28},{"type":"score","amount":13500}], obstacles: {},
    starThresholds: [2000, 13450, 18150] },
  { id: 59, title: 'Уровень 59', theme: 'winter', moves: 42,
    shape: SHAPES.openfield, flowerbeds: [[3,1],[3,2],[4,1],[4,2],[3,5],[3,6],[4,5],[4,6],[2,3],[2,4],[5,3],[5,4]],
    goals: [{"type":"flower","amount":12},{"type":"ice","amount":6}], obstacles: {"ice":[[3,1],[3,2],[3,5],[4,6],[5,3],[5,4]]},
    starThresholds: [2000, 13800, 18600] },
  { id: 60, title: 'Уровень 60', theme: 'winter', moves: 44,
    shape: SHAPES.openfield, flowerbeds: [[3,1],[3,2],[4,1],[4,2],[3,5],[3,6],[4,5],[4,6],[2,3],[2,4],[5,3],[5,4],[1,3],[6,4]],
    goals: [{"type":"flower","amount":14},{"type":"cage","amount":5},{"type":"ice","amount":5}], obstacles: {"cages":[[3,2,3],[4,5],[5,3],[1,3],[6,4]],"ice":[[3,1],[3,5],[4,6],[2,3],[2,4]]},
    starThresholds: [2000, 14150, 19050] }
);

// Старые пороги нужны только для восстановления звёзд из сохранений,
// созданных до появления bestStars. Перебалансировка не отнимает награды.
const LEGACY_STAR_THRESHOLDS = new Map(LEVELS.map((level) => [level.id, [...level.starThresholds]]));

// Третья звезда теперь учитывает финальные бонусы: запас относительно
// прежнего порога + полный бюджет бонуса за ходы, с округлением до 500.
// База 100 фиксирует уже настроенные пороги независимо от текущего бонуса.
LEVELS.forEach((level) => {
  level.starThresholds[2] = Math.ceil(
    (level.starThresholds[2] * 1.5 + level.moves * 100) / 500
  ) * 500;
  // Небольшое облегчение финального участка после расчёта порогов звёзд.
  if (level.id >= 25 && level.id <= 30) level.moves += 2;
});

// Позиции узлов карты (% от ширины/высоты фонового изображения map-bg.jpg) —
// подобраны вручную под конкретную нарисованную тропинку на этой картинке.
// Для каждого участка карты задаются отдельные координаты ниже.

const MAP_NODE_POSITIONS = [
  { left: 54, top: 92 },
  { left: 48, top: 82 },
  { left: 43, top: 74 },
  { left: 73, top: 65 },
  { left: 61, top: 55 },
  { left: 50, top: 48 },
  { left: 70, top: 40 },
  { left: 48, top: 32 },
  { left: 63, top: 25 },
  { left: 37, top: 18 },
];
const MAP_PAGE_NODE_POSITIONS = [
  { left: 53, top: 91 },
  { left: 56, top: 82 },
  { left: 81, top: 73 },
  { left: 65, top: 63 },
  { left: 42, top: 55 },
  { left: 39, top: 48 },
  { left: 63, top: 40 },
  { left: 51, top: 32 },
  { left: 66, top: 25 },
  { left: 83, top: 17 },
];
const MAP_PAGE_3_NODE_POSITIONS = [
  { left: 43, top: 91 },
  { left: 51, top: 82 },
  { left: 50, top: 73 },
  { left: 31, top: 65 },
  { left: 64, top: 51 },
  { left: 50, top: 46 },
  { left: 25, top: 39 },
  { left: 32, top: 31 },
  { left: 24, top: 22 },
  { left: 36, top: 14 },
];
const WINTER_MAP_POSITIONS = [[51,93],[56,84],[36,76],[51,68],[74,51],[82,43],[70,35],[30,29],[48,23],[27,17]].map(([left,top]) => ({left,top}));
// Раскладки узлов для новых зимних фонов: точки сняты по нарисованным тропинкам map-winter-2/3
// и разнесены по длине тропы с запасом, чтобы кружки уровней не наезжали друг на друга.
const WINTER_MAP_POSITIONS_PAGE_4 = [[60.5,94.8],[55.2,85.1],[51,75],[57.2,65],[51.7,54.8],[38.8,47.1],[27.2,38.6],[31.6,28.4],[49.2,24.6],[57.8,15.2]].map(([left,top]) => ({left,top}));
const WINTER_MAP_POSITIONS_PAGE_5 = [[53.4,93.4],[59.2,82.8],[46.5,74.3],[53.9,64],[67,55.7],[81.2,45.4],[73.3,35.1],[54.4,31.8],[33.1,27.3],[49,18.6]].map(([left,top]) => ({left,top}));
const WINTER_MAP_POSITIONS_BY_OFFSET = [WINTER_MAP_POSITIONS, WINTER_MAP_POSITIONS_PAGE_4, WINTER_MAP_POSITIONS_PAGE_5];
// Вход в бесконечный сад — в центре светящейся пещеры на последней странице.
const ENDLESS_NODE_POSITION = { left: 29.5, top: 11 };
let currentMapPage = 0;
let mapPageDirection = 0;

const MAP_PAGE_BACKGROUNDS = [
  'assets/backgrounds/map-bg.jpg',
  'assets/backgrounds/map-bg-2.jpg',
  'assets/backgrounds/map-bg-3.jpg',
  'assets/backgrounds/map-winter.jpg',
  'assets/backgrounds/map-winter-2.jpg',
  'assets/backgrounds/map-winter-3.jpg',
];

function validateGameConfig() {
  const errors = [];
  const ids = new Set();
  LEVELS.forEach((level, index) => {
    if (!Number.isInteger(level.id) || level.id !== index + 1 || ids.has(level.id)) errors.push(`Некорректный/повторный id уровня ${level.id}`);
    ids.add(level.id);
    if (!Number.isInteger(level.moves) || level.moves <= 0) errors.push(`Некорректное число ходов: уровень ${level.id}`);
    if (!Array.isArray(level.shape) || level.shape.length !== BOARD_SIZE || level.shape.some((row) => typeof row !== 'string' || row.length !== BOARD_SIZE || /[^01]/.test(row))) errors.push(`Некорректная форма поля: уровень ${level.id}`);
    if (!Array.isArray(level.starThresholds) || level.starThresholds.length !== 3 || level.starThresholds.some((value, i, arr) => !Number.isFinite(value) || value <= 0 || (i > 0 && value <= arr[i - 1]))) errors.push(`Некорректные пороги звёзд: уровень ${level.id}`);
    if (!Array.isArray(level.goals) || level.goals.length === 0) errors.push(`Нет целей: уровень ${level.id}`);
    const beds = level.flowerbeds || [];
    if (new Set(beds.map(([r,c]) => r + '_' + c)).size !== beds.length ||
        beds.some(([r,c]) => !Number.isInteger(r) || !Number.isInteger(c) || level.shape[r]?.[c] !== '1')) errors.push(`Некорректные клумбы: уровень ${level.id}`);
    if (level.goals.some(g => g.type === 'flower' && g.amount !== beds.length)) errors.push(`Цель цветов не совпадает с клумбами: уровень ${level.id}`);
    (level.goals || []).forEach((goal) => {
      if (goal.type === 'collect' && !GEM_TYPES[goal.gem]) errors.push(`Неизвестный элемент в цели уровня ${level.id}: ${goal.gem}`);
      else if (!['collect', 'score', 'cage', 'ice', 'flower'].includes(goal.type)) errors.push(`Неизвестный тип цели уровня ${level.id}: ${goal.type}`);
      if (!Number.isFinite(goal.amount) || goal.amount <= 0) errors.push(`Некорректное значение цели уровня ${level.id}`);
    });
  });
  if (errors.length) console.error('Ошибки конфигурации Garden Rush:', errors);
  return errors.length === 0;
}
// Первая звезда — за победу; остальные — только за итоговый счёт,
// включая финальные усилители и бонус за неиспользованные ходы.
function starsForResult(level, score) {
  if (score >= level.starThresholds[2]) return 3;
  if (score >= level.starThresholds[1]) return 2;
  return 1;
}

function legacyStarsForScore(level, score) {
  const thresholds = LEGACY_STAR_THRESHOLDS.get(level.id) || level.starThresholds;
  return thresholds.reduce((stars, threshold) => stars + (score >= threshold ? 1 : 0), 0);
}

function nextStarDescription(level, stars) {
  if (stars >= 3) return t('allStars');
  if (stars === 2) return t('nextStar3', { score: formatNumber(level.starThresholds[2]) });
  return t('nextStar2', { score: formatNumber(level.starThresholds[1]) });
}

function starRulesDescription(level) {
  return t('starRules', { second: formatNumber(level.starThresholds[1]), third: formatNumber(level.starThresholds[2]) });
}


/* =============================================================
   2. ХРАНИЛИЩЕ ПРОГРЕССА (localStorage + bridge.storage в Gem Space)
   ============================================================= */

const STORAGE_KEY = 'gardenRushSave_v1';
const HOST_STORAGE_KEY = 'gardenRushSave_v1';

function emptyBoosterCounts() {
  return Object.fromEntries(BOOSTER_IDS.map((id) => [id, 0]));
}

function fullEndlessBoosterCharges() {
  return Object.fromEntries(BOOSTER_IDS.map((id) => [id, isBoosterUnlocked(id) ? 1 : 0]));
}

function normalizeEndlessBoosterCharges(raw) {
  const charges = fullEndlessBoosterCharges();
  if (!raw) return charges;
  BOOSTER_IDS.forEach((id) => {
    const value = Number(raw[id]);
    if (Number.isFinite(value) && isBoosterUnlocked(id)) {
      charges[id] = Math.max(0, Math.min(1, Math.floor(value)));
    }
  });
  return charges;
}

function normalizeBoosterCounts(raw) {
  const counts = emptyBoosterCounts();
  BOOSTER_IDS.forEach((id) => {
    const value = Number(raw?.[id]);
    counts[id] = Number.isFinite(value)
      ? Math.max(0, Math.min(BOOSTER_CAP, Math.floor(value)))
      : 0;
  });
  return counts;
}

function totalEarnedStars(source) {
  return LEVELS.reduce((sum, level) => sum + (Number(source?.bestStars?.[level.id]) || 0), 0);
}

function defaultProgress() {
  return { unlockedLevel: 1, bestScore: {}, bestStars: {}, bestMoves: {}, soundOn: true,
    boosters: emptyBoosterCounts(), boosterUnlockGranted: {}, boosterUpdateSeen: true,
    starPacks: 0, starRewardCounted: 0,
    endlessBoosterDay: '', endlessBoosterCount: 0,
    endlessRun: null, endlessBestScore: 0, endlessBestStages: 0, endlessIntroSeen: false, lastMapPage: 0, welcomeSeen: false,
    leaderboardId: '', leaderboardNickname: '' };
}

// Ник для таблицы рекордов: 2–16 букв/цифр/пробелов/_.- без управляющих символов.
function normalizeLeaderboardNickname(value) {
  if (typeof value !== 'string') return '';
  const clean = value.normalize('NFKC')
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const chars = [...clean];
  if (chars.length < LEADERBOARD_NICK_MIN || chars.length > LEADERBOARD_NICK_MAX) return '';
  if (!LEADERBOARD_NICK_RE.test(clean)) return '';
  return clean;
}

// Копия сохранения в хранилище Gem Space: WebView может очистить localStorage,
// а bridge.storage переживает очистку и доступен в мини-аппе.
const HostStorage = {
  bridge() {
    const storage = window.GemSpaceBridge?.bridge?.storage;
    return storage && typeof storage.get === 'function' && typeof storage.set === 'function'
      ? storage : null;
  },
  available() { return Boolean(this.bridge()); },

  async read() {
    const bridge = this.bridge();
    if (!bridge) return null;
    try {
      const response = await bridge.get({ key: HOST_STORAGE_KEY });
      const value = response?.value;
      return typeof value === 'string' && value ? JSON.parse(value) : null;
    } catch (e) {
      return null;
    }
  },

  lastValue: null,
  write(raw) {
    const bridge = this.bridge();
    if (!bridge || raw === this.lastValue) return;
    this.lastValue = raw;
    try {
      const request = bridge.set({ key: HOST_STORAGE_KEY, value: raw });
      if (request && typeof request.catch === 'function') request.catch(() => {});
    } catch (e) {}
  },
};

function normalizeProgress(parsed) {
  const loaded = Object.assign(defaultProgress(), parsed);
  // Existing runs/records prove the player has already entered this mode.
  loaded.endlessIntroSeen = parsed.endlessIntroSeen === true || Boolean(parsed.endlessRun) ||
    Number(parsed.endlessBestScore) > 0 || Number(parsed.endlessBestStages) > 0;
  // У старых сохранений нет страницы: открываем участок текущего уровня.
  const latestLevel = Math.max(1, Math.min(LEVELS.length, Number(loaded.unlockedLevel) || 1));
  loaded.lastMapPage = normalizeMapPage(Number.isInteger(parsed.lastMapPage)
    ? parsed.lastMapPage : Math.floor((latestLevel - 1) / MAP_NODE_POSITIONS.length));
  // Сохраняем видимые звёзды для старых сохранений, где рейтинг считался по очкам.
  LEVELS.forEach((level) => {
    if (level.id >= loaded.unlockedLevel || Object.prototype.hasOwnProperty.call(loaded.bestStars, level.id)) return;
    const oldScore = Number(loaded.bestScore[level.id]) || 0;
    loaded.bestStars[level.id] = Math.max(1, legacyStarsForScore(level, oldScore));
  });
  loaded.boosters = normalizeBoosterCounts(loaded.boosters);
  // Игрокам со старым сохранением показываем одно уведомление об обновлении,
  // если предметы у них уже открылись. Совсем новым игрокам оно не нужно.
  if (!loaded.boosterUnlockGranted || typeof loaded.boosterUnlockGranted !== 'object') {
    loaded.boosterUnlockGranted = {};
  }
  syncBoosterUnlocks(loaded);
  loaded.boosterUpdateSeen = parsed.boosterUpdateSeen === true ||
    unlockedBoosterIds(loaded).length === 0;
  // Старые звёзды тоже превращаются в звёздные награды, чтобы прогресс
  // не обесценился после добавления предметов.
  const stars = totalEarnedStars(loaded);
  const counted = Number.isInteger(loaded.starRewardCounted)
    ? Math.max(0, Math.min(stars, loaded.starRewardCounted)) : 0;
  const packs = Math.floor((stars - counted) / STAR_PACK_SIZE);
  loaded.starRewardCounted = counted + packs * STAR_PACK_SIZE;
  loaded.starPacks = Math.max(0, Math.floor(Number(loaded.starPacks) || 0)) + packs;
  loaded.endlessBoosterCount = Math.max(0, Math.min(ENDLESS_DAILY_REWARD_LIMIT,
    Math.floor(Number(loaded.endlessBoosterCount) || 0)));
  loaded.endlessBoosterDay = typeof loaded.endlessBoosterDay === 'string' ? loaded.endlessBoosterDay : '';
  loaded.leaderboardId = LEADERBOARD_DEVICE_RE.test(parsed.leaderboardId || '') ? parsed.leaderboardId : '';
  loaded.leaderboardNickname = normalizeLeaderboardNickname(parsed.leaderboardNickname);
  return loaded;
}

let progressHasLocalSave = false;

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    progressHasLocalSave = true;
    return normalizeProgress(parsed);
  } catch (e) {
    console.warn('Не удалось прочитать сохранение, использую значения по умолчанию', e);
    return defaultProgress();
  }
}

function saveProgress(progress) {
  let raw = null;
  try {
    raw = JSON.stringify(progress);
    localStorage.setItem(STORAGE_KEY, raw);
  } catch (e) {
    console.warn('Не удалось сохранить прогресс', e);
  }
  // До первого чтения из bridge.storage не пишем: иначе можно затереть
  // сохранение хоста значениями по умолчанию.
  if (raw && hostRestoreDone) HostStorage.write(raw);
}

// Если localStorage пуст (первый запуск в Gem Space или WebView его очистил),
// поднимаем прогресс из хранилища хоста.
let hostRestoreStarted = false;
let hostRestoreDone = false;

async function restoreHostProgress() {
  if (hostRestoreStarted || !HostStorage.available()) return;
  hostRestoreStarted = true;
  const gameRunning = Board.level && $('screen-game').classList.contains('active');
  if (progressHasLocalSave || gameRunning) {
    hostRestoreDone = true;
    if (!gameRunning) HostStorage.write(JSON.stringify(progress));
    return;
  }
  const remote = await HostStorage.read();
  hostRestoreDone = true;
  if (!remote) return;
  let restored;
  try {
    restored = normalizeProgress(remote);
  } catch (e) {
    return;
  }
  progress = restored;
  applyGemProfileNickname(gemProfileNickname);
  saveProgress(progress);
  Sound.on = progress.soundOn;
  updateSoundButtons();
  updateMenuProgress();
  rememberMapPage(progress.lastMapPage);
  if ($('screen-map').classList.contains('active')) renderLevelMap();
}

let progress = loadProgress();
currentMapPage = progress.lastMapPage;

function boosterName(id) {
  const meta = BOOSTER_META[id];
  return meta ? t(meta.nameKey) : '';
}

function boosterUnlockLevel(id) {
  return Number(BOOSTER_UNLOCK_LEVELS[id]) || 0;
}

function isBoosterUnlocked(id, state = progress) {
  return Boolean(state) && (Number(state.unlockedLevel) || 1) >= boosterUnlockLevel(id);
}

function unlockedBoosterIds(state = progress) {
  return BOOSTER_IDS.filter((id) => isBoosterUnlocked(id, state));
}

// Первый заряд выдаётся один раз при открытии предмета. Флаг нужен,
// чтобы повторная загрузка не превращалась в бесплатный запас.
function syncBoosterUnlocks(state) {
  if (!state || typeof state !== 'object') return false;
  if (!state.boosterUnlockGranted || typeof state.boosterUnlockGranted !== 'object') {
    state.boosterUnlockGranted = {};
  }
  if (!state.boosters || typeof state.boosters !== 'object') state.boosters = emptyBoosterCounts();
  let changed = false;
  BOOSTER_IDS.forEach((id) => {
    if (!isBoosterUnlocked(id, state) || state.boosterUnlockGranted[id]) return;
    state.boosterUnlockGranted[id] = true;
    state.boosters[id] = Math.min(BOOSTER_CAP, (Number(state.boosters[id]) || 0) + 1);
    changed = true;
  });
  return changed;
}

function localDayKey(date = new Date()) {
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' +
    String(date.getDate()).padStart(2, '0');
}

// Каждые 5 новых звёзд превращаются в одну награду на выбор предмета.
function syncStarPacks() {
  const stars = totalEarnedStars(progress);
  const counted = Number.isInteger(progress.starRewardCounted) ? progress.starRewardCounted : 0;
  if (stars <= counted) return 0;
  const packs = Math.floor((stars - counted) / STAR_PACK_SIZE);
  if (packs <= 0) return 0;
  progress.starRewardCounted = counted + packs * STAR_PACK_SIZE;
  progress.starPacks = (Number(progress.starPacks) || 0) + packs;
  return packs;
}

function grantBoosterCharge(id) {
  if (!BOOSTER_IDS.includes(id) || !isBoosterUnlocked(id)) return false;
  const current = Number(progress.boosters?.[id]) || 0;
  if (current >= BOOSTER_CAP) return false;
  progress.boosters[id] = current + 1;
  return true;
}

function randomBoosterWithSpace() {
  const available = unlockedBoosterIds()
    .filter((id) => (Number(progress.boosters?.[id]) || 0) < BOOSTER_CAP);
  return available.length ? available[randomInt(available.length)] : null;
}


/* =============================================================
   3. ЗВУК
   -------------------------------------------------------------
   Локальные WAV-файлы проигрываются через HTMLAudioElement.
   ============================================================= */

const SOUND_FILES = {
  tap: [
    'assets/sounds/tap.wav',
    'assets/sounds/tap-soft.wav',
    'assets/sounds/tap-wood.wav',
    'assets/sounds/tap-glass.wav',
  ],
  menuStart: 'assets/sounds/menu-start.wav',
  swap: 'assets/sounds/swap.wav',
  invalid: 'assets/sounds/invalid.wav',
  match: 'assets/sounds/match.wav',
  destroy: 'assets/sounds/destroy.wav',
  rocketCreate: 'assets/sounds/rocket-create.wav',
  rocketUse: 'assets/sounds/rocket-use.wav',
  win: 'assets/sounds/win.wav',
  lose: 'assets/sounds/lose.wav',
};

const SOUND_VOLUMES = {
  tap: 0.28, swap: 0.42, invalid: 0.42, match: 0.62, destroy: 0.34,
  menuStart: 0.58, rocketCreate: 0.62, rocketUse: 0.58, win: 0.65, lose: 0.52,
};

const Sound = {
  on: true,
  pools: {},
  nextIndex: {},

  init() {
    Object.entries(SOUND_FILES).forEach(([name, src]) => {
      const sources = Array.isArray(src) ? src : [src];
      const poolSize = Array.isArray(src) ? sources.length : (name === 'destroy' ? 4 : 2);
      this.pools[name] = Array.from({ length: poolSize }, (_, index) => {
        const audio = new Audio(sources[index % sources.length]);
        audio.preload = 'auto';
        audio.volume = SOUND_VOLUMES[name];
        return audio;
      });
      this.nextIndex[name] = 0;
    });
  },

  play(name) {
    if (!this.on) return;
    const pool = this.pools[name];
    if (!pool || pool.length === 0) return;
    const index = this.nextIndex[name] % pool.length;
    const audio = pool[index];
    this.nextIndex[name] = (index + 1) % pool.length;
    audio.pause();
    try { audio.currentTime = 0; } catch (e) {}
    const playback = audio.play();
    if (playback && typeof playback.catch === 'function') playback.catch(() => {});
  },

  setOn(value) {
    this.on = value;
    if (!value) Object.values(this.pools).forEach((pool) => pool.forEach((audio) => audio.pause()));
    progress.soundOn = value;
    saveProgress(progress);
    updateSoundButtons();
  },

  toggle() {
    const enabling = !this.on;
    this.setOn(enabling);
    if (enabling) this.play('tap');
  },
};
Sound.on = progress.soundOn;


/* =============================================================
   4. GEM SPACE BRIDGE
   ============================================================= */

let appShellReady = false;
let bridgeReadyStarted = false;
let bridgeReadyAttempts = 0;
const BRIDGE_READY_MAX_ATTEMPTS = 5;
// Ник из профиля Gem Space: подставляется, пока игрок не выбрал свой.
let gemProfileNickname = '';

function applyGemProfileNickname(nickname) {
  gemProfileNickname = normalizeLeaderboardNickname(nickname);
  if (!gemProfileNickname || progress.leaderboardNickname) return false;
  progress.leaderboardNickname = gemProfileNickname;
  saveProgress(progress);
  const input = $('leaderboard-nickname');
  if (input && !String(input.value || '').trim()) input.value = gemProfileNickname;
  // Если забег уже завершён и результат ждёт отправки, отправляем его с новым именем.
  if (Leaderboard.run && Leaderboard.status.state === 'idle' && Leaderboard.run.score > 0) {
    Leaderboard.submit();
  }
  return true;
}

async function loadGemProfileNickname() {
  const profile = window.GemSpaceBridge?.bridge?.profile;
  if (typeof profile?.get !== 'function') return '';
  try {
    const response = await profile.get();
    const user = response?.user;
    // Берём отображаемое имя, а если оно не подходит под формат ника — username.
    for (const candidate of [user?.displayName, user?.username]) {
      const nickname = normalizeLeaderboardNickname(candidate);
      if (nickname) {
        applyGemProfileNickname(nickname);
        return nickname;
      }
    }
  } catch (e) {
    console.warn('Gem Space Bridge: не удалось получить профиль', e);
  }
  return '';
}

async function initGemSpaceBridge() {
  const app = window.GemSpaceBridge?.bridge?.app;
  if (!appShellReady || bridgeReadyStarted || typeof app?.ready !== 'function') return;
  bridgeReadyStarted = true;
  // SDK грузится асинхронно: если он пришёл позже init(), прогресс
  // из хранилища хоста поднимется именно здесь.
  restoreHostProgress();
  try {
      await app.ready();
      console.log('Gem Space Bridge: приложение готово');
      loadGemProfileNickname();
  } catch (e) {
    // Gem Space считает мини-апп незагруженным, если app.ready() не прошёл,
    // поэтому несколько раз пробуем снова, пока хост не будет готов.
    bridgeReadyStarted = false;
    bridgeReadyAttempts += 1;
    if (bridgeReadyAttempts < BRIDGE_READY_MAX_ATTEMPTS) {
      setTimeout(initGemSpaceBridge, 400 * bridgeReadyAttempts);
      return;
    }
    console.warn('Gem Space Bridge: не удалось вызвать app.ready()', e);
  }
}


/* =============================================================
   5. УТИЛИТЫ
   ============================================================= */

function $(id) { return document.getElementById(id); }
function randomInt(max) { return Math.floor(Math.random() * max); }
function randomGem() { return GEM_IDS[randomInt(GEM_IDS.length)]; }
function delay(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }
// Кадр нужен, чтобы браузер успел применить стили, но в свёрнутой вкладке
// requestAnimationFrame не срабатывает — подстраховываемся таймером.
function nextFrame() {
  return Promise.race([
    new Promise((resolve) => requestAnimationFrame(() => resolve())),
    delay(300),
  ]);
}
// Keep movement and clearing in sync with the CSS durations below.
const MOVE_MS = 260;
const CLEAR_MS = 300;
const FALL_MS = 420;
const SPECIAL_IMPACT_MS = 360;
const MATCH_READ_MS = 180;
const SETTLE_MS = 100;
const SPECIAL_BIRTH_MS = 340;

function updateLanguageButtons() {
  const label = currentLanguage === 'ru' ? 'EN' : 'RU';
  ['btn-language-menu', 'btn-language-map', 'btn-language-game'].forEach((id) => {
    const button = $(id);
    if (!button) return;
    button.textContent = label;
    button.setAttribute('aria-label', t('switchLanguage'));
    button.title = t('switchLanguage');
  });
}

function tutorialPromptKey(levelId) {
  return ({ 2: 'tutorialRocket', 4: 'tutorialPumpkin', 6: 'tutorialCombo', 8: 'tutorialRainbow', 10: 'tutorialRainbowCombo', 11: 'tutorialRoots', 15: 'tutorialIce', 31: 'tutorialFlowers', 35: 'tutorialFlowerRoots', 37: 'tutorialFlowerIce' })[levelId];
}

function cellAriaLabel(cell) {
  const obstacleName = cell.cageHits > 0
    ? t('obstacleRoots', { hits: cell.cageHits })
    : (cell.iceHits > 0 ? t('obstacleIce') : '');
  const fruitName = gemName(cell.type, 1);
  return cell.special ? `${fruitName}, ${specialName(cell.special)}${obstacleName}` : `${fruitName}${obstacleName}`;
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.title = 'Garden Rush';
  const description = $('page-description');
  if (description) description.content = t('description');
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    element.setAttribute('aria-label', t(element.dataset.i18nAria));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  updateLanguageButtons();
  updateMenuProgress();

  if ($('screen-map').classList.contains('active')) renderLevelMap();
  if (!$('modal-booster-update').classList.contains('hidden')) renderBoosterUpdate();
  if (pendingLevelId != null && !$('modal-level-info').classList.contains('hidden')) openLevelInfo(pendingLevelId);
  if (Board.level && $('screen-game').classList.contains('active')) {
    Board.renderHud();
    Board.grid.forEach((row) => row.forEach((cell) => {
      if (cell.el) cell.el.setAttribute('aria-label', cellAriaLabel(cell));
    }));
    if (Board.tutorialMove && Board.tutorialMove.active) {
      Board.tutorialMove.prompt = t(tutorialPromptKey(Board.level.id));
      $('tutorial-hint').textContent = Board.tutorialMove.prompt;
    }
    if (Board.outcome === 'lost') Board.renderLoseSummary();
    if (Board.victoryResult && Board.victoryResult.presented) Board.renderWinSummary();
  }
  if (!$('modal-endless-info').classList.contains('hidden')) Endless.renderInfo();
  if (!$('modal-endless-choice').classList.contains('hidden')) renderEndlessChoice();
  if (!$('modal-endless-result').classList.contains('hidden')) Endless.renderResult();
  if (!$('modal-leaderboard').classList.contains('hidden')) renderLeaderboard();
}

function setLanguage(language) {
  if (!TEXT[language] || currentLanguage === language) return;
  currentLanguage = language;
  try { localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage); } catch (e) {}
  applyLanguage();
}

let toastTimer = null;
function showToast(text, duration = 2600) {
  const el = $('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), duration);
}

// Конфетти при победе — разлетающиеся цветные прямоугольники, падающие
// вниз с вращением. Чисто декоративно, pointer-events отключены, чтобы
// не мешать нажатию кнопок модалки.
const CONFETTI_COLORS = ['#ff7fa1', '#ffc93c', '#5fbf52', '#4a90e2', '#a24fc4', '#f4483d'];
function spawnConfetti(container, count = 26) {
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    piece.style.animationDelay = (Math.random() * 0.35).toFixed(2) + 's';
    piece.style.setProperty('--rot', Math.round(Math.random() * 360 - 180) + 'deg');
    piece.style.setProperty('--drift', Math.round(Math.random() * 70 - 35) + 'px');
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 2300);
  }
}

function updateSoundButtons() {
  const icon = Sound.on ? '🔊' : '🔇';
  ['btn-sound-menu', 'btn-sound-map', 'btn-sound-game'].forEach((id) => {
    const btn = $(id);
    if (btn) btn.textContent = icon;
  });
}


/* =============================================================
   6. МЕНЕДЖЕР ЭКРАНОВ
   ============================================================= */

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $(id).classList.add('active');
}

function updateMenuProgress() {
  const completed = Math.min(progress.unlockedLevel - 1, LEVELS.length);
  $('menu-progress').textContent = t('progress', { completed, total: LEVELS.length });
}


/* =============================================================
   7. КАРТА УРОВНЕЙ
   ============================================================= */

function fitLevelMap() {
  const viewport = $('map-viewport');
  const container = $('map-path');
  if (!viewport || !container || viewport.clientWidth <= 0 || viewport.clientHeight <= 0) return;
  const scale = Math.min(viewport.clientWidth / 941, viewport.clientHeight / 1672);
  container.style.width = `${941 * scale}px`;
  container.style.height = `${1672 * scale}px`;
  container.style.setProperty('--map-node-size', `${Math.max(36, Math.min(56, 941 * scale * 0.13))}px`);
}

// Последняя страница карты — финал зимнего участка с бесконечным садом.
function lastMapPage() {
  return Math.max(0, Math.ceil(LEVELS.length / MAP_NODE_POSITIONS.length) - 1);
}

// Первая страница зимнего участка (уровни с theme: 'winter').
function firstWinterMapPage() {
  const index = LEVELS.findIndex((level) => level.theme === 'winter');
  return index < 0 ? -1 : Math.floor(index / MAP_NODE_POSITIONS.length);
}

function mapPageBackground(page) {
  return MAP_PAGE_BACKGROUNDS[page] || MAP_PAGE_BACKGROUNDS[MAP_PAGE_BACKGROUNDS.length - 1];
}

function mapNodePositions(page) {
  const winterStart = firstWinterMapPage();
  if (winterStart >= 0 && page >= winterStart) {
    return WINTER_MAP_POSITIONS_BY_OFFSET[page - winterStart] || WINTER_MAP_POSITIONS;
  }
  return [MAP_NODE_POSITIONS, MAP_PAGE_NODE_POSITIONS, MAP_PAGE_3_NODE_POSITIONS][page] || MAP_PAGE_3_NODE_POSITIONS;
}

function normalizeMapPage(page) {
  return Math.max(0, Math.min(lastMapPage(), Number.isInteger(page) ? page : 0));
}

function rememberMapPage(page) {
  currentMapPage = normalizeMapPage(page);
  if (progress.lastMapPage !== currentMapPage) {
    progress.lastMapPage = currentMapPage;
    saveProgress(progress);
  }
}

function setMapPage(page) {
  const next = normalizeMapPage(page);
  mapPageDirection = next === currentMapPage ? 0 : next > currentMapPage ? 1 : -1;
  rememberMapPage(next);
  renderLevelMap();
  fitLevelMap();
}

function renderLevelMap() {
  const container = $('map-path');
  container.innerHTML = '';
  const pageSize = MAP_NODE_POSITIONS.length;
  const mapPages = Math.max(1, Math.ceil(LEVELS.length / pageSize));
  rememberMapPage(currentMapPage);
  const background = mapPageBackground(currentMapPage);
  $('map-viewport')?.style.setProperty('--map-bg', `url('${background}')`);
  const direction = mapPageDirection;
  mapPageDirection = 0;
  container.classList.remove('map-page-enter-left', 'map-page-enter-right', 'map-page-fade');
  void container.offsetWidth;
  container.classList.add(direction > 0 ? 'map-page-enter-right' : direction < 0 ? 'map-page-enter-left' : 'map-page-fade');
  $('map-page-label').textContent = t('area', { current: currentMapPage + 1, total: mapPages });
  updateEndlessEntry();
  renderMapBoosters();
  container.classList.toggle('winter-map', firstWinterMapPage() >= 0 && currentMapPage >= firstWinterMapPage());
  $('btn-map-prev').disabled = currentMapPage === 0;
  $('btn-map-next').disabled = currentMapPage >= mapPages - 1;

  if (window.GardenLoader?.has && !window.GardenLoader.has(background)) {
    container.style.backgroundImage = 'none';
    const notice = document.createElement('button');
    notice.className = 'map-loading-notice';
    notice.disabled = true;
    notice.textContent = currentLanguage === 'en' ? 'Loading the garden…' : 'Загружаем сад…';
    container.appendChild(notice);
    const page = currentMapPage;
    window.GardenLoader.ensure(background).then(() => {
      if (currentMapPage === page && notice.parentNode === container) renderLevelMap();
    }).catch(() => {
      if (currentMapPage !== page || notice.parentNode !== container) return;
      notice.disabled = false;
      notice.textContent = currentLanguage === 'en' ? 'Could not load. Retry' : 'Не удалось загрузить. Повторить';
      notice.onclick = () => renderLevelMap();
    });
    return;
  }
  container.style.backgroundImage = `url('${background}')`;

  LEVELS.forEach((level, index) => {
    const page = Math.floor(index / pageSize);
    if (page !== currentMapPage) return;
    const pageIndex = index % pageSize;
    const positions = mapNodePositions(page);
    const pos = positions[pageIndex];
    const node = document.createElement('button');
    const locked = level.id > progress.unlockedLevel;
    const completed = level.id < progress.unlockedLevel;

    node.className = 'level-node' + (locked ? ' locked' : '');
    node.setAttribute('aria-label', locked ? t('lockedLevel', { id: level.id }) : levelTitle(level.id));
    node.setAttribute('aria-disabled', String(locked));
    node.style.left = pos.left + '%';
    node.style.top = pos.top + '%';
    node.style.setProperty('--node-i', String(pageIndex));
    node.innerHTML = locked ? '🔒' : String(level.id);

    if (completed) {
      const earnedStars = progress.bestStars[level.id] || 0;
      const star = document.createElement('span');
      star.className = 'level-star';
      star.textContent = '⭐'.repeat(earnedStars) + '☆'.repeat(3 - earnedStars);
      node.appendChild(star);
    }

    node.addEventListener('click', () => {
      if (locked) {
        Sound.play('invalid');
        showToast(t('lockedToast'));
        return;
      }
      Sound.play('tap');
      openLevelInfo(level.id);
    });

    container.appendChild(node);
  });
  // Ледяная пещера на последней странице зимнего участка ведёт в бесконечный сад.
  if (currentMapPage === lastMapPage()) {
    const endless = document.createElement('button');
    endless.id = 'btn-endless-mode';
    endless.type = 'button';
    endless.className = 'level-node endless-node';
    endless.style.left = `${ENDLESS_NODE_POSITION.left}%`;
    endless.style.top = `${ENDLESS_NODE_POSITION.top}%`;
    endless.style.setProperty('--node-i', '10');
    endless.innerHTML = '<svg class="endless-node-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 16C12 9 4 9 4 16S12 23 16 16S28 9 28 16S20 23 16 16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const endlessLabel = document.createElement('span');
    endlessLabel.className = 'endless-node-label';
    endlessLabel.setAttribute('aria-hidden', 'true');
    endlessLabel.textContent = t('endlessTitle');
    endless.appendChild(endlessLabel);
    endless.setAttribute('aria-label', t('endlessTitle'));
    endless.title = t('endlessTitle');
    endless.addEventListener('click', () => {
      Sound.play('tap');
      enterEndlessMode();
    });
    container.appendChild(endless);
  }
}

let endlessInfoReturnFocus = null;

function updateEndlessEntry() {
  const btn = $('btn-endless-entry');
  if (!btn) return;
  const unlocked = Endless.unlocked();
  btn.classList.toggle('locked', !unlocked);
  btn.setAttribute('aria-disabled', String(!unlocked));
  const label = unlocked ? t('endlessTitle') : t('endlessLocked');
  btn.setAttribute('aria-label', label);
  btn.title = label;
  btn.textContent = unlocked ? '∞' : '🔒';
}

function enterEndlessMode(automatic = false) {
  if (Endless.unlocked() && progress.endlessIntroSeen) {
    if (!automatic) {
      const run = Endless.readRun();
      if (run) openEndlessChoice(run);
      else Endless.start(false);
    }
    return;
  }
  endlessInfoReturnFocus = document.activeElement;
  Endless.renderInfo();
  $('modal-endless-info').classList.remove('hidden');
  $(Endless.unlocked() ? 'btn-endless-play' : 'btn-endless-close').focus({ preventScroll: true });
  // A locked-mode explanation is not the introduction to an available run.
  if (Endless.unlocked()) {
    progress.endlessIntroSeen = true;
    saveProgress(progress);
  }
}

function closeEndlessInfo() {
  $('modal-endless-info').classList.add('hidden');
  const target = endlessInfoReturnFocus && document.contains(endlessInfoReturnFocus) &&
    endlessInfoReturnFocus.offsetParent !== null
    ? endlessInfoReturnFocus
    : ($('btn-endless-mode') || $('btn-endless-entry'));
  target?.focus({ preventScroll: true });
  endlessInfoReturnFocus = null;
}

let endlessChoiceReturnFocus = null;

function renderEndlessChoice() {
  const run = Endless.readRun();
  $('endless-choice-saved').textContent = run ? t('endlessChoiceHint', {
    stage: run.stage, moves: run.moves, score: formatNumber(run.score),
  }) : '';
}

function openEndlessChoice(run) {
  endlessChoiceReturnFocus = document.activeElement;
  $('endless-choice-saved').textContent = t('endlessChoiceHint', {
    stage: run.stage, moves: run.moves, score: formatNumber(run.score),
  });
  $('modal-endless-choice').classList.remove('hidden');
  $('btn-endless-continue').focus({ preventScroll: true });
}

function closeEndlessChoice() {
  $('modal-endless-choice').classList.add('hidden');
  const target = endlessChoiceReturnFocus && typeof document.contains === 'function' &&
    document.contains(endlessChoiceReturnFocus) && endlessChoiceReturnFocus.offsetParent !== null
    ? endlessChoiceReturnFocus
    : ($('btn-endless-mode') || $('btn-endless-entry'));
  target?.focus?.({ preventScroll: true });
  endlessChoiceReturnFocus = null;
}

function continueEndlessRun() {
  $('modal-endless-choice').classList.add('hidden');
  endlessChoiceReturnFocus = null;
  Endless.start(true);
}

function restartEndlessRun() {
  $('modal-endless-choice').classList.add('hidden');
  endlessChoiceReturnFocus = null;
  Endless.start(false);
}

let boosterChoiceReturnFocus = null;

function renderBoosterChoice() {
  const list = $('booster-choice-list');
  if (!list) return;
  list.innerHTML = '';
  unlockedBoosterIds().forEach((id) => {
    const count = Number(progress.boosters?.[id]) || 0;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'booster-choice';
    btn.dataset.booster = id;
    btn.disabled = count >= BOOSTER_CAP;
    const icon = document.createElement('span');
    icon.className = 'booster-choice-icon';
    const source = $('booster-' + id)?.querySelector('svg');
    if (source) icon.appendChild(source.cloneNode(true));
    const name = document.createElement('span');
    name.className = 'booster-choice-name';
    name.textContent = boosterName(id);
    const amount = document.createElement('strong');
    amount.className = 'booster-choice-count';
    amount.textContent = count + '/' + BOOSTER_CAP;
    btn.append(icon, name, amount);
    btn.addEventListener('click', () => chooseStarBooster(id));
    list.appendChild(btn);
  });
}

let boosterUpdateReturnFocus = null;

function renderBoosterUpdate() {
  const list = $('booster-update-list');
  if (!list) return;
  list.innerHTML = '';
  unlockedBoosterIds().forEach((id) => {
    const item = document.createElement('div');
    item.className = 'booster-choice booster-choice-static';
    const icon = document.createElement('span');
    icon.className = 'booster-choice-icon';
    const source = $('booster-' + id)?.querySelector('svg');
    if (source) icon.appendChild(source.cloneNode(true));
    const name = document.createElement('span');
    name.className = 'booster-choice-name';
    name.textContent = boosterName(id);
    const amount = document.createElement('strong');
    amount.className = 'booster-choice-count';
    amount.textContent = '×' + (Number(progress.boosters?.[id]) || 0);
    item.append(icon, name, amount);
    list.appendChild(item);
  });
  const text = $('booster-update-text');
  if (text) text.textContent = t('boosterUpdateText');
}

// Одноразовое уведомление для игроков, которые застали предметы ещё
// до постепенного открытия. Новым игрокам оно не показывается.
function maybeShowBoosterUpdate() {
  if (progress.boosterUpdateSeen !== false) return;
  if (!unlockedBoosterIds().length) return;
  if (!$('screen-menu').classList.contains('active')) return;
  renderBoosterUpdate();
  boosterUpdateReturnFocus = document.activeElement;
  $('modal-booster-update').classList.remove('hidden');
  $('btn-booster-update-close').focus({ preventScroll: true });
}

function closeBoosterUpdate() {
  if ($('modal-booster-update').classList.contains('hidden')) return;
  progress.boosterUpdateSeen = true;
  saveProgress(progress);
  $('modal-booster-update').classList.add('hidden');
  const target = boosterUpdateReturnFocus && document.contains(boosterUpdateReturnFocus) &&
    boosterUpdateReturnFocus.offsetParent !== null
    ? boosterUpdateReturnFocus
    : $('btn-play');
  target?.focus({ preventScroll: true });
  boosterUpdateReturnFocus = null;
}

function renderMapBoosters() {
  if (syncBoosterUnlocks(progress)) saveProgress(progress);
  const unlocked = unlockedBoosterIds();
  const shelf = $('booster-shelf');
  if (shelf) shelf.classList.toggle('hidden', unlocked.length === 0);
  BOOSTER_IDS.forEach((id) => {
    const item = $('shelf-' + id);
    if (!item) return;
    item.classList.toggle('hidden', !isBoosterUnlocked(id));
    if (!isBoosterUnlocked(id)) return;
    const count = Number(progress.boosters?.[id]) || 0;
    item.classList.toggle('empty', count <= 0);
    const countEl = $('shelf-count-' + id);
    if (countEl) countEl.textContent = count;
    const label = boosterName(id) + ' · ' + count;
    item.setAttribute('aria-label', label);
    item.title = label;
    if (!item.querySelector('svg')) {
      const source = $('booster-' + id)?.querySelector('svg');
      if (source) item.prepend(source.cloneNode(true));
    }
  });
  const pack = $('map-star-pack');
  if (!pack) return;
  pack.classList.toggle('hidden', unlocked.length === 0);
  const packs = Number(progress.starPacks) || 0;
  pack.classList.toggle('empty', packs <= 0);
  pack.setAttribute('aria-disabled', String(packs <= 0));
  const packCount = $('map-star-pack-count');
  if (packCount) packCount.textContent = packs;
  const label = t('boosterStarPackCount', { count: packs });
  pack.setAttribute('aria-label', label);
  pack.title = label;
}

function openBoosterChoice() {
  if (Board.busy) { showToast(t('boosterWait')); return; }
  if (!unlockedBoosterIds().length) { showToast(t('boosterNoUnlocked')); return; }
  if ((Number(progress.starPacks) || 0) <= 0) { showToast(t('boosterNoPacks')); return; }
  boosterChoiceReturnFocus = document.activeElement || null;
  renderBoosterChoice();
  $('modal-booster-choice').classList.remove('hidden');
  const first = $('booster-choice-list')?.querySelector('button:not([disabled])');
  (first || $('btn-booster-choice-close'))?.focus({ preventScroll: true });
}

function closeBoosterChoice() {
  $('modal-booster-choice').classList.add('hidden');
  if (boosterChoiceReturnFocus && document.contains(boosterChoiceReturnFocus) &&
      boosterChoiceReturnFocus.offsetParent !== null) {
    boosterChoiceReturnFocus.focus({ preventScroll: true });
  }
  boosterChoiceReturnFocus = null;
}

function chooseStarBooster(id) {
  if (!BOOSTER_IDS.includes(id) || !isBoosterUnlocked(id) ||
      (Number(progress.starPacks) || 0) <= 0) return;
  if ((Number(progress.boosters?.[id]) || 0) >= BOOSTER_CAP) {
    showToast(t('boosterNoSpace'));
    return;
  }
  progress.starPacks -= 1;
  progress.boosters[id] = (Number(progress.boosters[id]) || 0) + 1;
  if (Board.level && Board.level.mode !== 'endless') {
    Board.boosterCharges[id] = Math.min(BOOSTER_CAP, (Number(Board.boosterCharges?.[id]) || 0) + 1);
  }
  saveProgress(progress);
  Board.renderBoosters();
  renderMapBoosters();
  closeBoosterChoice();
  showToast(t('boosterEarned', { name: boosterName(id) }), 2200);
}

// Человекочитаемое описание цели уровня — используется в экране
// подтверждения перед стартом уровня.
function goalDescription(goal) {
  if (goal.type === 'flower') return t('goalFlower', { amount: goal.amount });
  if (goal.type === 'collect') return t('goalCollect', { amount: goal.amount, items: gemName(goal.gem, goal.amount) });
  if (goal.type === 'score') return t('goalScore', { amount: formatNumber(goal.amount) });
  if (goal.type === 'cage') return t(goal.amount === 1 ? 'goalCageOne' : 'goalCageMany', { amount: goal.amount });
  if (goal.type === 'ice') return t(goal.amount === 1 ? 'goalIceOne' : 'goalIceMany', { amount: goal.amount });
  return '';
}

// Строит ряд из 3 одинаковых звёзд-медальонов: earnedStars штук — в
// золотой рамке (полученные), остальные — в пустой тёмной рамке того же
// размера. Используется и в карточке уровня, и в модалке победы.
function renderStarsRow(container, earnedStars, animateFrom = earnedStars) {
  container.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const slot = document.createElement('div');
    slot.className = 'star-slot' + (i < earnedStars ? ' filled' : '');
    if (i >= animateFrom && i < earnedStars) {
      slot.classList.add('awarded');
      slot.style.setProperty('--star-delay', `${(i - animateFrom) * 240}ms`);
    }
    const icon = document.createElement('span');
    icon.className = 'star-icon';
    icon.textContent = '⭐';
    slot.appendChild(icon);
    container.appendChild(slot);
  }
}

// Иконка цели: настоящая картинка фрукта для целей "собрать", звезда —
// для целей "набрать очков". Общая для HUD-чипов и карточки уровня.
function makeGoalIcon(goal) {
  if (goal.type === 'collect') {
    const img = document.createElement('img');
    img.className = 'goal-icon';
    img.src = 'assets/gems/' + goal.gem + '.png?v=20261020c';
    img.alt = gemName(goal.gem, 1);
    return img;
  }
  const span = document.createElement('span');
  span.className = 'goal-icon';
  if (goal.type === 'flower') {
    span.textContent = '✿';
    span.classList.add('goal-flower-icon');
    span.setAttribute('aria-label', t('flowers'));
  } else if (goal.type === 'cage') {
    span.classList.add('goal-roots-icon');
    span.textContent = '🌿';
    span.setAttribute('aria-label', t('roots'));
  } else if (goal.type === 'ice') {
    span.classList.add('goal-ice-icon');
    span.textContent = '❄';
    span.setAttribute('aria-label', t('ice'));
  } else {
    span.textContent = '⭐';
  }
  return span;
}

let pendingLevelId = null;
let levelInfoReturnFocus = null;

function openLevelInfo(levelId) {
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level) return;
  pendingLevelId = levelId;
  levelInfoReturnFocus = document.activeElement;

  $('level-info-title').textContent = levelTitle(level.id).toUpperCase();
  const bestStars = progress.bestStars[levelId] || 0;
  renderStarsRow($('level-info-stars'), bestStars);
  $('level-info-star-hint').textContent = starRulesDescription(level) + '. ' + t('moveBonusRule', { points: POINTS_PER_UNUSED_MOVE });

  const goalsEl = $('level-info-goals');
  goalsEl.innerHTML = '';
  level.goals.forEach((goal) => {
    const row = document.createElement('div');
    row.className = 'level-info-goal';
    const icon = makeGoalIcon(goal);
    const text = document.createElement('span');
    text.textContent = goalDescription(goal);
    row.appendChild(icon);
    row.appendChild(text);
    goalsEl.appendChild(row);
  });

  $('modal-level-info').classList.remove('hidden');
  $('btn-level-info-play').focus({ preventScroll: true });
}

function closeLevelInfo() {
  $('modal-level-info').classList.add('hidden');
  pendingLevelId = null;
  // Возвращаем фокус туда, откуда окно открыли (если элемент ещё на экране).
  if (levelInfoReturnFocus && document.contains(levelInfoReturnFocus) &&
      levelInfoReturnFocus.offsetParent !== null) {
    levelInfoReturnFocus.focus({ preventScroll: true });
  }
  levelInfoReturnFocus = null;
}


/* =============================================================
   8. ИГРОВОЙ ДВИЖОК (Board)
   -------------------------------------------------------------
   Все данные поля хранятся в двумерном массиве board.grid,
   где каждая ячейка — объект { type, special, el }.
   special: null | 'rocket-row' | 'rocket-col' | 'pumpkin' | 'rainbow'.
   ============================================================= */

// Бесконечный режим использует тот же движок. Сохраняем только устойчивое
// поле между ходами: закрытие во время каскада вернёт к началу этого хода.
const Endless = {
  unlocked() { return progress.unlockedLevel >= ENDLESS_UNLOCK_LEVEL; },
  moveReward(stage) { return ENDLESS_MOVE_REWARD; },

  // Каждый этап — новое поле случайной формы. До 4-го этапа поле обычное,
  // чтобы игрок успел освоиться.
  shapeArea(name) { return (SHAPES[name] || SHAPES.rounded).join('').split('1').length - 1; },
  pickShape(stage) {
    if (stage < 4) return 'rounded';
    const names = Object.keys(SHAPES);
    return names[randomInt(names.length)];
  },

  // Препятствия почти на каждом этапе с 4-го, количество растёт до 7.
  // Каждый шестой этап — передышка без препятствий.
  obstaclePlan(stage) {
    if (stage < 4 || stage % 6 === 0) return { cages: 0, ice: 0 };
    const count = Math.min(7, 1 + Math.floor((stage - 4) / 2));
    const cages = stage % 2 === 0 ? Math.ceil(count / 2) : Math.floor(count / 2);
    return { cages, ice: count - cages };
  },

  // С 3-го этапа на старте есть спецфишка, с 7-го — две.
  startingSpecialCount(stage) {
    if (stage < 3) return 0;
    return stage >= 7 ? 2 : 1;
  },

  level(stage, board = null, shapeName = null) {
    const shapeKey = shapeName || this.pickShape(stage);
    const scale = Math.min(1, this.shapeArea(shapeKey) / ENDLESS_BASE_AREA);
    const amountFor = (base) => Math.max(8, Math.round(base * scale));
    const types = Object.keys(GEM_TYPES);
    const goals = [];
    const collect = (gem, base) => {
      const start = board?.collected[gem] || 0;
      return { type: 'collect', gem, start, amount: start + amountFor(base) };
    };
    if (stage <= 3) {
      goals.push(collect(types[(stage - 1) % types.length], 18 + stage * 2));
    } else {
      // С 10-го этапа на передышке (каждый 6-й) — три фрукта, иначе два.
      const count = stage >= 10 && stage % 6 === 0 ? 3 : 2;
      const offset = (stage * 2) % types.length;
      const base = count === 3 ? 9 + Math.floor((stage - 10) / 5) * 2 : 12 + Math.floor((stage - 4) / 4) * 2;
      for (let i = 0; i < count; i++) goals.push(collect(types[(offset + i) % types.length], base));
    }
    const plan = this.obstaclePlan(stage);
    if (plan.cages) {
      const start = board?.cagesFreed || 0;
      goals.push({ type: 'cage', start, amount: start + plan.cages });
    }
    if (plan.ice) {
      const start = board?.iceCleared || 0;
      goals.push({ type: 'ice', start, amount: start + plan.ice });
    }
    return { id: 0, mode: 'endless', stage, moves: ENDLESS_START_MOVES,
      shapeKey, shape: SHAPES[shapeKey], starThresholds: [1, 2, 3], goals };
  },

  readRun() {
    const run = progress.endlessRun;
    const integer = (value, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(value) && value >= 0 && value <= max;
    if (!run || run.version !== 1 || !integer(run.stage) || run.stage < 1 ||
        !integer(run.moves, ENDLESS_MOVE_CAP) || run.moves < 1 || !integer(run.score) ||
        !integer(run.cagesFreed) || !integer(run.iceCleared) ||
        (run.shape != null && !Object.hasOwn(SHAPES, run.shape)) ||
        !run.collected || !Object.keys(GEM_TYPES).every(type => integer(run.collected[type] || 0)) ||
        !Array.isArray(run.goals) || !run.goals.length || run.goals.length > ENDLESS_MAX_GOALS ||
        !run.goals.every(goal => goal && ['collect', 'cage', 'ice'].includes(goal.type) &&
          (goal.type !== 'collect' || Boolean(GEM_TYPES[goal.gem])) && integer(goal.start) &&
          integer(goal.amount) && goal.amount > goal.start) ||
        (run.boosters != null && (typeof run.boosters !== 'object' ||
          !BOOSTER_IDS.every((id) => integer(run.boosters[id], 1)))) ||
        !Array.isArray(run.grid) || run.grid.length !== BOARD_SIZE) return null;
    // Старые забеги сохраняли только скруглённое поле.
    const shape = SHAPES[run.shape || 'rounded'];
    const valid = run.grid.every((row, r) => Array.isArray(row) && row.length === BOARD_SIZE && row.every((cell, c) => {
      const active = shape[r][c] === '1';
      return cell && cell.active === active && (active ? Boolean(GEM_TYPES[cell.type]) : cell.type === null) &&
        (cell.special === null || (active && Object.hasOwn(SPECIAL_IMAGES, cell.special))) &&
        integer(cell.cageHits, 2) && integer(cell.iceHits, 1) && !(cell.cageHits && cell.iceHits) &&
        (active || (!cell.cageHits && !cell.iceHits));
    }));
    return valid ? run : null;
  },

  snapshotGrid() {
    return Board.grid.map(row => row.map(cell => ({ type: cell.type, active: cell.active,
      special: cell.special || null, cageHits: cell.cageHits || 0, iceHits: cell.iceHits || 0,
      rootMaxHits: cell.rootMaxHits || 2 })));
  },

  save() {
    if (Board.level?.mode !== 'endless' || Board.outcome || Board.busy) return;
    progress.endlessRun = {
      version: 1, stage: Board.level.stage,
      shape: Board.level.shapeKey || 'rounded',
      goals: Board.level.goals.map(goal => ({ ...goal })),
      moves: Board.moves, score: Board.score, collected: { ...Board.collected },
      cagesFreed: Board.cagesFreed, iceCleared: Board.iceCleared,
      boosters: { ...(Board.boosterCharges || fullEndlessBoosterCharges()) },
      grid: this.snapshotGrid(),
    };
    saveProgress(progress);
  },

  start(resume = true) {
    if (!this.unlocked()) return;
    const run = resume ? this.readRun() : null;
    const level = run ? this.level(run.stage, null, run.shape || 'rounded') : this.level(1);
    if (run) level.goals = run.goals.map(goal => ({ ...goal }));
    ['modal-endless-info', 'modal-endless-choice', 'modal-endless-result', 'modal-win', 'modal-lose', 'modal-level-info']
      .forEach(id => $(id).classList.add('hidden'));
    showScreen('screen-game');
    Board.start(level, run);
    this.save();
  },

  // Ограничение: не больше двух наград в день. Награда выдаётся за каждую
  // вторую завершённую стадию и только в постоянный запас.
  grantBoosterReward(completedStage) {
    if (completedStage % 2 !== 0) return null;
    const today = localDayKey();
    if (progress.endlessBoosterDay !== today) {
      progress.endlessBoosterDay = today;
      progress.endlessBoosterCount = 0;
    }
    if ((Number(progress.endlessBoosterCount) || 0) >= ENDLESS_DAILY_REWARD_LIMIT) return null;
    const id = randomBoosterWithSpace();
    if (!id) return null;
    grantBoosterCharge(id);
    progress.endlessBoosterCount = (Number(progress.endlessBoosterCount) || 0) + 1;
    saveProgress(progress);
    return id;
  },

  // Расставляет препятствия по плану этапа. Возвращает, сколько чего встало.
  addObstacles() {
    const stage = Board.level.stage;
    const plan = this.obstaclePlan(stage);
    const place = (kind, count) => {
      if (!count) return 0;
      const field = kind === 'cage' ? 'cageHits' : 'iceHits';
      const candidates = Board.grid.flat().filter(cell => cell.active && !cell.special && !Board.isImmobile(cell));
      let added = 0;
      while (candidates.length && added < count) {
        const cell = candidates.splice(randomInt(candidates.length), 1)[0];
        cell[field] = kind === 'cage' ? 2 : 1;
        // Не ставим препятствие, если оно перекроет последний доступный ход.
        if (!Board.hasAnyPossibleMove()) { cell[field] = 0; continue; }
        if (kind === 'cage') cell.rootMaxHits = 2;
        if (cell.el) Board.updateTileVisual(cell);
        added++;
      }
      return added;
    };
    return { cages: place('cage', plan.cages), ice: place('ice', plan.ice) };
  },

  // Если препятствие не поместилось, уменьшаем цель, чтобы этап не застрял.
  syncObstacleGoals(level, actual) {
    const keep = [];
    level.goals.forEach((goal) => {
      if (goal.type === 'cage') {
        if (actual.cages) keep.push({ ...goal, amount: goal.start + actual.cages });
      } else if (goal.type === 'ice') {
        if (actual.ice) keep.push({ ...goal, amount: goal.start + actual.ice });
      } else keep.push(goal);
    });
    level.goals = keep;
  },

  // Хаос: на старте этапа на поле уже стоят случайные спецфишки.
  placeStartingSpecials(stage) {
    const count = this.startingSpecialCount(stage);
    if (!count) return 0;
    const kinds = stage >= 5
      ? ['rocket-row', 'rocket-col', 'pumpkin', 'rainbow']
      : ['rocket-row', 'rocket-col', 'pumpkin'];
    const candidates = Board.grid.flat().filter(cell => cell.active && !cell.special && !Board.isImmobile(cell));
    let added = 0;
    while (candidates.length && added < count) {
      const cell = candidates.splice(randomInt(candidates.length), 1)[0];
      cell.special = kinds[randomInt(kinds.length)];
      added++;
    }
    return added;
  },

  // Переход на следующий этап: новое поле случайной формы, препятствия,
  // стартовые спецфишки. Счёт, собранное и запас ходов сохраняются.
  startStage(stage) {
    const level = this.level(stage, Board);
    Board.level = level;
    Board.parseShape(level.shape);
    Board.generateSolvableBoard();
    this.placeStartingSpecials(stage);
    this.syncObstacleGoals(level, this.addObstacles());
    Board.start(level, {
      shape: level.shapeKey,
      moves: Board.moves,
      score: Board.score,
      collected: { ...Board.collected },
      cagesFreed: Board.cagesFreed,
      iceCleared: Board.iceCleared,
      boosters: fullEndlessBoosterCharges(),
      grid: this.snapshotGrid(),
    });
  },

  async afterMove() {
    if (Board.outcome || Board.busy) return;
    if (Board.allGoalsComplete()) {
      Board.busy = true;
      Board.stopIdleHint();
      const completedStage = Board.level.stage;
      const gained = Math.min(this.moveReward(completedStage), ENDLESS_MOVE_CAP - Board.moves);
      Board.moves += gained;
      const reward = this.grantBoosterReward(completedStage);
      this.startStage(completedStage + 1);
      Sound.play('win');
      const advanceText = reward
        ? t('endlessAdvanceWithBooster', { moves: gained, name: boosterName(reward) })
        : t('endlessAdvance', { moves: gained });
      playEndlessStageTransition(completedStage + 1, advanceText);
      showToast(advanceText, reward ? 2600 : 2200);
    }
    if (Board.moves <= 0) { this.finish(); return; }
    this.save();
    Board.scheduleIdleHint();
  },

  finish() {
    if (Board.outcome) return;
    Board.outcome = 'endless-over';
    Board.busy = true;
    Board.stopIdleHint();
    progress.endlessRun = null;
    progress.endlessBestScore = Math.max(Number(progress.endlessBestScore) || 0, Board.score);
    progress.endlessBestStages = Math.max(Number(progress.endlessBestStages) || 0, Board.level.stage - 1);
    saveProgress(progress);
    Sound.play('lose');
    this.renderResult();
    $('modal-endless-result').classList.remove('hidden');
    Leaderboard.onRunFinished(Board.score, Board.level.stage - 1);
    $('btn-endless-retry').focus({ preventScroll: true });
  },

  recordText() {
    return t('endlessBest', { stages: progress.endlessBestStages || 0,
      score: formatNumber(progress.endlessBestScore || 0) });
  },

  renderInfo() {
    const run = this.readRun();
    $('endless-description').textContent = t(this.unlocked() ? 'endlessRules' : 'endlessLocked');
    $('endless-record').textContent = this.recordText();
    $('endless-saved').textContent = run ? t('endlessSaved', { stage: run.stage, moves: run.moves, score: formatNumber(run.score) }) : '';
    $('btn-endless-play').disabled = !this.unlocked();
    $('btn-endless-play').textContent = t(run ? 'endlessResume' : 'endlessStart');
    $('btn-leaderboard-info').classList.toggle('hidden', !this.unlocked());
  },

  renderResult() {
    $('endless-result-score').textContent = formatNumber(Board.score);
    $('endless-result-stages').textContent = Board.level.stage - 1;
    $('endless-result-record').textContent = this.recordText();
    Leaderboard.renderPanel();
  },
};

/* ---------- ТАБЛИЦА РЕКОРДОВ (бесконечный режим) ---------- */

let endlessStageTransitionTimer = null;
function playEndlessStageTransition(stage, detail) {
  const el = $('endless-stage-transition');
  if (!el) return;
  const kicker = $('endless-stage-kicker');
  const title = $('endless-stage-title');
  const detailEl = $('endless-stage-detail');
  if (kicker) kicker.textContent = t('endlessStageTransitionKicker', { stage });
  if (title) title.textContent = t('endlessStageTransitionTitle');
  if (detailEl) detailEl.textContent = detail || '';
  clearTimeout(endlessStageTransitionTimer);
  el.classList.remove('hidden', 'leaving', 'show');
  void el.offsetWidth;
  el.classList.add('show');
  endlessStageTransitionTimer = setTimeout(() => {
    el.classList.add('leaving');
    endlessStageTransitionTimer = setTimeout(() => {
      el.classList.add('hidden');
      el.classList.remove('show', 'leaving');
    }, 420);
  }, 1450);
}

function ensureLeaderboardId() {
  if (LEADERBOARD_DEVICE_RE.test(progress.leaderboardId || '')) return progress.leaderboardId;
  let id = '';
  try {
    if (typeof crypto !== 'undefined' && crypto && typeof crypto.randomUUID === 'function') {
      id = crypto.randomUUID();
    }
  } catch (e) {}
  if (!id) {
    id = 'd' + Date.now().toString(36) + Math.floor(Math.random() * 0xffffffff).toString(36) +
      Math.floor(Math.random() * 0xffffffff).toString(36);
  }
  id = id.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
  if (id.length < 8) id = (id + 'gardenrush').slice(0, 16);
  progress.leaderboardId = id;
  saveProgress(progress);
  return id;
}

async function leaderboardFetch(path, options = {}, timeoutMs = 8000) {
  if (typeof fetch !== 'function') throw new Error('offline');
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  let timer = null;
  if (controller) timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(LEADERBOARD_URL + path, { ...options, ...(controller ? { signal: controller.signal } : {}) });
  } finally {
    if (timer) clearTimeout(timer);
  }
}

const Leaderboard = {
  run: null,       // { score, stages } последнего завершённого забега
  status: { state: 'idle' },
  submitSeq: 0,
  view: { state: 'idle', top: [], total: 0, personal: null },
  viewSeq: 0,

  onRunFinished(score, stages) {
    this.run = {
      score: Math.max(0, Math.floor(Number(score) || 0)),
      stages: Math.max(0, Math.floor(Number(stages) || 0)),
    };
    this.status = { state: 'idle' };
    this.submitSeq++;
    const input = $('leaderboard-nickname');
    if (input) {
      input.value = progress.leaderboardNickname || '';
      input.disabled = false;
    }
    this.renderPanel();
    if (progress.leaderboardNickname && this.run.score > 0) this.submit();
  },

  async submit() {
    const run = this.run;
    if (!run || run.score <= 0) return null;
    const input = $('leaderboard-nickname');
    const nickname = normalizeLeaderboardNickname(input ? input.value : progress.leaderboardNickname);
    if (!nickname) {
      this.status = { state: 'error', error: 'nickname' };
      this.renderPanel();
      input?.focus?.({ preventScroll: true });
      return this.status;
    }
    progress.leaderboardNickname = nickname;
    if (input) input.value = nickname;
    saveProgress(progress);
    const seq = ++this.submitSeq;
    this.status = { state: 'sending' };
    this.renderPanel();
    let next;
    try {
      const response = await leaderboardFetch('/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deviceId: ensureLeaderboardId(), nickname, score: run.score, stages: run.stages }),
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data && data.ok) {
        next = { state: 'sent', updated: data.updated !== false, rank: data.rank, best: data.best };
      } else {
        const code = data && data.error;
        next = { state: 'error', error: code === 'nickname' ? 'nickname' : (code === 'rate_limited' ? 'rate' : 'network') };
      }
    } catch (e) {
      next = { state: 'error', error: 'network' };
    }
    if (seq !== this.submitSeq) return null;
    this.status = next;
    this.renderPanel();
    return next;
  },

  statusText(status) {
    if (!status || status.state === 'idle') return '';
    if (status.state === 'sending') return t('leaderboardSending');
    if (status.state === 'sent') {
      if (status.updated) return t('leaderboardSent', { rank: status.rank });
      return t('leaderboardSentBest', {
        rank: status.rank,
        score: formatNumber(status.best?.score ?? 0),
        stages: status.best?.stages ?? 0,
      });
    }
    if (status.error === 'nickname') return t('leaderboardNickError');
    if (status.error === 'rate') return t('leaderboardRateError');
    return t('leaderboardErrorShort');
  },

  renderPanel() {
    const input = $('leaderboard-nickname');
    const button = $('btn-leaderboard-send');
    const statusEl = $('leaderboard-status');
    if (!input || !button || !statusEl) return;
    const sending = this.status.state === 'sending';
    input.disabled = sending;
    button.disabled = sending || !this.run || this.run.score <= 0;
    button.textContent = t(sending ? 'leaderboardSending'
      : (this.status.state === 'sent' ? 'leaderboardSendAgain' : 'leaderboardSend'));
    statusEl.classList.toggle('error', this.status.state === 'error');
    statusEl.classList.toggle('sent', this.status.state === 'sent');
    statusEl.textContent = this.statusText(this.status);
  },
};

let leaderboardReturnFocus = null;

async function refreshLeaderboard() {
  const seq = ++Leaderboard.viewSeq;
  Leaderboard.view = { state: 'loading', top: [], total: 0, personal: null };
  renderLeaderboard();
  const device = LEADERBOARD_DEVICE_RE.test(progress.leaderboardId || '') ? progress.leaderboardId : '';
  const query = '/top?limit=50' + (device ? '&device=' + encodeURIComponent(device) : '');
  let next;
  try {
    const response = await leaderboardFetch(query, { cache: 'no-store' });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data || !data.ok) throw new Error('bad response');
    next = {
      state: 'ready',
      top: Array.isArray(data.top) ? data.top : [],
      total: Math.max(0, Number(data.total) || 0),
      personal: data.personal && typeof data.personal === 'object' ? data.personal : null,
    };
  } catch (e) {
    next = { state: 'error', top: [], total: 0, personal: null };
  }
  if (seq !== Leaderboard.viewSeq) return;
  Leaderboard.view = next;
  renderLeaderboard();
}

function renderLeaderboard() {
  const list = $('leaderboard-list');
  const message = $('leaderboard-message');
  const personal = $('leaderboard-personal');
  if (!list || !message || !personal) return;
  const view = Leaderboard.view;
  list.innerHTML = '';
  personal.textContent = '';
  message.classList.remove('error');
  const showState = (icon, text, isError) => {
    message.classList.toggle('error', Boolean(isError));
    message.textContent = text;
    const state = document.createElement('div');
    state.className = 'leaderboard-state' + (isError ? ' error' : '');
    const glyph = document.createElement('span');
    glyph.className = 'leaderboard-state-icon';
    glyph.setAttribute('aria-hidden', 'true');
    glyph.textContent = icon;
    const caption = document.createElement('span');
    caption.textContent = text;
    state.append(glyph, caption);
    list.appendChild(state);
  };
  if (view.state === 'loading' || view.state === 'idle') {
    showState('⏳', t('leaderboardLoading'), false);
    return;
  }
  if (view.state === 'error') {
    showState('📡', t('leaderboardError'), true);
    return;
  }
  if (!view.top.length) {
    showState('🌱', t('leaderboardEmpty'), false);
  } else {
    message.textContent = '';
    const header = document.createElement('div');
    header.className = 'leaderboard-row leaderboard-head';
    ['№', t('leaderboardPlayer'), t('leaderboardTasks'), t('leaderboardPoints')].forEach((text) => {
      const cell = document.createElement('span');
      cell.textContent = text;
      header.appendChild(cell);
    });
    list.appendChild(header);
    view.top.forEach((entry) => {
      const row = document.createElement('div');
      const rankNumber = Number(entry.rank) || 0;
      const isTop = rankNumber >= 1 && rankNumber <= 3;
      row.className = 'leaderboard-row' + (entry.you ? ' you' : (isTop ? ' top-' + rankNumber : ''));
      const rank = document.createElement('span');
      rank.className = 'lb-rank' + (isTop ? ' lb-medal lb-medal-' + rankNumber : '');
      rank.textContent = String(entry.rank);
      const nick = document.createElement('span');
      nick.className = 'lb-nick';
      nick.textContent = String(entry.nickname || '');
      const stages = document.createElement('span');
      stages.textContent = String(entry.stages ?? 0);
      const points = document.createElement('span');
      points.textContent = formatNumber(entry.score ?? 0);
      row.append(rank, nick, stages, points);
      list.appendChild(row);
    });
  }
  if (view.personal) {
    personal.textContent = t('leaderboardPersonal', {
      rank: view.personal.rank,
      score: formatNumber(view.personal.score || 0),
      stages: view.personal.stages || 0,
    });
  } else {
    personal.textContent = t('leaderboardNotRanked');
  }
}

function openLeaderboard() {
  leaderboardReturnFocus = document.activeElement;
  $('modal-leaderboard').classList.remove('hidden');
  refreshLeaderboard();
  $('btn-leaderboard-close').focus({ preventScroll: true });
}

function closeLeaderboard() {
  $('modal-leaderboard').classList.add('hidden');
  Leaderboard.viewSeq++;
  const target = leaderboardReturnFocus && typeof document.contains === 'function' &&
    document.contains(leaderboardReturnFocus) && leaderboardReturnFocus.offsetParent !== null
    ? leaderboardReturnFocus
    : $('btn-endless-entry');
  target?.focus?.({ preventScroll: true });
  leaderboardReturnFocus = null;
}

const Board = {
  size: BOARD_SIZE,
  grid: [],           // grid[row][col] = { type, special, el, active }
  activeMask: [],      // activeMask[row][col] = true/false — форма поля уровня
  columnSegments: [],   // columnSegments[col] = [{top, bottom}, ...] — независимые "острова" для гравитации
  holeEls: [],           // декоративные элементы неактивных клеток (для позиционирования при resize)
  gridEl: null,
  cellSize: 0,
  level: null,
  moves: 0,
  score: 0,
  collected: {},      // { gemId: count } — прогресс целей сбора
  cagesFreed: 0,
  iceCleared: 0,
  busy: false,         // true пока идёт анимация — блокирует ввод
  selected: null,       // { row, col } выбранная игроком ячейка
  pointer: null,        // состояние текущего свайпа
  resizeHandler: null,
  tutorialMove: null,
  tutorialArrowEl: null,
  boosterTutorial: null,
  idleHintTimer: null,

  /* ---------- запуск уровня ---------- */

  start(level, snapshot = null) {
    // Снимок бесконечного забега хранит форму поля: восстанавливаем именно её.
    if (snapshot && snapshot.shape && Object.hasOwn(SHAPES, snapshot.shape)) {
      level = { ...level, shape: SHAPES[snapshot.shape], shapeKey: snapshot.shape };
    }
    clearInterval(this.finaleTimer);
    this.outcome = null;
    this.victoryResult = null;
    this.victoryDisplayScore = null;
    this.victoryDisplayMoves = null;
    $('victory-finale').classList.add('hidden');
    this.stopIdleHint();
    this.level = level;
    this.moves = level.moves;
    this.score = 0;
    this.collected = {};
    this.cagesFreed = 0;
    this.iceCleared = 0;
    this.flowersGrown = 0;
    this.flowerbeds = new Set((level.flowerbeds || []).map(([r,c]) => r + '_' + c));
    this.bloomedBeds = new Set();
    this.flowerEls = [];
    $('screen-game').classList.toggle('winter-game', level.theme === 'winter');
    this.selected = null;
    this.busy = false;
    this.tutorialMove = null;
    this.tutorialArrowEl = null;
    this.boosterTutorial = null;
    this.boosterMode = null;
    this.boosterCharges = level.mode === 'endless'
      ? normalizeEndlessBoosterCharges(snapshot?.boosters)
      : normalizeBoosterCounts(progress.boosters);
    $('tutorial-hint').classList.add('hidden');

    this.gridEl = $('board-grid');
    this.gridEl.style.setProperty('--move-duration', MOVE_MS + 'ms');
    this.gridEl.style.setProperty('--clear-duration', CLEAR_MS + 'ms');
    this.gridEl.style.setProperty('--fall-duration', FALL_MS + 'ms');
    this.gridEl.style.setProperty('--impact-duration', SPECIAL_IMPACT_MS + 'ms');
    this.gridEl.style.setProperty('--birth-duration', SPECIAL_BIRTH_MS + 'ms');
    this.gridEl.classList.remove('tutorial-lock');
    this.gridEl.classList.remove('booster-targeting');
    this.gridEl.innerHTML = '';

    this.parseShape(level.shape);
    if (tutorialPromptKey(level.id)) this.prepareTutorialMove(level.id);
    else this.generateSolvableBoard();
    this.applyLevelObstacles();
    if (!this.tutorialMove) {
      let attempts = 0;
      while (!this.hasAnyPossibleMove() && attempts++ < 100) {
        this.generateSolvableBoard();
        this.applyLevelObstacles();
      }
    }
    if (snapshot) {
      // В старых забегах бесконечного режима могла сохраниться бабочка.
      this.grid = snapshot.grid.map(row => row.map(cell => ({
        ...cell, el: null,
        special: cell.special === 'butterfly' ? null : (cell.special || null),
      })));
      this.moves = snapshot.moves;
      this.score = snapshot.score;
      this.collected = { ...snapshot.collected };
      this.cagesFreed = snapshot.cagesFreed;
      this.iceCleared = snapshot.iceCleared;
    }
    this.renderHud();
    this.measure();

    if (level.introKey) showToast(t(level.introKey), 3400);

    // bindInput() сам отрисует все тайлы на чистом контейнере
    this.bindInput();
    this.showTutorialMove();
    this.showBoosterTutorial(level);
    this.scheduleIdleHint();
    if (!this.resizeHandler) {
      this.resizeHandler = () => this.onResize();
      window.addEventListener('resize', this.resizeHandler);
      // HUD wrapping, tutorial hints and viewport changes all affect usable space.
      this.resizeObserver = new ResizeObserver(this.resizeHandler);
      this.resizeObserver.observe(this.gridEl.parentElement);
    }
  },

  // Разбирает текстовую форму уровня в булеву маску и заодно считает
  // для каждого столбца независимые вертикальные "острова" (сегменты) —
  // это нужно гравитации, чтобы элементы не падали сквозь вырезы поля.
  parseShape(shape) {
    this.activeMask = shape.map((row) => row.split('').map((ch) => ch === '1'));
    this.columnSegments = [];
    for (let c = 0; c < this.size; c++) {
      const segments = [];
      let segStart = null;
      for (let r = 0; r < this.size; r++) {
        if (this.activeMask[r][c]) {
          if (segStart === null) segStart = r;
        } else if (segStart !== null) {
          segments.push({ top: segStart, bottom: r - 1 });
          segStart = null;
        }
      }
      if (segStart !== null) segments.push({ top: segStart, bottom: this.size - 1 });
      this.columnSegments[c] = segments;
    }
  },

  onResize() {
    if (!this.gridEl || !this.level) return;
    this.measure();
    this.layoutAll();
    this.positionTutorialArrow();
  },

  measure() {
    // Считаем точный размер поля из реально доступного места в
    // .board-wrap, а не по приблизительным vw/vh-формулам в CSS —
    // так поле максимально заполняет экран на любом устройстве и
    // никогда не обрезается снизу под HUD разной высоты.
    const wrap = this.gridEl.parentElement;
    const style = getComputedStyle(wrap);
    const available = Math.min(
      wrap.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
      wrap.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
    );
    const boardSize = Math.max(1, Math.min(available, 560));
    this.gridEl.style.width = boardSize + 'px';
    this.gridEl.style.height = boardSize + 'px';
    this.cellSize = boardSize / this.size;
    this.gridEl.style.backgroundSize = this.cellSize + 'px ' + this.cellSize + 'px';
  },

  /* ---------- генерация поля ---------- */

  generateSolvableBoard() {
    do {
      this.grid = [];
      for (let r = 0; r < this.size; r++) {
        const row = [];
        for (let c = 0; c < this.size; c++) {
          if (!this.activeMask[r][c]) {
            // клетка вне формы уровня — постоянно пустая, не участвует в игре
            row.push({ type: null, special: null, el: null, active: false });
            continue;
          }
          // передаём ещё не завершённую строку row отдельно, т.к. она
          // ещё не добавлена в this.grid — иначе обращение к соседям
          // слева в текущей строке упадёт с ошибкой чтения undefined
          row.push({ type: this.pickNonMatchingType(r, c, row), special: null, el: null, active: true });
        }
        this.grid.push(row);
      }
    } while (this.findMatches().length > 0 || !this.hasAnyPossibleMove());
  },

  // Подготавливает гарантированную комбинацию для первого хода урока.
  // Остальные клетки остаются случайными, а поле перегенерируется, если
  // заданный шаблон случайно создал ещё одну готовую комбинацию.
  prepareTutorialMove(levelId) {
    const lessons = {
      2: { from: [2, 3], to: [3, 3], prompt: t('tutorialRocket'), cells: [[[3, 2], 'apple'], [[3, 3], 'corn'], [[3, 4], 'apple'], [[3, 5], 'apple'], [[2, 3], 'apple']] },
      4: { from: [2, 1], to: [2, 2], prompt: t('tutorialPumpkin'), cells: [[[2, 1], 'corn'], [[2, 2], 'berry'], [[2, 3], 'corn'], [[2, 4], 'corn'], [[3, 2], 'corn'], [[4, 2], 'corn']] },
      6: { from: [5, 3], to: [5, 4], prompt: t('tutorialCombo'), specials: [[[5, 3], 'rocket-row', 'apple'], [[5, 4], 'pumpkin', 'corn']] },
      8: { from: [0, 3], to: [1, 3], prompt: t('tutorialRainbow'), cells: [[[1, 1], 'eggplant'], [[1, 2], 'eggplant'], [[1, 3], 'corn'], [[1, 4], 'eggplant'], [[1, 5], 'eggplant'], [[0, 3], 'eggplant']] },
      10: { from: [5, 3], to: [5, 4], prompt: t('tutorialRainbowCombo'), specials: [[[5, 3], 'rainbow', 'apple'], [[5, 4], 'rocket-row', 'corn']] },
      11: { from: [2, 4], to: [3, 4], prompt: t('tutorialRoots'), targets: [[2, 3]], cells: [[[2, 3], 'corn'], [[2, 4], 'berry'], [[3, 2], 'berry'], [[3, 3], 'berry'], [[3, 4], 'apple']] },
      15: { from: [2, 4], to: [3, 4], prompt: t('tutorialIce'), targets: [[3, 3]], cells: [[[2, 4], 'berry'], [[3, 2], 'berry'], [[3, 3], 'berry'], [[3, 4], 'apple']] },
      31: { from: [2, 3], to: [2, 2], prompt: t('tutorialFlowers'), targets: [[3, 2]], cells: [[[1, 2], 'apple'], [[2, 2], 'corn'], [[3, 2], 'apple'], [[2, 3], 'apple']] },
      35: { from: [1, 3], to: [2, 3], prompt: t('tutorialFlowerRoots'), targets: [[3, 2]], cells: [[[2, 1], 'berry'], [[2, 2], 'berry'], [[2, 3], 'corn'], [[1, 3], 'berry']] },
      37: { from: [2, 3], to: [3, 3], prompt: t('tutorialFlowerIce'), targets: [[3, 2], [3, 4]], cells: [[[3, 2], 'berry'], [[3, 3], 'corn'], [[3, 4], 'berry'], [[2, 3], 'berry']] },
    };
    const lesson = lessons[levelId];
    if (!lesson) return;

    let attempts = 0;
    do {
      this.generateSolvableBoard();
      (lesson.cells || []).forEach(([[r, c], type]) => { this.grid[r][c].type = type; });
      (lesson.specials || []).forEach(([[r, c], special, type]) => {
        this.grid[r][c].type = type;
        this.grid[r][c].special = special;
      });
      attempts++;
    } while (this.findMatches().length > 0 && attempts < 100);

    this.tutorialMove = {
      active: true,
      from: { row: lesson.from[0], col: lesson.from[1] },
      to: { row: lesson.to[0], col: lesson.to[1] },
      prompt: lesson.prompt,
      targets: (lesson.targets || []).map(([row, col]) => ({ row, col })),
    };
  },

  applyLevelObstacles() {
    const obstacles = this.level.obstacles || {};
    const place = (positions, kind) => (positions || []).forEach(([row, col, hits]) => {
      if (!this.inBounds(row, col) || !this.activeMask[row][col]) return;
      const cell = this.grid[row][col];
      if (cell.special) return;
      if (kind === 'cage') { cell.cageHits = Math.max(1, hits || 2); cell.rootMaxHits = cell.cageHits; }
      if (kind === 'ice') cell.iceHits = 1;
    });
    place(obstacles.cages, 'cage');
    place(obstacles.ice, 'ice');
  },

  isCaged(cell) { return Boolean(cell && cell.cageHits > 0); },
  matchTypeAt(row, col) { const cell = this.grid[row][col]; return this.isCaged(cell) ? null : cell.type; },
  isFrozen(cell) { return Boolean(cell && cell.iceHits > 0); },
  isImmobile(cell) { return this.isCaged(cell) || this.isFrozen(cell); },
  showTutorialMove() {
    if (!this.tutorialMove || !this.tutorialMove.active) return;
    const hint = $('tutorial-hint');
    hint.textContent = this.tutorialMove.prompt;
    hint.classList.remove('hidden');
    this.gridEl.classList.add('tutorial-lock');
    [this.tutorialMove.from, this.tutorialMove.to, ...(this.tutorialMove.targets || [])].forEach(({ row, col }) => {
      this.grid[row][col].el.classList.add('tutorial-highlight');
    });
    this.tutorialArrowEl = document.createElement('div');
    this.tutorialArrowEl.className = 'tutorial-swipe-arrow';
    this.tutorialArrowEl.setAttribute('aria-hidden', 'true');
    this.gridEl.appendChild(this.tutorialArrowEl);
    this.measure();
    this.layoutAll();
    this.positionTutorialArrow();
  },

  positionTutorialArrow() {
    if (!this.tutorialArrowEl || !this.tutorialMove || !this.tutorialMove.active) return;
    const { from, to } = this.tutorialMove;
    const x = (from.col + to.col + 1) * this.cellSize / 2;
    const y = (from.row + to.row + 1) * this.cellSize / 2;
    const direction = from.row === to.row ? (to.col > from.col ? '→' : '←') : (to.row > from.row ? '↓' : '↑');
    this.tutorialArrowEl.textContent = direction;
    this.tutorialArrowEl.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  },

  finishTutorialMove() {
    if (!this.tutorialMove || !this.tutorialMove.active) return;
    this.tutorialMove.active = false;
    this.gridEl.classList.remove('tutorial-lock');
    this.gridEl.querySelectorAll('.tutorial-highlight').forEach((el) => el.classList.remove('tutorial-highlight'));
    if (this.tutorialArrowEl) this.tutorialArrowEl.remove();
    this.tutorialArrowEl = null;
    $('tutorial-hint').classList.add('hidden');
  },

  isTutorialPair(a, b) {
    if (!this.tutorialMove || !this.tutorialMove.active) return true;
    const { from, to } = this.tutorialMove;
    return (a.row === from.row && a.col === from.col && b.row === to.row && b.col === to.col) ||
      (b.row === from.row && b.col === from.col && a.row === to.row && a.col === to.col);
  },

  // Урок открытия предмета: подсвечиваем кнопку и подходящую клетку,
  // пока игрок не применит предмет. После победы урок больше не нужен,
  // а после поражения или выхода он повторится при следующем запуске.
  showBoosterTutorial(level) {
    if (!level || level.mode === 'endless') return;
    if (Number(progress.bestStars?.[level.id]) > 0) return;
    const id = BOOSTER_IDS.find((boosterId) => boosterUnlockLevel(boosterId) === level.id);
    if (!id || !isBoosterUnlocked(id) || this.tutorialMove?.active) return;
    if ((Number(this.boosterCharges?.[id]) || 0) <= 0) {
      this.boosterCharges[id] = 1;
      this.renderBoosters();
    }
    const cell = this.boosterTutorialTarget(id);
    this.boosterTutorial = { id, phase: 'pick', cell };
    $('booster-' + id)?.classList.add('booster-tutorial');
    this.gridEl.classList.add('tutorial-lock');
    const hint = $('tutorial-hint');
    hint.textContent = t(BOOSTER_TUTORIAL_KEYS[id]);
    hint.classList.remove('hidden');
    if (cell) {
      const targetEl = this.grid[cell.row][cell.col].el;
      targetEl?.classList.add('tutorial-highlight');
      if (targetEl) {
        const pointer = document.createElement('div');
        pointer.className = 'tutorial-target-pointer';
        pointer.textContent = '▼';
        pointer.setAttribute('aria-hidden', 'true');
        targetEl.appendChild(pointer);
      }
    }
  },

  boosterTutorialTarget(id) {
    const middle = (this.size - 1) / 2;
    const distance = (row, col) => (row - middle) ** 2 + (col - middle) ** 2;
    const candidates = [];
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        const cell = this.grid[row][col];
        if (!cell.active) continue;
        if (id === 'watering') {
          const key = row + '_' + col;
          if (!this.flowerbeds?.has(key) || this.bloomedBeds.has(key) || this.isImmobile(cell)) continue;
        } else if (id !== 'hammer' && this.isImmobile(cell)) {
          // Молот специально учит бить по корням и льду, остальным нужна обычная клетка.
          continue;
        }
        candidates.push({
          row,
          col,
          demonstrates: id === 'hammer' && this.hasObstacleAround(row, col),
          distance: distance(row, col),
        });
      }
    }
    // Цель ближе к центру: у края подсветку срезает рамка поля.
    candidates.sort((a, b) => Number(b.demonstrates) - Number(a.demonstrates) || a.distance - b.distance);
    return candidates.length ? { row: candidates[0].row, col: candidates[0].col } : null;
  },

  hasObstacleAround(row, col) {
    for (let r = row - 1; r <= row + 1; r++) {
      for (let c = col - 1; c <= col + 1; c++) {
        if (!this.inBounds(r, c)) continue;
        const cell = this.grid[r][c];
        if (this.isCaged(cell) || this.isFrozen(cell)) return true;
      }
    }
    return false;
  },

  finishBoosterTutorial(id) {
    if (!this.boosterTutorial || this.boosterTutorial.id !== id) return;
    const { cell } = this.boosterTutorial;
    if (cell) this.grid[cell.row]?.[cell.col]?.el?.classList.remove('tutorial-highlight');
    this.gridEl.querySelectorAll('.tutorial-target-pointer').forEach((el) => el.remove());
    this.gridEl.classList.remove('tutorial-lock');
    $('booster-' + id)?.classList.remove('booster-tutorial');
    this.boosterTutorial = null;
    $('tutorial-hint').classList.add('hidden');
    showToast(t('boosterUnlocked', { name: boosterName(id) }), 2200);
  },

  // Выбирает случайный элемент, который не создаст сразу готовую
  // комбинацию из 3+ в момент старта уровня.
  pickNonMatchingType(r, c, currentRow) {
    let type;
    let guard = 0;
    do {
      type = randomGem();
    } while (guard < 20 && this.wouldMatchAt(r, c, type, currentRow));
    return type;
  },

  wouldMatchAt(r, c, type, currentRow) {
    // проверка горизонтали (два элемента слева в строящейся строке)
    if (c >= 2 &&
        currentRow[c - 1] && currentRow[c - 1].type === type &&
        currentRow[c - 2] && currentRow[c - 2].type === type) return true;
    // проверка вертикали (два элемента сверху, строки уже готовы)
    if (r >= 2 &&
        this.grid[r - 1][c] && this.grid[r - 1][c].type === type &&
        this.grid[r - 2][c] && this.grid[r - 2][c].type === type) return true;
    return false;
  },

  /* ---------- рендер ---------- */

  renderFlowerbeds() {
    this.flowerEls = [];
    for (const key of this.flowerbeds || []) {
      const [row,col] = key.split('_').map(Number);
      const el = document.createElement('div');
      el.className = 'flowerbed' + (this.bloomedBeds.has(key) ? ' bloomed' : '');
      el.textContent = this.bloomedBeds.has(key) ? '✓' : '✿';
      el.setAttribute('aria-hidden', 'true');
      this.gridEl.appendChild(el);
      this.flowerEls.push({el,row,col,key});
    }
    this.layoutFlowerbeds();
    this.updateFlowerbeds();
  },
  updateFlowerbeds() {
    (this.flowerEls || []).forEach(({el,row,col,key}) => {
      const done = this.bloomedBeds.has(key);
      const blocked = !done && this.isImmobile(this.grid[row]?.[col]);
      el.classList.toggle('blocked', blocked);
      el.textContent = done ? '✓' : blocked ? '🔒' : '✿';
    });
  },
  layoutFlowerbeds() {
    (this.flowerEls || []).forEach(({el,row,col}) => {
      el.style.width = this.cellSize + 'px'; el.style.height = this.cellSize + 'px';
      el.style.transform = 'translate(' + col*this.cellSize + 'px, ' + row*this.cellSize + 'px)';
    });
  },
  growFlowers(positions) {
    const gathered = [];
    positions.forEach(({row,col}) => {
      const key = row + '_' + col;
      if (!this.flowerbeds?.has(key) || this.bloomedBeds.has(key)) return;
      this.bloomedBeds.add(key);
      this.flowersGrown++;
      gathered.push({type: 'flower', row, col});
      const bed = this.flowerEls?.find(b => b.key === key);
      bed?.el.classList.add('bloomed');
      if (bed) {
        bed.el.classList.remove('blocked');
        bed.el.textContent = '✓';
        const burst = document.createElement('div');
        burst.className = 'flower-collected';
        burst.textContent = '+1 ✿';
        burst.setAttribute('aria-hidden', 'true');
        burst.style.left = ((col + .5) * this.cellSize) + 'px';
        burst.style.top = ((row + .5) * this.cellSize) + 'px';
        this.gridEl.appendChild(burst);
        setTimeout(() => burst.remove(), 1100);
      }
    });
    return gathered;
  },
  renderAll() {
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        const cell = this.grid[r][c];
        if (!cell.active) continue; // вне формы поля — тайл не нужен
        cell.el = this.createTileEl(cell, r, c);
        this.updateTileVisual(cell);
        this.gridEl.appendChild(cell.el);
      }
    }
  },

  // Клетки вне формы уровня рисуются как декоративные "лунки" в почве —
  // так форма поля читается визуально, а не выглядит как обрезанный баг.
  renderShapeDecor() {
    this.holeEls = [];
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        if (this.activeMask[r][c]) continue;
        const hole = document.createElement('div');
        hole.className = 'cell-hole';
        this.gridEl.appendChild(hole);
        this.holeEls.push({ el: hole, row: r, col: c });
      }
    }
    this.layoutHoles();
  },

  layoutHoles() {
    const size = this.cellSize;
    this.holeEls.forEach(({ el, row, col }) => {
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.transform = `translate(${col * size}px, ${row * size}px)`;
    });
  },

  createTileEl(cell, r, c) {
    const el = document.createElement('div');
    el.className = 'gem';
    el.dataset.row = r;
    el.dataset.col = c;
    el.dataset.type = cell.type;
    el.setAttribute('role', 'button');
    el.tabIndex = 0;
    const inner = document.createElement('div');
    inner.className = 'gem-inner';
    // сам фрукт рисуется через CSS background-image по data-type
    // (см. .gem[data-type="..."] .gem-inner в style.css); textContent
    // тут не нужен для обычных клеток — только для иконки ракеты.
    el.appendChild(inner);
    this.placeTile(el, r, c, false);
    return el;
  },

  placeTile(el, r, c, animate = true) {
    const size = this.cellSize;
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    if (!animate) {
      const prevTransition = el.style.transition;
      el.style.transition = 'none';
      el.style.transform = `translate(${c * size}px, ${r * size}px)`;
      // форсируем перерасчёт стилей, чтобы следующая анимация сработала
      void el.offsetHeight;
      el.style.transition = prevTransition || '';
    } else {
      el.style.transform = `translate(${c * size}px, ${r * size}px)`;
    }
  },

  layoutAll() {
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        const cell = this.grid[r][c];
        if (cell.el) this.placeTile(cell.el, r, c, false);
      }
    }
    this.layoutHoles();
    this.layoutFlowerbeds();
  },

  updateTileVisual(cell) {
    cell.el.setAttribute('aria-label', cellAriaLabel(cell));
    cell.el.dataset.type = cell.type;
    this.updateObstacleVisual(cell);

    const inner = cell.el.querySelector('.gem-inner');
    cell.el.classList.remove('rocket-row', 'rocket-col', 'pumpkin', 'rainbow');
    cell.el.classList.toggle('special-colorized', Boolean(cell.special && cell.special !== 'rainbow'));
    if (cell.special) {
      cell.el.classList.add(cell.special);
      const rocket = document.createElement('img');
      rocket.className = 'special-gem-icon';
      rocket.src = SPECIAL_IMAGES[cell.special];
      rocket.alt = '';
      rocket.setAttribute('aria-hidden', 'true');
      rocket.draggable = false;
      const colorDot = document.createElement('span');
      colorDot.className = 'special-color-dot';
      colorDot.setAttribute('aria-hidden', 'true');
      inner.replaceChildren(rocket, colorDot);
    } else {
      // обычный фрукт рисуется CSS background-image по data-type —
      // внутреннее содержимое очищаем (могла остаться иконка ракеты)
      inner.innerHTML = '';
    }
  },

  updateObstacleVisual(cell) {
    const el = cell.el;
    if (!el) return;
    const cage = this.isCaged(cell);
    const ice = this.isFrozen(cell);
    el.classList.toggle('root-bound', cage);
    el.classList.toggle('frozen', ice);
    el.classList.toggle('roots-worn', cage && cell.cageHits < (cell.rootMaxHits || 2));
    el.classList.toggle('roots-weakened', cage && cell.cageHits <= 1);
    let overlay = el.querySelector('.obstacle-overlay');
    const kind = cage ? 'roots' : (ice ? 'ice' : null);
    if (!kind) {
      if (overlay) overlay.remove();
      return;
    }
    if (!overlay || overlay.dataset.obstacle !== kind) {
      if (overlay) overlay.remove();
      overlay = document.createElement('div');
      overlay.className = `obstacle-overlay ${kind}-overlay`;
      overlay.dataset.obstacle = kind;
      overlay.setAttribute('aria-hidden', 'true');
      if (kind === 'roots') {
        const art = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        art.setAttribute('viewBox', '0 0 100 100');
        art.setAttribute('class', 'roots-art');
        art.setAttribute('aria-hidden', 'true');
        const branches = 'M17 -4 C4 12 34 20 17 34 S38 52 19 67 S34 87 21 104 M78 -4 C95 13 64 22 82 37 S60 53 81 69 S63 88 79 104 M8 22 C32 10 51 32 92 19 M6 79 C33 60 60 91 94 72';
        art.innerHTML = '<path class="root-shadow" d="' + branches + '"/><path class="root-main" d="' + branches + '"/><path class="root-highlight" d="' + branches + '"/><path class="root-tendril" d="M17 34 C5 28 6 17 10 13 M82 37 C94 32 94 25 90 21 M19 67 C8 64 5 57 8 52 M81 69 C93 66 96 58 92 53"/>';
        overlay.appendChild(art);
        const count = document.createElement('span');
        count.className = 'root-hit-count';
        overlay.appendChild(count);
      } else {
        const snow = document.createElement('span');
        snow.className = 'ice-crystal';
        snow.textContent = '❄';
        overlay.appendChild(snow);
      }
      el.appendChild(overlay);
    }
    if (cage) overlay.querySelector('.root-hit-count').textContent = String(cell.cageHits);
  },
  /* ---------- ввод: клик/тап и свайп ---------- */

  bindInput() {
    // снимаем предыдущие обработчики (на случай повторного старта уровня)
    const grid = this.gridEl;
    const clone = grid.cloneNode(true);
    grid.parentNode.replaceChild(clone, grid);
    this.gridEl = clone;
    // важно: после cloneNode ссылки cell.el устарели, поэтому
    // перерисовываем поле заново на новом контейнере
    this.gridEl.innerHTML = '';
    this.renderShapeDecor();
    this.renderFlowerbeds();
    this.renderAll();

    this.gridEl.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    this.gridEl.addEventListener('pointermove', (e) => this.onPointerMove(e));
    this.gridEl.addEventListener('pointerup', (e) => this.onPointerUp(e));
    this.gridEl.addEventListener('pointercancel', () => { this.pointer = null; this.clearPressed(); });
    this.gridEl.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.boosterMode) {
        e.preventDefault();
        this.setBoosterMode(null);
        showToast(t('boosterCancel'));
        return;
      }
      const cell = this.cellFromEvent(e);
      if (!cell || this.busy) return;
      this.resetIdleHint();
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.handleTap(cell); return; }
      const delta = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
      if (!delta) return;
      e.preventDefault();
      const target = { row: cell.row + delta[0], col: cell.col + delta[1] };
      if (this.inBounds(target.row, target.col) && this.grid[target.row][target.col].active) this.grid[target.row][target.col].el.focus();
    });
  },

  cellFromEvent(e) {
    const tile = e.target.closest('.gem');
    if (!tile) return null;
    return { row: parseInt(tile.dataset.row, 10), col: parseInt(tile.dataset.col, 10) };
  },

  onPointerDown(e) {
    if (this.busy) return;
    if (this.boosterTutorial && !this.boosterMode) return;
    const cell = this.cellFromEvent(e);
    if (!cell) return;
    this.resetIdleHint();
    if (this.boosterMode) {
      this.pointer = { startX: e.clientX, startY: e.clientY, cell, moved: false, booster: true };
      this.gridEl.setPointerCapture(e.pointerId);
      this.highlightBoosterPreview(cell);
      return;
    }
    if (this.isImmobile(this.grid[cell.row][cell.col])) return;
    this.pointer = { startX: e.clientX, startY: e.clientY, cell, moved: false };
    this.gridEl.setPointerCapture(e.pointerId);
    // мгновенный тактильный отклик — лёгкое "нажатие" под пальцем/курсором
    const cellData = this.grid[cell.row][cell.col];
    if (cellData.el) cellData.el.classList.add('pressed');
  },

  onPointerMove(e) {
    if (this.busy) return;
    if (this.boosterMode) {
      const cell = this.cellFromEvent(e);
      if (cell) this.highlightBoosterPreview(cell);
      return;
    }
    if (!this.pointer) return;
    const dx = e.clientX - this.pointer.startX;
    const dy = e.clientY - this.pointer.startY;
    const threshold = Math.max(18, this.cellSize * 0.25);
    if (!this.pointer.moved && (Math.abs(dx) > threshold || Math.abs(dy) > threshold)) {
      this.pointer.moved = true;
      this.clearPressed();
      let target;
      if (Math.abs(dx) > Math.abs(dy)) {
        target = { row: this.pointer.cell.row, col: this.pointer.cell.col + (dx > 0 ? 1 : -1) };
      } else {
        target = { row: this.pointer.cell.row + (dy > 0 ? 1 : -1), col: this.pointer.cell.col };
      }
      this.trySwap(this.pointer.cell, target);
      this.pointer = null;
    }
  },

  onPointerUp(e) {
    this.clearPressed();
    if (this.busy) return;
    if (this.boosterMode) {
      const cell = this.pointer?.cell;
      this.pointer = null;
      if (cell) this.useBoosterAt(this.boosterMode, cell);
      return;
    }
    if (!this.pointer) return;
    if (!this.pointer.moved) {
      this.handleTap(this.pointer.cell);
    }
    this.pointer = null;
  },

  clearPressed() {
    const pressed = this.gridEl.querySelectorAll('.gem.pressed');
    pressed.forEach((el) => el.classList.remove('pressed'));
  },

  handleTap(cell) {
    this.resetIdleHint();
    if (this.boosterMode) {
      if (!this.busy) this.useBoosterAt(this.boosterMode, cell);
      return;
    }
    if (this.boosterTutorial) return;
    if (this.tutorialMove && this.tutorialMove.active &&
        ![this.tutorialMove.from, this.tutorialMove.to].some((pos) => pos.row === cell.row && pos.col === cell.col)) return;
    if (this.isImmobile(this.grid[cell.row][cell.col])) {
      this.clearSelection();
      Sound.play('invalid');
      return;
    }
    if (!this.selected) {
      this.selected = cell;
      this.grid[cell.row][cell.col].el.classList.add('selected');
      Sound.play('tap');
      return;
    }
    if (this.selected.row === cell.row && this.selected.col === cell.col) {
      this.clearSelection();
      return;
    }
    const isAdjacent = this.areAdjacent(this.selected, cell);
    const prevSelected = this.selected;
    this.clearSelection();
    if (isAdjacent) {
      this.trySwap(prevSelected, cell);
    } else {
      // выбрали другую (не соседнюю) ячейку — переносим выбор на неё
      this.selected = cell;
      this.grid[cell.row][cell.col].el.classList.add('selected');
    }
  },

  clearSelection() {
    if (this.selected) {
      const c = this.grid[this.selected.row][this.selected.col];
      if (c && c.el) c.el.classList.remove('selected');
    }
    this.selected = null;
  },

  boosterTargets(id, cell) {
    if (!cell || !this.inBounds(cell.row, cell.col)) return [];
    const center = this.grid[cell.row][cell.col];
    if (id === 'watering') {
      const key = cell.row + '_' + cell.col;
      if (!this.flowerbeds?.has(key) || this.bloomedBeds.has(key) || this.isImmobile(center)) return [];
      return [{ row: cell.row, col: cell.col }];
    }
    if (id === 'shovel') return center.active ? [{ row: cell.row, col: cell.col }] : [];
    if (id === 'rake') {
      const cells = new Map();
      for (let c = 0; c < this.size; c++) {
        if (this.grid[cell.row][c].active) cells.set(cell.row + '_' + c, { row: cell.row, col: c });
      }
      for (let r = 0; r < this.size; r++) {
        if (this.grid[r][cell.col].active) cells.set(r + '_' + cell.col, { row: r, col: cell.col });
      }
      return [...cells.values()];
    }
    if (id === 'hammer') {
      const cells = [];
      for (let r = cell.row - 1; r <= cell.row + 1; r++) {
        for (let c = cell.col - 1; c <= cell.col + 1; c++) {
          if (this.inBounds(r, c) && this.grid[r][c].active) cells.push({ row: r, col: c });
        }
      }
      return cells;
    }
    return [];
  },

  clearBoosterPreview() {
    this.gridEl?.querySelectorAll('.gem.booster-target').forEach((el) => el.classList.remove('booster-target'));
  },

  highlightBoosterPreview(cell) {
    this.clearBoosterPreview();
    if (!this.boosterMode) return;
    this.boosterTargets(this.boosterMode, cell).forEach(({ row, col }) => {
      this.grid[row]?.[col]?.el?.classList.add('booster-target');
    });
  },

  setBoosterMode(id) {
    this.boosterMode = id;
    if (this.boosterTutorial && !id) {
      this.boosterTutorial.phase = 'pick';
      const hint = $('tutorial-hint');
      if (hint) {
        hint.textContent = t(BOOSTER_TUTORIAL_KEYS[this.boosterTutorial.id]);
        hint.classList.remove('hidden');
      }
    }
    this.clearSelection();
    this.clearBoosterPreview();
    this.gridEl?.classList.toggle('booster-targeting', Boolean(id));
    this.renderBoosters();
  },

  toggleBooster(id) {
    if (this.busy) { showToast(t('boosterWait')); return; }
    if (this.outcome) return;
    if (!isBoosterUnlocked(id)) return;
    if (this.tutorialMove?.active) { showToast(t('boosterTutorial')); return; }
    if (this.boosterTutorial && this.boosterTutorial.id !== id) {
      showToast(t('boosterTutorialWrong'));
      return;
    }
    if ((Number(this.boosterCharges?.[id]) || 0) <= 0) {
      Sound.play('invalid');
      showToast(t('boosterEmpty'));
      return;
    }
    if (this.boosterMode === id) {
      if (this.boosterTutorial) return;
      this.setBoosterMode(null);
      showToast(t('boosterCancel'));
      return;
    }
    Sound.play('tap');
    this.setBoosterMode(id);
    if (this.boosterTutorial) {
      this.boosterTutorial.phase = 'target';
      $('tutorial-hint').textContent = t('boosterTutorialPickCell');
    }
    showToast(t('boosterSelect', { name: boosterName(id) }), 1800);
  },

  consumeBooster(id) {
    this.boosterCharges[id] = Math.max(0, (Number(this.boosterCharges[id]) || 0) - 1);
    if (this.level.mode !== 'endless') {
      progress.boosters[id] = Math.max(0, (Number(progress.boosters[id]) || 0) - 1);
      saveProgress(progress);
    }
    this.renderBoosters();
  },

  async useBoosterAt(id, cell) {
    if (!id || this.busy || this.outcome) return;
    if (this.tutorialMove?.active) {
      showToast(t('boosterTutorial'));
      this.setBoosterMode(null);
      return;
    }
    if (this.boosterTutorial && this.boosterTutorial.id !== id) {
      showToast(t('boosterTutorialWrong'));
      this.setBoosterMode(null);
      return;
    }
    if ((Number(this.boosterCharges?.[id]) || 0) <= 0) {
      this.setBoosterMode(null);
      showToast(t('boosterEmpty'));
      return;
    }
    const targets = this.boosterTargets(id, cell);
    if (!targets.length) {
      Sound.play('invalid');
      showToast(t(id === 'watering' ? 'boosterFlowerOnly' : 'boosterInvalid'));
      return;
    }

    this.busy = true;
    this.finishBoosterTutorial(id);
    this.setBoosterMode(null);
    this.consumeBooster(id);

    if (id === 'watering') {
      const grown = this.growFlowers(targets);
      this.animateGoalItems(grown);
      this.renderHud();
      Sound.play('match');
      this.busy = false;
      const check = this.afterMoveChecks();
      if (check && typeof check.then === 'function') await check;
      return;
    }

    const result = {
      clearSet: new Map(), matchedCells: [], countedCells: [], specialsToCreate: [],
      firedSpecials: [], cageHitsToDamage: [], iceHitsToDamage: [],
    };
    targets.forEach(({ row, col }) => {
      const target = this.grid[row][col];
      if (!target.active) return;
      if (this.isCaged(target)) {
        result.cageHitsToDamage.push({ row, col });
      } else if (this.isFrozen(target)) {
        result.iceHitsToDamage.push({ row, col });
      } else {
        result.clearSet.set(row + '_' + col, { row, col });
        result.countedCells.push({ row, col, type: target.type });
      }
    });

    this.applyObstacleHits(result);
    this.animateGoalItems([
      ...result.countedCells.map(({ row, col, type }) => ({ type: 'collect', gem: type, row, col })),
      ...result.cageHitsToDamage.filter((pos) => this.grid[pos.row][pos.col].cageHits === 0)
        .map((pos) => ({ type: 'cage', ...pos })),
      ...result.iceHitsToDamage.map((pos) => ({ type: 'ice', ...pos })),
    ]);
    const gained = this.addScore(result.countedCells, 1);
    this.showScorePopup(result.countedCells, gained, 1);
    if (result.clearSet.size) {
      await this.playClearAnimation(result.clearSet);
      this.registerClearedGems(result.countedCells, 1);
      await this.collapseAndRefill(result.clearSet, []);
      await delay(SETTLE_MS);
      // Упавшие фишки могут собрать новое совпадение — доигрываем каскад,
      // иначе на поле останется готовая тройка, которую никто не уберёт.
      await this.resolveCascade(null);
    }
    this.renderHud();
    this.busy = false;
    if (this.level.mode === 'endless') Endless.save();
    const check = this.afterMoveChecks();
    if (check && typeof check.then === 'function') await check;
  },

  areAdjacent(a, b) {
    const dr = Math.abs(a.row - b.row);
    const dc = Math.abs(a.col - b.col);
    return (dr + dc) === 1;
  },

  inBounds(r, c) { return r >= 0 && r < this.size && c >= 0 && c < this.size; },

  /* ---------- обмен элементов ---------- */

  // Ждём анимации, но не бесконечно: в свёрнутой вкладке или при заблокированном
  // экране телефона шкала времени стоит, и animation.finished может не прийти.
  async waitForAnimations(animations, fallbackMs) {
    await Promise.race([
      Promise.all(animations.map(animation => animation.finished.catch(() => {}))),
      delay(Math.max(Number(fallbackMs) || 0, 400) * 3),
    ]);
  },

  async waitForTileMotion(elements, fallbackMs) {
    // Reading animations flushes pending styles. A timer alone can release input
    // one frame before the browser has actually finished moving the tiles.
    if (elements.some(el => typeof el.getAnimations !== 'function')) {
      await delay(fallbackMs);
      return;
    }
    const animations = elements.flatMap(el => el.getAnimations())
      .filter(animation => animation.transitionProperty === 'transform');
    await this.waitForAnimations(animations, fallbackMs);
  },

  async waitForEffects(names, fallbackMs) {
    if (typeof this.gridEl.getAnimations !== 'function') {
      await delay(fallbackMs);
      return;
    }
    // Wait for the rendered effect, including a delayed first frame on phones.
    // Decorative loops (for example a rocket's idle pulse) must not block play.
    const animations = this.gridEl.getAnimations({ subtree: true })
      .filter(animation => names.includes(animation.animationName));
    await this.waitForAnimations(animations, fallbackMs);
  },

  async trySwap(a, b) {
    if (this.boosterTutorial) return;
    if (!this.inBounds(b.row, b.col) || !this.inBounds(a.row, a.col)) return;
    if (!this.areAdjacent(a, b)) return;
    if (!this.grid[a.row][a.col].active || !this.grid[b.row][b.col].active) return;
    if (this.isImmobile(this.grid[a.row][a.col]) || this.isImmobile(this.grid[b.row][b.col])) return;
    if (this.busy) return;
    if (!this.isTutorialPair(a, b)) return;
    this.busy = true;

    const cellA = this.grid[a.row][a.col];
    const cellB = this.grid[b.row][b.col];

    this.swapData(a, b);
    Sound.play('swap');
    this.placeTile(cellA.el, b.row, b.col, true);
    this.placeTile(cellB.el, a.row, a.col, true);
    await this.waitForTileMotion([cellA.el, cellB.el], MOVE_MS);

    // Радужный цветок работает как цветовая бомба: обмен задаёт цвет,
    // который нужно убрать. Остальные спецфишки по-прежнему требуют матч.
    let forcedAction = null;
    if (cellA.special && cellB.special) {
      forcedAction = {
        kind: 'combo',
        first: { row: b.row, col: b.col, special: cellA.special, type: cellA.type },
        second: { row: a.row, col: a.col, special: cellB.special, type: cellB.type },
      };
    } else if (cellA.special === 'rainbow') {
      forcedAction = { kind: 'rainbow', row: b.row, col: b.col, targetType: cellB.type };
    } else if (cellB.special === 'rainbow') {
      forcedAction = { kind: 'rainbow', row: a.row, col: a.col, targetType: cellA.type };
    }

    // Спецфишка срабатывает и от свайпа: ракету или тыкву можно поменять
    // с обычной фишкой, даже если тройка при этом не собирается.
    // Радужный цветок работает так же, но забирает цвет второй фишки.
    const matches = this.findMatches();
    if (matches.length === 0 && !forcedAction) forcedAction = this.swipeActivation(cellA, cellB, b, a);
    if (matches.length === 0 && !forcedAction) {
      // нет комбинации — возвращаем элементы обратно
      Sound.play('invalid');
      await delay(SETTLE_MS);
      this.swapData(a, b);
      this.placeTile(cellA.el, a.row, a.col, true);
      this.placeTile(cellB.el, b.row, b.col, true);
      await this.waitForTileMotion([cellA.el, cellB.el], MOVE_MS);
      this.busy = false;
      return;
    }

    this.finishTutorialMove();
    this.spendMove();
    await this.resolveCascade(b, 1, forcedAction); // b — позиция, куда пришёл двигавшийся элемент
    this.busy = false;
    this.afterMoveChecks();
  },

  // Свайп спецфишки с обычной фишкой запускает её без троек.
  // Позиции уже после обмена: cellA лежит в posA, cellB — в posB.
  swipeActivation(cellA, cellB, posA, posB) {
    const fires = (cell) => cell.special === 'rocket-row' || cell.special === 'rocket-col' || cell.special === 'pumpkin';
    if (fires(cellA) && !cellB.special) {
      return { kind: 'special', row: posA.row, col: posA.col, special: cellA.special };
    }
    if (fires(cellB) && !cellA.special) {
      return { kind: 'special', row: posB.row, col: posB.col, special: cellB.special };
    }
    return null;
  },

  swapData(a, b) {
    const tmp = this.grid[a.row][a.col];
    this.grid[a.row][a.col] = this.grid[b.row][b.col];
    this.grid[b.row][b.col] = tmp;
    this.grid[a.row][a.col].el.dataset.row = a.row;
    this.grid[a.row][a.col].el.dataset.col = a.col;
    this.grid[b.row][b.col].el.dataset.row = b.row;
    this.grid[b.row][b.col].el.dataset.col = b.col;
  },

  spendMove() {
    this.moves = Math.max(0, this.moves - 1);
    this.renderHud();
  },

  /* ---------- поиск комбинаций ---------- */

  // Возвращает список "пробегов" (runs) одинаковых элементов длиной >= 3,
  // отдельно по горизонтали и вертикали.
  findMatches() {
    const runs = [];

    // горизонтальные пробеги
    for (let r = 0; r < this.size; r++) {
      let runStart = 0;
      for (let c = 1; c <= this.size; c++) {
        const prevType = this.matchTypeAt(r, c - 1);
        const curType = c < this.size ? this.matchTypeAt(r, c) : null;
        if (curType !== prevType) {
          const len = c - runStart;
          // prevType !== null — клетки вне формы поля (дыры) никогда не
          // формируют "комбинацию", даже если их несколько подряд
          if (len >= 3 && prevType !== null) {
            const cells = [];
            for (let k = runStart; k < c; k++) cells.push({ row: r, col: k });
            runs.push({ cells, type: prevType, orientation: 'h', length: len });
          }
          runStart = c;
        }
      }
    }

    // вертикальные пробеги
    for (let c = 0; c < this.size; c++) {
      let runStart = 0;
      for (let r = 1; r <= this.size; r++) {
        const prevType = this.matchTypeAt(r - 1, c);
        const curType = r < this.size ? this.matchTypeAt(r, c) : null;
        if (curType !== prevType) {
          const len = r - runStart;
          if (len >= 3 && prevType !== null) {
            const cells = [];
            for (let k = runStart; k < r; k++) cells.push({ row: k, col: c });
            runs.push({ cells, type: prevType, orientation: 'v', length: len });
          }
          runStart = r;
        }
      }
    }

    return runs;
  },

  /* ---------- разрешение комбинаций (с каскадами) ---------- */

  async resolveCascade(swapAnchor, startingCascadeLevel = 1, forcedAction = null) {
    let cascadeLevel = startingCascadeLevel;
    let firstPass = true;

    while (true) {
      const runs = this.findMatches();
      if (runs.length === 0 && !forcedAction) break;

      const specialCombo = firstPass && forcedAction && forcedAction.kind === 'combo';
      const result = this.buildClearPlan(runs, firstPass ? swapAnchor : null, firstPass ? forcedAction : null);
      forcedAction = null;
      firstPass = false;

      // Автоматическая цепочка (не первый ход игрока) — показываем баннер
      // "КОМБО ×N" для наглядной обратной связи по каскадам.
      if (cascadeLevel >= 2) this.showComboBanner(cascadeLevel);
      if (specialCombo) {
        this.showSpecialComboBanner();
        this.shakeBoard();
      }
      await this.playMatchEffects(result, cascadeLevel);
      const flowers = this.growFlowers(result.countedCells);
      this.registerClearedGems(result.countedCells, cascadeLevel);
      this.renderHud();
      this.animateGoalItems(flowers);

      await this.collapseAndRefill(result.clearSet, result.specialsToCreate);
      await delay(SETTLE_MS);

      cascadeLevel++;
    }

    // после того как поле "успокоилось", проверяем, что есть возможный ход
    if (!this.allGoalsComplete() && this.moves > 0 && !this.hasAnyPossibleMove()) {
      showToast(t('noMoves'), 1700);
      await this.ensurePossibleMove();
    }
  },

  // Каждая спецфишка активируется, только если попала в комбинацию или
  // цепную реакцию. Свайп спецфишки сам по себе ходом не считается.
  activateSpecial(special, pos, cellsToClear, countedCells, protectedKeys, firedSpecials, targetTypeOverride = null, blastRadius = 1) {
    if (firedSpecials.some((item) => item.row === pos.row && item.col === pos.col && item.special === special)) return;
    const activation = { row: pos.row, col: pos.col, special };
    if (targetTypeOverride) activation.targetType = targetTypeOverride;
    if (special === 'pumpkin') activation.blastRadius = blastRadius;
    firedSpecials.push(activation);

    if (special === 'rocket-row') {
      for (let c = 0; c < this.size; c++) {
        if (this.activeMask[pos.row][c]) this.addToClearSet(cellsToClear, countedCells, pos.row, c, protectedKeys, firedSpecials);
      }
    } else if (special === 'rocket-col') {
      for (let r = 0; r < this.size; r++) {
        if (this.activeMask[r][pos.col]) this.addToClearSet(cellsToClear, countedCells, r, pos.col, protectedKeys, firedSpecials);
      }
    } else if (special === 'pumpkin') {
      for (let r = pos.row - blastRadius; r <= pos.row + blastRadius; r++) {
        for (let c = pos.col - blastRadius; c <= pos.col + blastRadius; c++) {
          if (this.inBounds(r, c) && this.activeMask[r][c]) {
            this.addToClearSet(cellsToClear, countedCells, r, c, protectedKeys, firedSpecials);
          }
        }
      }
    } else if (special === 'rainbow') {
      const targetType = targetTypeOverride || this.grid[pos.row][pos.col].type;
      for (let r = 0; r < this.size; r++) {
        for (let c = 0; c < this.size; c++) {
          if (this.activeMask[r][c] && this.grid[r][c].type === targetType) {
            this.addToClearSet(cellsToClear, countedCells, r, c, protectedKeys, firedSpecials);
          }
        }
      }
    }
  },

  applySpecialCombo(combo, clearSet, countedCells, countedKeys, protectedKeys, firedSpecials) {
    const firstKey = combo.first.row + '_' + combo.first.col;
    const secondKey = combo.second.row + '_' + combo.second.col;
    const comboKeys = new Set([firstKey, secondKey]);
    [combo.first, combo.second].forEach((source) => {
      const key = source.row + '_' + source.col;
      if (!countedKeys.has(key)) {
        countedKeys.add(key);
        countedCells.push({ row: source.row, col: source.col, type: source.type });
      }
      if (!clearSet.has(key)) clearSet.set(key, { row: source.row, col: source.col });
    });

    // Временно снимаем спецстатус с двух участников: их объединённый эффект
    // заменяет обычное срабатывание этих же фишек при цепной очистке.
    const sourceCells = [combo.first, combo.second].map((source) => this.grid[source.row][source.col]);
    const sourceSpecials = sourceCells.map((cell) => cell.special);
    sourceCells.forEach((cell) => { cell.special = null; });

    const first = combo.first;
    const second = combo.second;
    const hasPair = (a, b) => (first.special === a && second.special === b) || (first.special === b && second.special === a);
    const get = (special) => first.special === special ? first : second;

    if (first.special.startsWith('rocket-') && second.special.startsWith('rocket-')) {
      this.activateSpecial(first.special, first, clearSet, countedCells, protectedKeys, firedSpecials);
      this.activateSpecial(second.special, second, clearSet, countedCells, protectedKeys, firedSpecials);
    } else if (first.special === 'pumpkin' && second.special === 'pumpkin') {
      const center = { row: Math.round((first.row + second.row) / 2), col: Math.round((first.col + second.col) / 2) };
      this.activateSpecial('pumpkin', center, clearSet, countedCells, protectedKeys, firedSpecials, null, 2);
    } else if (hasPair('rainbow', 'rainbow')) {
      firedSpecials.push({ row: first.row, col: first.col, special: 'rainbow', combo: true, fullBoard: true });
      firedSpecials.push({ row: second.row, col: second.col, special: 'rainbow', combo: true, fullBoard: true });
      for (let r = 0; r < this.size; r++) {
        for (let c = 0; c < this.size; c++) {
          if (this.activeMask[r][c]) this.addToClearSet(clearSet, countedCells, r, c, protectedKeys, firedSpecials);
        }
      }
    } else if (hasPair('rainbow', 'rocket-row') || hasPair('rainbow', 'rocket-col') || hasPair('rainbow', 'pumpkin')) {
      const rainbow = get('rainbow');
      const other = first === rainbow ? second : first;
      const targetType = other.type;
      const lanes = new Set();
      for (let r = 0; r < this.size; r++) {
        for (let c = 0; c < this.size; c++) {
          if (!this.activeMask[r][c] || this.grid[r][c].type !== targetType) continue;
          if (other.special === 'pumpkin') {
            this.activateSpecial('pumpkin', { row: r, col: c }, clearSet, countedCells, protectedKeys, firedSpecials);
          } else {
            const laneKey = other.special === 'rocket-row' ? 'r' + r : 'c' + c;
            if (lanes.has(laneKey)) continue;
            lanes.add(laneKey);
            this.activateSpecial(other.special, { row: r, col: c }, clearSet, countedCells, protectedKeys, firedSpecials);
          }
        }
      }
    } else if ((first.special === 'pumpkin' && second.special.startsWith('rocket-')) ||
               (second.special === 'pumpkin' && first.special.startsWith('rocket-'))) {
      const rocket = first.special.startsWith('rocket-') ? first : second;
      const horizontal = rocket.special === 'rocket-row';
      // Крест, как в жанре: три линии вдоль ракеты и три поперёк неё.
      [-1, 0, 1].forEach((offset) => {
        const lane = (horizontal ? rocket.row : rocket.col) + offset;
        if (lane < 0 || lane >= this.size) return;
        const pos = horizontal ? { row: lane, col: rocket.col } : { row: rocket.row, col: lane };
        this.activateSpecial(rocket.special, pos, clearSet, countedCells, protectedKeys, firedSpecials);
      });
      [-1, 0, 1].forEach((offset) => {
        const lane = (horizontal ? rocket.col : rocket.row) + offset;
        if (lane < 0 || lane >= this.size) return;
        const pos = horizontal ? { row: rocket.row, col: lane } : { row: lane, col: rocket.col };
        this.activateSpecial(horizontal ? 'rocket-col' : 'rocket-row', pos, clearSet, countedCells, protectedKeys, firedSpecials);
      });
    }

    sourceCells.forEach((cell, index) => { cell.special = sourceSpecials[index]; });

    // Партнёры комбо уже использовали объединённый эффект; помечаем их,
    // чтобы обычная цепная обработка не запустила каждую фишку повторно.
    [combo.first, combo.second].forEach((source) => {
      if (!firedSpecials.some((item) => item.row === source.row && item.col === source.col)) {
        firedSpecials.push({ row: source.row, col: source.col, special: source.special, combo: true,
          fullBoard: first.special === 'rainbow' && second.special === 'rainbow' });
      }
    });
    return comboKeys;
  },

  addToClearSet(cellsToClear, countedCells, r, c, protectedKeys, firedSpecials) {
    const key = r + '_' + c;
    // клетка зарезервирована под новую ракету в этом же ходе — чужой взрыв
    // не должен её "проглатывать", иначе она станет невидимой, но останется
    // занятой в данных поля (баг с "пустой" клеткой, которая не заполняется)
    if (protectedKeys && protectedKeys.has(key)) return;
    if (cellsToClear.has(key)) return;
    const cell = this.grid[r][c];
    cellsToClear.set(key, { row: r, col: c });
    countedCells.push({ row: r, col: c, type: cell.type });
    // цепная реакция: задетая спецфишка тоже активируется.
    if (cell.special) {
      this.activateSpecial(cell.special, { row: r, col: c }, cellsToClear, countedCells, protectedKeys, firedSpecials);
    }
  },

  // positions: массив {row, col, special} — рисует луч на всю
  // строку/столбец и яркую вспышку в точке каждой сработавшей ракеты.
  drawBeamsForRockets(positions) {
    positions.forEach((pos) => {
      const beam = document.createElement('div');
      const size = this.cellSize;
      if (pos.special === 'rocket-row') {
        beam.className = 'rocket-beam horizontal';
        beam.style.left = '0px';
        beam.style.top = (pos.row * size + size * 0.32) + 'px';
        beam.style.width = (size * this.size) + 'px';
        beam.style.height = (size * 0.36) + 'px';
      } else {
        beam.className = 'rocket-beam vertical';
        beam.style.top = '0px';
        beam.style.left = (pos.col * size + size * 0.32) + 'px';
        beam.style.height = (size * this.size) + 'px';
        beam.style.width = (size * 0.36) + 'px';
      }
      this.gridEl.appendChild(beam);
      setTimeout(() => beam.remove(), 660);

      // яркая короткая вспышка в самой точке ракеты — усиливает ощущение
      // "выстрела" в момент срабатывания, отдельно от длинного луча
      const flash = document.createElement('div');
      flash.className = 'rocket-flash';
      flash.style.width = size + 'px';
      flash.style.height = size + 'px';
      flash.style.transform = `translate(${pos.col * size}px, ${pos.row * size}px)`;
      this.gridEl.appendChild(flash);
      setTimeout(() => flash.remove(), 480);
    });
  },

  // Баннер "КОМБО ×N" при автоматических цепочках комбинаций (каскадах).
  showComboBanner(level) {
    this.gridEl.querySelectorAll('.combo-banner').forEach(el => el.remove());
    const banner = document.createElement('div');
    banner.className = 'combo-banner';
    banner.textContent = t('combo') + level;
    this.gridEl.appendChild(banner);
    setTimeout(() => banner.remove(), 700);
  },

  // Комбо двух спецфишек: это не каскад, поэтому отдельный баннер без числа.
  showSpecialComboBanner() {
    this.gridEl.querySelectorAll('.combo-banner').forEach(el => el.remove());
    const banner = document.createElement('div');
    banner.className = 'combo-banner special';
    banner.textContent = t('comboSpecial');
    this.gridEl.appendChild(banner);
    setTimeout(() => banner.remove(), 900);
  },

  // Лёгкая встряска поля — усиливает ощущение мощного каскада.
  shakeBoard() {
    this.gridEl.classList.remove('shake');
    void this.gridEl.offsetWidth; // форсируем reflow, чтобы анимация могла перезапуститься
    this.gridEl.classList.add('shake');
    setTimeout(() => this.gridEl.classList.remove('shake'), 380);
  },

  // Строит план очистки, создания спецфишек и зачёта целей уровня.
  buildClearPlan(runs, swapAnchor, forcedAction = null) {
    const clearSet = new Map();
    const countedCells = [];
    const countedKeys = new Set();
    const specialsToCreate = [];
    const firedSpecials = [];
    const protectedKeys = new Set();
    const candidates = [];
    const keyOf = (cell) => cell.row + '_' + cell.col;
    const containsSwapAnchor = (cells) => !!swapAnchor && cells.some((cell) =>
      cell.row === swapAnchor.row && cell.col === swapAnchor.col);

    // 5+ в линию создаёт радужный цветок; 4 — ракету.
    runs.forEach((run) => {
      if (run.length >= 5) {
        candidates.push({ special: 'rainbow', cells: run.cells, type: run.type, priority: 4 });
      } else if (run.length === 4) {
        candidates.push({ special: run.orientation === 'h' ? 'rocket-row' : 'rocket-col', cells: run.cells, type: run.type, priority: 1 });
      }
    });

    // Пересечение горизонтальной и вертикальной серий одного цвета — тыква.
    runs.filter((run) => run.orientation === 'h').forEach((horizontal) => {
      runs.filter((run) => run.orientation === 'v' && run.type === horizontal.type).forEach((vertical) => {
        const intersection = horizontal.cells.find((h) => vertical.cells.some((v) => v.row === h.row && v.col === h.col));
        if (!intersection) return;
        const cells = [...new Map([...horizontal.cells, ...vertical.cells].map((cell) => [keyOf(cell), cell])).values()];
        const anchorOrder = [intersection, ...cells.filter((cell) => keyOf(cell) !== keyOf(intersection))];
        candidates.push({ special: 'pumpkin', cells, anchors: anchorOrder, type: horizontal.type, priority: 3 });
      });
    });

    // Приоритеты: радужный цветок, тыква, ракета. Якорь стараемся
    // поставить на фишку, которой игрок завершил ход; спецфишки не затираем.
    candidates.sort((a, b) => b.priority - a.priority || Number(containsSwapAnchor(b.cells)) - Number(containsSwapAnchor(a.cells)));
    candidates.forEach((candidate) => {
      if (candidate.cells.some((cell) => protectedKeys.has(keyOf(cell)))) return;
      const cells = candidate.anchors || candidate.cells;
      const preferred = cells.find((cell) => containsSwapAnchor([cell]));
      const middle = Math.floor(cells.length / 2);
      const ordered = preferred
        ? [preferred, ...cells.filter((cell) => cell !== preferred)]
        : [...cells.slice(middle), ...cells.slice(0, middle)];
      const anchor = ordered.find((cell) => !this.grid[cell.row][cell.col].special && !this.isImmobile(this.grid[cell.row][cell.col]) && !protectedKeys.has(keyOf(cell)));
      if (!anchor) return;
      const key = keyOf(anchor);
      protectedKeys.add(key);
      specialsToCreate.push({ row: anchor.row, col: anchor.col, special: candidate.special, type: candidate.type });
    });

    // Основной проход по всем сериям: считаем элементы для очков/целей и
    // формируем очищаемое множество. countedKeys нужен, чтобы элемент на
    // пересечении горизонтальной и вертикальной серии (L/T-образный матч)
    // не засчитывался в очки/цели дважды.
    runs.forEach((run) => {
      run.cells.forEach((cell) => {
        const key = cell.row + '_' + cell.col;
        if (!countedKeys.has(key)) {
          countedKeys.add(key);
          countedCells.push({ row: cell.row, col: cell.col, type: run.type });
        }
        if (!protectedKeys.has(key) && !clearSet.has(key)) {
          clearSet.set(key, { row: cell.row, col: cell.col });
        }
      });
    });

    let comboKeys = new Set();
    if (forcedAction && forcedAction.kind === 'rainbow') {
      const key = forcedAction.row + '_' + forcedAction.col;
      const cell = this.grid[forcedAction.row][forcedAction.col];
      if (cell.special === 'rainbow') {
        comboKeys.add(key);
        if (!countedKeys.has(key)) {
          countedKeys.add(key);
          countedCells.push({ row: forcedAction.row, col: forcedAction.col, type: cell.type });
        }
        if (!clearSet.has(key)) clearSet.set(key, { row: forcedAction.row, col: forcedAction.col });
        this.activateSpecial('rainbow', forcedAction, clearSet, countedCells, protectedKeys, firedSpecials, forcedAction.targetType);
      }
    } else if (forcedAction && forcedAction.kind === 'combo') {
      comboKeys = this.applySpecialCombo(forcedAction, clearSet, countedCells, countedKeys, protectedKeys, firedSpecials);
    } else if (forcedAction && forcedAction.kind === 'special') {
      const key = forcedAction.row + '_' + forcedAction.col;
      const cell = this.grid[forcedAction.row][forcedAction.col];
      if (cell.special === forcedAction.special) {
        comboKeys.add(key);
        if (!countedKeys.has(key)) {
          countedKeys.add(key);
          countedCells.push({ row: forcedAction.row, col: forcedAction.col, type: cell.type });
        }
        if (!clearSet.has(key)) clearSet.set(key, { row: forcedAction.row, col: forcedAction.col });
        this.activateSpecial(forcedAction.special, forcedAction, clearSet, countedCells, protectedKeys, firedSpecials);
      }
    }

    // Спецфишки, попавшие в комбинацию, запускают свои эффекты и цепочки.
    clearSet.forEach((pos) => {
      const cell = this.grid[pos.row][pos.col];
      if (cell.special && !comboKeys.has(pos.row + '_' + pos.col)) {
        this.activateSpecial(cell.special, pos, clearSet, countedCells, protectedKeys, firedSpecials);
      }
    });

    const cageHitKeys = new Set();
    const iceHitKeys = new Set();
    clearSet.forEach(({ row, col }) => {
      const cell = this.grid[row][col];
      const key = row + '_' + col;
      if (this.isCaged(cell)) cageHitKeys.add(key);
      if (this.isFrozen(cell)) iceHitKeys.add(key);
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
        const nr = row + dr, nc = col + dc;
        if (this.inBounds(nr, nc) && this.isCaged(this.grid[nr][nc])) cageHitKeys.add(nr + '_' + nc);
      });
    });
    const blockedKeys = new Set([...cageHitKeys, ...iceHitKeys]);
    blockedKeys.forEach((key) => clearSet.delete(key));
    const countedAfterObstacles = countedCells.filter((cell) => !blockedKeys.has(cell.row + '_' + cell.col));
    const specialsAfterObstacles = specialsToCreate.filter((item) => !blockedKeys.has(item.row + '_' + item.col));
    const toPositions = (keys) => Array.from(keys, (key) => {
      const [row, col] = key.split('_').map(Number);
      return { row, col };
    });
    return {
      clearSet,
      matchedCells: runs.flatMap(run => run.cells),
      countedCells: countedAfterObstacles,
      specialsToCreate: specialsAfterObstacles,
      firedSpecials,
      cageHitsToDamage: toPositions(cageHitKeys),
      iceHitsToDamage: toPositions(iceHitKeys),
    };
  },

  async playMatchEffects(result, cascadeLevel) {
    // Show the cause before the consequence: match, impact, clear, then fall.
    const preview = [...(result.matchedCells || []), ...result.firedSpecials]
      .filter(({ row, col }) => Number.isInteger(row) && Number.isInteger(col) && this.grid[row]?.[col])
      .map(({ row, col }) => this.grid[row][col].el).filter(Boolean);
    preview.forEach(el => el.classList.add('match-preview'));
    if (preview.length && typeof this.gridEl.getAnimations === 'function') await delay(MATCH_READ_MS);
    preview.forEach(el => el.classList.remove('match-preview'));
    Sound.play('match');
    const specialBonus = result.specialsToCreate.length * 100 + result.firedSpecials.length * 50;
    const firedRockets = result.firedSpecials.filter((item) => item.special === 'rocket-row' || item.special === 'rocket-col');
    if (firedRockets.length > 0) {
      Sound.play('rocketUse');
      this.drawBeamsForRockets(firedRockets);
    }
    if (result.firedSpecials.length > 0) {
      // Keep targets visible until the projectile reaches them.
      result.clearSet.forEach(({ row, col }) => this.grid[row][col].el?.classList.add('effect-target'));
      this.drawSpecialEffects(result.firedSpecials);
      await this.waitForEffects(
        ['beam-fade', 'beam-fade-vertical', 'pumpkin-burst-pop', 'rainbow-flash-pop'],
        SPECIAL_IMPACT_MS
      );
      result.clearSet.forEach(({ row, col }) => this.grid[row][col].el?.classList.remove('effect-target'));
    }
    this.applyObstacleHits(result);
    this.animateGoalItems([
      ...(result.countedCells || []).map(cell => ({ type: 'collect', gem: cell.type, row: cell.row, col: cell.col })),
      ...(result.cageHitsToDamage || []).filter(pos => this.grid[pos.row][pos.col].cageHits === 0)
        .map(pos => ({ type: 'cage', ...pos })),
      ...(result.iceHitsToDamage || []).map(pos => ({ type: 'ice', ...pos })),
    ]);
    const gained = this.addScore(result.countedCells, cascadeLevel, specialBonus);
    const variant = firedRockets.length > 0 ? 'rocket' : undefined;
    this.showScorePopup(result.countedCells, gained, cascadeLevel, variant);
    await this.playClearAnimation(result.clearSet);
    result.specialsToCreate.forEach((info) => this.turnIntoSpecial(info));
    if (result.specialsToCreate.some((item) => item.special === 'rocket-row' || item.special === 'rocket-col')) Sound.play('rocketCreate');
    if (result.specialsToCreate.length > 0) {
      this.pulseSpecialBirth(result.specialsToCreate);
      await this.waitForEffects(['rocket-birth-pulse'], SPECIAL_BIRTH_MS);
    }
  },

  drawSpecialEffects(firedSpecials) {
    const size = this.cellSize;
    firedSpecials.forEach((activation) => {
      if (activation.special === 'pumpkin') {
        const burst = document.createElement('div');
        burst.className = 'pumpkin-burst';
        const radius = activation.blastRadius || 1;
        const diameter = size * (radius * 2 + 1);
        burst.style.width = diameter + 'px';
        burst.style.height = diameter + 'px';
        burst.style.left = ((activation.col - radius) * size) + 'px';
        burst.style.top = ((activation.row - radius) * size) + 'px';
        this.gridEl.appendChild(burst);
        setTimeout(() => burst.remove(), 520);
      } else if (activation.special === 'rainbow') {
        const flash = document.createElement('div');
        flash.className = activation.fullBoard ? 'rainbow-flash all-board' : 'rainbow-flash';
        flash.style.left = activation.fullBoard ? '0px' : (activation.col * size) + 'px';
        flash.style.top = activation.fullBoard ? '0px' : (activation.row * size) + 'px';
        flash.style.width = (activation.fullBoard ? this.size : 1) * size + 'px';
        flash.style.height = (activation.fullBoard ? this.size : 1) * size + 'px';
        this.gridEl.appendChild(flash);
        setTimeout(() => flash.remove(), 576);
      }
    });
  },

  turnIntoSpecial(specialInfo) {
    const cell = this.grid[specialInfo.row][specialInfo.col];
    cell.special = specialInfo.special;
    this.updateTileVisual(cell);
    // Новый спецэлемент должен остаться видимым после матча.
    cell.el.classList.remove('matched');
  },

  // Яркая вспышка подчёркивает появление новой спецфишки.
  pulseSpecialBirth(specialsToCreate) {
    const size = this.cellSize;
    specialsToCreate.forEach(({ row, col }) => {
      // внешний div отвечает только за позицию (transform: translate),
      // внутренний — за анимацию (transform: scale). Если бы scale был
      // на том же элементе что и translate, CSS-анимация перезаписала бы
      // инлайн-позицию, и вспышка "улетела" бы в угол поля.
      const burst = document.createElement('div');
      burst.className = 'rocket-birth';
      burst.style.width = size + 'px';
      burst.style.height = size + 'px';
      burst.style.transform = `translate(${col * size}px, ${row * size}px)`;
      const inner = document.createElement('div');
      inner.className = 'rocket-birth-inner';
      burst.appendChild(inner);
      this.gridEl.appendChild(burst);
      setTimeout(() => burst.remove(), 780);
    });
  },

  async playClearAnimation(clearSet) {
    // при очень больших очистках (длинная линия ракеты, крупный каскад)
    // снижаем число искр на клетку, чтобы не перегружать слабые устройства
    const particlesPerCell = clearSet.size > 16 ? 1 : 2;
    if (clearSet.size > 0) Sound.play('destroy');
    clearSet.forEach((pos) => {
      const cell = this.grid[pos.row][pos.col];
      if (cell.el) {
        cell.el.classList.add('matched');
        this.spawnSparkles(pos.row, pos.col, cell.type, particlesPerCell);
      }
    });
    await this.waitForEffects(['match-shrink', 'match-flare', 'roots-break', 'ice-break'], CLEAR_MS);
  },

  // Мелкие цветные искры, разлетающиеся из точки уничтоженного элемента —
  // добавляют ощущения "хруста"/отклика к простому исчезновению плитки.
  spawnSparkles(row, col, type, count) {
    const size = this.cellSize;
    const cx = col * size + size / 2;
    const cy = row * size + size / 2;
    const color = SPARKLE_COLORS[type] || '#ffe38a';
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = size * (0.35 + Math.random() * 0.4);
      const p = document.createElement('div');
      p.className = 'sparkle';
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.background = color;
      p.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(1) + 'px');
      p.style.setProperty('--dy', (Math.sin(angle) * dist).toFixed(1) + 'px');
      this.gridEl.appendChild(p);
      setTimeout(() => p.remove(), 420);
    }
  },

  // Начисляет очки за очищенные клетки с учётом множителя каскада
  // (ограниченного MAX_CASCADE_MULTIPLIER — см. константу выше) и
  // необязательного бонуса за спецэлемент (создание/использование ракеты).
  // Возвращает, сколько очков было начислено — для всплывающей подписи.
  // cascadeLevel: 1 — комбинация, сделанная самим игроком (50 очков за
  // элемент); 2, 3, 4... — каждая следующая автоматическая комбинация от
  // падения элементов в рамках того же хода (100, 150, 200, 250 очков —
  // дальше множитель больше не растёт).
  addScore(countedCells, cascadeLevel, bonus = 0) {
    if (countedCells.length === 0 && bonus === 0) return 0;
    const mult = Math.min(cascadeLevel, MAX_CASCADE_MULTIPLIER);
    const gained = countedCells.length * POINTS_PER_GEM * mult + bonus;
    this.score += gained;
    return gained;
  },

  // Всплывающая надпись с очками — появляется по центру уничтоженной
  // комбинации, слегка "выскакивает" с увеличением, затем плавно уходит
  // вверх и исчезает (см. keyframes popup-rise в style.css). Крупные
  // комбинации и очки от ракет выделяются собственным стилем (крупнее/ярче).
  showScorePopup(countedCells, gained, cascadeLevel, variant) {
    if (countedCells.length === 0 || gained <= 0) return;
    const avgRow = countedCells.reduce((s, c) => s + c.row, 0) / countedCells.length;
    const avgCol = countedCells.reduce((s, c) => s + c.col, 0) / countedCells.length;

    const popup = document.createElement('div');
    popup.className = 'score-popup';
    if (gained >= 400) popup.classList.add('score-popup-big');
    if (variant === 'rocket') popup.classList.add('score-popup-rocket');
    popup.textContent = '+' + gained;
    popup.style.left = (avgCol * this.cellSize + this.cellSize * 0.5) + 'px';
    popup.style.top = (avgRow * this.cellSize + this.cellSize * 0.5) + 'px';
    this.gridEl.appendChild(popup);
    setTimeout(() => popup.remove(), 850);
  },

  applyObstacleHits(result) {
    (result.cageHitsToDamage || []).forEach(({ row, col }) => {
      const cell = this.grid[row][col];
      if (!this.isCaged(cell)) return;
      cell.cageHits = Math.max(0, cell.cageHits - 1);
      if (cell.cageHits === 0) {
        this.cagesFreed++;
        const overlay = cell.el && cell.el.querySelector('.roots-overlay');
        if (overlay) overlay.classList.add('roots-breaking');
        if (cell.el) cell.el.classList.add('roots-freed');
        setTimeout(() => {
          if (cell.el) {
            this.updateTileVisual(cell);
            cell.el.classList.remove('roots-freed');
          }
        }, CLEAR_MS);
      } else {
        this.updateTileVisual(cell);
        const overlay = cell.el && cell.el.querySelector('.roots-overlay');
        if (overlay) overlay.classList.add('roots-hit');
        setTimeout(() => overlay && overlay.classList.remove('roots-hit'), 460);
      }
    });
    (result.iceHitsToDamage || []).forEach(({ row, col }) => {
      const cell = this.grid[row][col];
      if (!this.isFrozen(cell)) return;
      cell.iceHits = Math.max(0, cell.iceHits - 1);
      this.iceCleared++;
      const overlay = cell.el && cell.el.querySelector('.ice-overlay');
      if (overlay) overlay.classList.add('ice-breaking');
      if (cell.el) cell.el.classList.add('ice-freed');
      setTimeout(() => {
        if (cell.el) {
          this.updateTileVisual(cell);
          cell.el.classList.remove('ice-freed');
        }
      }, CLEAR_MS);
    });
  },

  // Короткий визуальный мостик от поля к соответствующему чипу цели.
  // Клон летит поверх интерфейса, поэтому не меняет раскладку и не мешает ходу.
  animateGoalItems(items) {
    if (!items.length || typeof document === 'undefined' || !document.body) return;
    const goals = this.level?.goals || [];
    const queue = [];
    items.forEach((item) => {
      const goal = goals.find(candidate => candidate.type === item.type &&
        (candidate.type !== 'collect' || candidate.gem === item.gem));
      if (!goal) return;
      const chip = document.querySelector(`[data-goal-type="${goal.type}"][data-goal-gem="${goal.gem || ''}"]`);
      const source = this.grid[item.row]?.[item.col]?.el;
      if (!chip || !source || typeof source.getBoundingClientRect !== 'function') return;
      const sourceRect = source.getBoundingClientRect();
      const target = chip.querySelector('.goal-icon') || chip;
      const targetRect = target.getBoundingClientRect();
      // У фруктов изображение задаётся селектором `.gem[data-type] .gem-inner`,
      // поэтому сохраняем внешний контейнер с data-type, а не только inner.
      const clone = item.type === 'collect'
        ? source.cloneNode(true)
        : target.cloneNode(true);
      clone.classList.add('goal-flight');
      clone.removeAttribute('id');
      clone.style.left = (sourceRect.left + sourceRect.width / 2) + 'px';
      clone.style.top = (sourceRect.top + sourceRect.height / 2) + 'px';
      const flightSize = item.type === 'collect'
        ? Math.min(46, sourceRect.width * 0.95)
        : 54;
      clone.style.width = flightSize + 'px';
      clone.style.height = clone.style.width;
      if (item.type !== 'collect') clone.style.fontSize = '34px';
      clone.style.setProperty('--goal-x', (targetRect.left + targetRect.width / 2 - sourceRect.left - sourceRect.width / 2) + 'px');
      clone.style.setProperty('--goal-y', (targetRect.top + targetRect.height / 2 - sourceRect.top - sourceRect.height / 2) + 'px');
      document.body.appendChild(clone);
      chip.classList.add('goal-arrival');
      setTimeout(() => chip.classList.remove('goal-arrival'), 420 + Math.min(queue.length * 45, 180));
      queue.push(clone);
    });
    queue.forEach((clone, index) => {
      clone.style.animationDelay = Math.min(index * 85, 340) + 'ms';
      setTimeout(() => clone.remove(), 1040 + Math.min(index * 85, 340));
    });
  },
  registerClearedGems(countedCells, cascadeLevel) {
    countedCells.forEach((c) => {
      this.collected[c.type] = (this.collected[c.type] || 0) + 1;
    });
  },

  /* ---------- гравитация и заполнение ---------- */

  async collapseAndRefill(clearSet, specialsToCreate, animate = true) {
    const fillingGrid = this.grid;
    const specialKeys = new Set((specialsToCreate || []).map((special) => special.row + '_' + special.col));
    clearSet.forEach((pos) => {
      const key = pos.row + '_' + pos.col;
      if (specialKeys.has(key) || !this.activeMask[pos.row][pos.col]) return;
      const cell = this.grid[pos.row][pos.col];
      if (cell.el) cell.el.remove();
      this.grid[pos.row][pos.col] = { type: null, special: null, el: null, active: true, cageHits: 0, iceHits: 0 };
    });
    const collapseChunk = (col, top, bottom) => {
      if (top > bottom) return;
      const columnCells = [];
      for (let row = bottom; row >= top; row--) if (this.grid[row][col].type !== null) columnCells.push(this.grid[row][col]);
      const chunkHeight = bottom - top + 1;
      const missing = chunkHeight - columnCells.length;
      for (let i = 0; i < columnCells.length; i++) {
        const targetRow = bottom - i;
        const cell = columnCells[i];
        this.grid[targetRow][col] = cell;
        if (cell.el) { cell.el.dataset.row = targetRow; cell.el.dataset.col = col; }
      }
      for (let i = 0; i < missing; i++) {
        const targetRow = top + missing - 1 - i;
        const cellData = { type: randomGem(), special: null, el: null, active: true, cageHits: 0, iceHits: 0 };
        this.grid[targetRow][col] = cellData;
        const el = this.createTileEl(cellData, targetRow, col);
        this.placeTile(el, animate ? targetRow - missing - 1 : targetRow, col, false);
        this.gridEl.appendChild(el);
        cellData.el = el;
      }
    };
    for (let col = 0; col < this.size; col++) {
      this.columnSegments[col].forEach((segment) => {
        let chunkTop = segment.top;
        for (let row = segment.top; row <= segment.bottom; row++) {
          if (!this.isImmobile(this.grid[row][col])) continue;
          collapseChunk(col, chunkTop, row - 1);
          chunkTop = row + 1;
        }
        collapseChunk(col, chunkTop, segment.bottom);
      });
    }
    if (animate) await nextFrame();
    // Пропуск финала может открыть следующий уровень до следующего кадра.
    if (this.grid !== fillingGrid) return;
    this.gridEl.classList.toggle('falling', animate);
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        const cell = this.grid[row][col];
        if (cell.el) this.placeTile(cell.el, row, col, animate);
      }
    }
    if (animate) await this.waitForTileMotion(
      this.grid.flat().filter(cell => cell.el).map(cell => cell.el), FALL_MS
    );
    if (this.grid === fillingGrid) this.gridEl.classList.remove('falling');
  },
  async ensurePossibleMove() {
    for (let attempt = 0; attempt < 3; attempt++) {
      if (this.hasAnyPossibleMove()) return true;
      if (await this.reshuffleBoard() === false) break;
    }
    if (this.hasAnyPossibleMove()) return true;
    // Do not record defeat or overwrite the last stable endless checkpoint.
    this.outcome = 'board-error';
    this.busy = false;
    this.stopIdleHint();
    goToMap();
    showToast(currentLanguage === 'en'
      ? 'Could not shuffle the board. Please reopen the level.'
      : 'Не удалось перемешать поле. Открой уровень ещё раз.', 5000);
    return false;
  },

  async reshuffleBoard() {
    const tiles = [];
    const flatTypes = [];
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        const cell = this.grid[r][c];
        flatTypes.push(cell.type);
        if (cell.active && !this.isImmobile(cell)) tiles.push(cell);
      }
    }
    const activeIdx = [];
    for (let i = 0; i < flatTypes.length; i++) {
      const row = Math.floor(i / this.size), col = i % this.size;
      if (flatTypes[i] !== null && !this.isImmobile(this.grid[row][col])) activeIdx.push(i);
    }

    tiles.forEach((cell) => cell.el.classList.add('shuffle-out'));
    await delay(190);

    // Тасуем только активные клетки и повторяем до корректного поля:
    // без готовых комбинаций и хотя бы с одним допустимым ходом.
    let valid = false;
    for (let attempt = 0; attempt < 200; attempt++) {
      for (let i = activeIdx.length - 1; i > 0; i--) {
        const j = randomInt(i + 1);
        const ii = activeIdx[i], jj = activeIdx[j];
        [flatTypes[ii], flatTypes[jj]] = [flatTypes[jj], flatTypes[ii]];
      }
      if (!this.wouldHaveInitialMatches(flatTypes) && this.wouldHaveAnyMove(flatTypes)) {
        valid = true;
        break;
      }
    }
    if (!valid) {
      tiles.forEach(cell => cell.el.classList.remove('shuffle-out'));
      return false;
    }

    let idx = 0;
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        const cell = this.grid[r][c];
        const newType = flatTypes[idx++];
        if (!cell.active) continue;
        cell.type = newType;
        this.updateTileVisual(cell);
      }
    }

    tiles.forEach((cell) => {
      cell.el.classList.remove('shuffle-out');
      cell.el.style.setProperty('--shuffle-delay', Math.floor(Math.random() * 120) + 'ms');
      cell.el.classList.add('shuffle-in');
    });
    await delay(430);
    tiles.forEach((cell) => {
      cell.el.classList.remove('shuffle-in');
      cell.el.style.removeProperty('--shuffle-delay');
    });
    return true;
  },
  wouldHaveInitialMatches(flatTypes) {
    const get = (r, c) => this.isCaged(this.grid[r][c]) ? null : flatTypes[r * this.size + c];
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        if (get(r, c) === null) continue; // дыра формы поля — не может быть частью матча
        if (c >= 2 && get(r, c) === get(r, c - 1) && get(r, c) === get(r, c - 2)) return true;
        if (r >= 2 && get(r, c) === get(r - 1, c) && get(r, c) === get(r - 2, c)) return true;
        if (r < this.size - 1 && c < this.size - 1 &&
            get(r, c) === get(r, c + 1) && get(r, c) === get(r + 1, c) && get(r, c) === get(r + 1, c + 1)) return true;
      }
    }
    return false;
  },

  wouldHaveAnyMove(flatTypes) {
    const clone = [];
    for (let r = 0; r < this.size; r++) {
      clone.push(flatTypes.slice(r * this.size, r * this.size + this.size).map((type, c) => this.isCaged(this.grid[r][c]) ? null : type));
    }
    return this.hasAnyRainbowSwap() || this.hasAnyPossibleMoveOnGrid(clone);
  },

  /* ---------- ненавязчивая подсказка после бездействия ---------- */

  stopIdleHint() {
    clearTimeout(this.idleHintTimer);
    this.idleHintTimer = null;
    if (this.gridEl) this.gridEl.querySelectorAll('.gem.idle-hint').forEach((el) => el.classList.remove('idle-hint'));
  },

  scheduleIdleHint(delayMs = 8500) {
    clearTimeout(this.idleHintTimer);
    this.idleHintTimer = null;
    if (!this.level || (this.tutorialMove && this.tutorialMove.active) || this.boosterTutorial || this.moves <= 0) return;
    this.idleHintTimer = setTimeout(() => this.showIdleHint(), delayMs);
  },

  resetIdleHint() {
    this.stopIdleHint();
    this.scheduleIdleHint();
  },

  showIdleHint() {
    this.idleHintTimer = null;
    if (!this.level || !this.gridEl || !$('screen-game').classList.contains('active') || this.busy ||
        (this.tutorialMove && this.tutorialMove.active) || this.boosterTutorial || this.moves <= 0) return;
    if (this.selected) { this.scheduleIdleHint(3500); return; }

    const move = this.findPossibleHintMove();
    if (!move) { this.scheduleIdleHint(2500); return; }
    move.forEach(({ row, col }) => {
      const cell = this.grid[row][col];
      if (cell && cell.el) cell.el.classList.add('idle-hint');
    });
    this.idleHintTimer = setTimeout(() => {
      this.stopIdleHint();
      this.scheduleIdleHint(11500);
    }, 1350);
  },

  findPossibleHintMove() {
    // Радужный цветок активируется прямым обменом с соседней фишкой.
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        const cell = this.grid[row][col];
        if (cell.special !== 'rainbow' || this.isImmobile(cell)) continue;
        for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
          const nr = row + dr, nc = col + dc;
          if (this.inBounds(nr, nc) && this.activeMask[nr][nc] && !this.isImmobile(this.grid[nr][nc])) {
            return [{ row, col }, { row: nr, col: nc }];
          }
        }
      }
    }

    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        const first = this.grid[row][col];
        if (!first.active || this.isImmobile(first)) continue;
        for (const [dr, dc] of [[0, 1], [1, 0]]) {
          const nr = row + dr, nc = col + dc;
          if (!this.inBounds(nr, nc)) continue;
          const second = this.grid[nr][nc];
          if (!second.active || this.isImmobile(second)) continue;
          if (first.special && second.special) return [{ row, col }, { row: nr, col: nc }];

          const firstType = first.type, secondType = second.type;
          let createsMatch = false;
          first.type = secondType;
          second.type = firstType;
          try { createsMatch = this.findMatches().length > 0; }
          finally { first.type = firstType; second.type = secondType; }
          if (createsMatch) return [{ row, col }, { row: nr, col: nc }];
        }
      }
    }
    return null;
  },

  /* ---------- проверка наличия возможного хода ---------- */

  hasAnyPossibleMove() {
    const typesGrid = this.grid.map((row) => row.map((cell) => this.isCaged(cell) ? null : cell.type));
    return this.hasAnyRainbowSwap() || this.hasAnyPossibleMoveOnGrid(typesGrid);
  },

  hasAnyRainbowSwap() {
    for (let row = 0; row < this.size; row++) {
      for (let col = 0; col < this.size; col++) {
        if (this.grid[row][col].special !== 'rainbow' || this.isImmobile(this.grid[row][col])) continue;
        const neighbors = [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]];
        if (neighbors.some(([r, c]) => this.inBounds(r, c) && this.activeMask[r][c] && !this.isImmobile(this.grid[r][c]))) return true;
      }
    }
    return false;
  },
  hasAnyPossibleMoveOnGrid(typesGrid) {
    const size = this.size;
    const matchAt = (g, r, c) => {
      const t = g[r][c];
      if (t == null) return false;
      if (c >= 2 && g[r][c - 1] === t && g[r][c - 2] === t) return true;
      if (c <= size - 3 && g[r][c + 1] === t && g[r][c + 2] === t) return true;
      if (c >= 1 && c <= size - 2 && g[r][c - 1] === t && g[r][c + 1] === t) return true;
      if (r >= 2 && g[r - 1][c] === t && g[r - 2][c] === t) return true;
      if (r <= size - 3 && g[r + 1][c] === t && g[r + 2][c] === t) return true;
      if (r >= 1 && r <= size - 2 && g[r - 1][c] === t && g[r + 1][c] === t) return true;
      for (let top = Math.max(0, r - 1); top <= Math.min(r, size - 2); top++) {
        for (let left = Math.max(0, c - 1); left <= Math.min(c, size - 2); left++) {
          if (g[top][left] === t && g[top][left + 1] === t &&
              g[top + 1][left] === t && g[top + 1][left + 1] === t) return true;
        }
      }
      return false;
    };

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (c < size - 1 && typesGrid[r][c] !== null && typesGrid[r][c + 1] !== null && !this.isImmobile(this.grid[r][c]) && !this.isImmobile(this.grid[r][c + 1])) {
          [typesGrid[r][c], typesGrid[r][c + 1]] = [typesGrid[r][c + 1], typesGrid[r][c]];
          if (matchAt(typesGrid, r, c) || matchAt(typesGrid, r, c + 1)) {
            [typesGrid[r][c], typesGrid[r][c + 1]] = [typesGrid[r][c + 1], typesGrid[r][c]];
            return true;
          }
          [typesGrid[r][c], typesGrid[r][c + 1]] = [typesGrid[r][c + 1], typesGrid[r][c]];
        }
        if (r < size - 1 && typesGrid[r][c] !== null && typesGrid[r + 1][c] !== null && !this.isImmobile(this.grid[r][c]) && !this.isImmobile(this.grid[r + 1][c])) {
          [typesGrid[r][c], typesGrid[r + 1][c]] = [typesGrid[r + 1][c], typesGrid[r][c]];
          if (matchAt(typesGrid, r, c) || matchAt(typesGrid, r + 1, c)) {
            [typesGrid[r][c], typesGrid[r + 1][c]] = [typesGrid[r + 1][c], typesGrid[r][c]];
            return true;
          }
          [typesGrid[r][c], typesGrid[r + 1][c]] = [typesGrid[r + 1][c], typesGrid[r][c]];
        }
      }
    }
    return false;
  },

  /* ---------- HUD ---------- */

  renderHud() {
    this.updateFlowerbeds();
    $('btn-game-help').classList.toggle('hidden', this.level.id !== 1);
    $('hud-level-title').textContent = this.level.mode === 'endless'
      ? t('endlessStage', { stage: this.level.stage }) : levelTitle(this.level.id).toUpperCase();
    $('hud-moves').textContent = this.victoryDisplayMoves ?? this.moves;
    $('hud-moves').classList.toggle('warn', !this.outcome && this.moves <= 5);
    $('hud-score').textContent = formatNumber(this.victoryDisplayScore ?? this.score);

    const goalsEl = $('hud-goals');
    goalsEl.innerHTML = '';
    this.level.goals.forEach((goal) => {
      const chip = document.createElement('div');
      chip.className = 'goal-chip';
      chip.dataset.goalType = goal.type;
      chip.dataset.goalGem = goal.gem || '';
      if (this.isGoalComplete(goal)) chip.classList.add('done');
      const icon = makeGoalIcon(goal);
      const text = document.createElement('span');
      text.textContent = this.goalProgressText(goal);
      chip.appendChild(icon);
      chip.appendChild(text);
      goalsEl.appendChild(chip);
    });

    this.renderScoreBar();
    this.renderBoosters();
  },

  renderBoosters() {
    if (!this.level) return;
    const endless = this.level.mode === 'endless';
    const unlocked = unlockedBoosterIds();
    BOOSTER_IDS.forEach((id) => {
      const btn = $('booster-' + id);
      if (!btn) return;
      const visible = isBoosterUnlocked(id);
      btn.classList.toggle('hidden', !visible);
      if (!visible) {
        if (this.boosterMode === id) this.boosterMode = null;
        return;
      }
      const count = Number(this.boosterCharges?.[id]) || 0;
      const countEl = $('booster-count-' + id);
      if (countEl) countEl.textContent = count;
      btn.classList.toggle('active', this.boosterMode === id);
      btn.classList.toggle('empty', count <= 0);
      btn.setAttribute('aria-pressed', String(this.boosterMode === id));
      const label = boosterName(id) + (count ? ' · ' + count : ' · 0');
      btn.setAttribute('aria-label', label);
      btn.title = label;
    });
    const bar = $('booster-bar');
    if (bar) {
      bar.classList.toggle('hidden', unlocked.length === 0);
      bar.classList.toggle('endless', endless);
      bar.setAttribute('aria-label', endless ? t('boosterEndlessHint') : t('boosters'));
      bar.title = endless ? t('boosterEndlessHint') : '';
    }
    const dock = $('booster-dock');
    if (dock) {
      const helpVisible = !$('btn-game-help')?.classList.contains('hidden');
      dock.classList.toggle('hidden', unlocked.length === 0 && !helpVisible);
    }
  },

  // Первая отметка — победа, вторая и третья — единые пороги очков.
  renderScoreBar() {
    const endless = this.level.mode === 'endless';
    $('score-bar').style.display = endless ? 'none' : '';
    if (endless) {
      $('hud-star-rules').textContent = t('endlessHud', { stages: this.level.stage - 1, reward: Endless.moveReward(this.level.stage) });
      return;
    }
    const thresholds = [0, this.level.starThresholds[1], this.level.starThresholds[2]];
    const displayedScore = this.victoryDisplayScore ?? this.score;
    const maxThreshold = thresholds[thresholds.length - 1];
    const fillPct = Math.max(0, Math.min(100, (displayedScore / maxThreshold) * 100));

    $('score-bar-fill').style.width = fillPct + '%';

    thresholds.forEach((threshold, i) => {
      const starEl = $('score-bar-star-' + i);
      if (!starEl) return;
      starEl.style.left = (threshold / maxThreshold) * 100 + '%';
      starEl.classList.toggle('filled', i === 0 ? this.allGoalsComplete() : displayedScore >= threshold);
      starEl.title = i === 0 ? t('firstStar') : t(i === 1 ? 'nextStar2' : 'nextStar3', { score: formatNumber(threshold) });
    });
    const rulesEl = $('hud-star-rules');
    rulesEl.textContent = '';
    [
      ['star-rule-1', '★ ' + t('starBadgeWin'), t('firstStar')],
      ['star-rule-2', '★★ ' + formatNumber(thresholds[1]), t('nextStar2', { score: formatNumber(thresholds[1]) })],
      ['star-rule-3', '★★★ ' + formatNumber(thresholds[2]), t('nextStar3', { score: formatNumber(thresholds[2]) })],
    ].forEach(([cls, text, title]) => {
      const badge = document.createElement('span');
      badge.className = 'star-rule ' + cls;
      badge.textContent = text;
      badge.title = title;
      rulesEl.appendChild(badge);
    });
  },

  goalProgressText(goal) {
    if (goal.type === 'flower') return `${Math.min(this.flowersGrown, goal.amount)}/${goal.amount}`;
    if (this.level.mode === 'endless') {
      const current = goal.type === 'collect' ? this.collected[goal.gem] || 0
        : goal.type === 'cage' ? this.cagesFreed : this.iceCleared;
      return `${Math.max(0, Math.min(current, goal.amount) - goal.start)}/${goal.amount - goal.start}`;
    }
    if (goal.type === 'collect') {
      const have = Math.min(this.collected[goal.gem] || 0, goal.amount);
      return `${have}/${goal.amount}`;
    }
    if (goal.type === 'score') {
      const have = Math.min(this.score, goal.amount);
      return `${have}/${goal.amount}`;
    }
    if (goal.type === 'cage') return `${Math.min(this.cagesFreed, goal.amount)}/${goal.amount}`;
    if (goal.type === 'ice') return `${Math.min(this.iceCleared, goal.amount)}/${goal.amount}`;
    return '';
  },

  isGoalComplete(goal) {
    if (goal.type === 'flower') return this.flowersGrown >= goal.amount;
    if (goal.type === 'collect') return (this.collected[goal.gem] || 0) >= goal.amount;
    if (goal.type === 'score') return this.score >= goal.amount;
    if (goal.type === 'cage') return this.cagesFreed >= goal.amount;
    if (goal.type === 'ice') return this.iceCleared >= goal.amount;
    return false;
  },

  allGoalsComplete() {
    return this.level.goals.every((g) => this.isGoalComplete(g));
  },

  /* ---------- завершение уровня ---------- */

  afterMoveChecks() {
    if (this.outcome) return;
    if (this.level.mode === 'endless') return Endless.afterMove();
    if (this.allGoalsComplete()) {
      this.stopIdleHint();
      this.onWin();
      return;
    }
    if (this.moves <= 0) {
      this.stopIdleHint();
      this.onLose();
      return;
    }
    this.scheduleIdleHint();
  },

  onWin() {
    if (this.outcome) return;
    this.outcome = 'won';
    this.busy = true;
    this.stopIdleHint();
    this.clearSelection();
    // Один общий взрыв с падением и заполнением поля. Новые каскады
    // не продлевают финал; пересечения и цепные реакции считаются один раз.
    const seeds = [];
    this.grid.forEach((row, r) => row.forEach((cell, c) => {
      if (cell.active && cell.special && !this.isImmobile(cell)) {
        seeds.push({ cells: [{ row: r, col: c }], type: cell.type, length: 1 });
      }
    }));
    const finalePlan = this.buildClearPlan(seeds, null);
    const baseScore = this.score;
    const specialBonus = finalePlan.countedCells.length * POINTS_PER_GEM + finalePlan.firedSpecials.length * 50;
    const moveBonus = this.moves * POINTS_PER_UNUSED_MOVE;
    this.score += specialBonus + moveBonus;
    this.victoryResult = { baseScore, specialBonus, moveBonus, movesLeft: this.moves, finalePlan };
    Sound.play('win');
    const levelId = this.level.id;
    const previousScore = Number(progress.bestScore[levelId]) || 0;
    const previousStars = Number(progress.bestStars[levelId]) || 0;
    const previousMoves = Number(progress.bestMoves[levelId]);
    const earnedStars = starsForResult(this.level, this.score);
    const newRecord = earnedStars > previousStars || this.score > previousScore ||
      (Number.isFinite(previousMoves) && this.moves > previousMoves);
    if (this.score > previousScore) progress.bestScore[levelId] = this.score;
    if (earnedStars > previousStars) progress.bestStars[levelId] = earnedStars;
    if (!Number.isFinite(previousMoves) || this.moves > previousMoves) progress.bestMoves[levelId] = this.moves;
    if (progress.unlockedLevel === this.level.id) {
      progress.unlockedLevel = Math.min(LEVELS.length + 1, this.level.id + 1);
    }
    const starPacksEarned = syncStarPacks();
    saveProgress(progress);
    Object.assign(this.victoryResult, { earnedStars, previousStars, newRecord, starPacksEarned });
    this.playVictoryFinale(finalePlan);
  },

  playVictoryFinale(plan) {
    const result = this.victoryResult;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) { this.finishVictoryFinale(); return; }
    this.victoryDisplayScore = result.baseScore + result.specialBonus;
    this.victoryDisplayMoves = result.movesLeft;
    $('victory-finale').classList.remove('hidden');
    $('victory-finale').focus({ preventScroll: true });
    this.drawBeamsForRockets(plan.firedSpecials.filter((item) => item.special.startsWith('rocket-')));
    this.drawSpecialEffects(plan.firedSpecials);
    this.playClearAnimation(plan.clearSet);
    const started = performance.now();
    const update = () => {
      const elapsed = performance.now() - started;
      if (elapsed >= 240) this.refillVictoryBoard(true);
      const fraction = Math.max(0, Math.min(1, (elapsed - 600) / 900));
      const converted = Math.floor(result.movesLeft * fraction);
      this.victoryDisplayMoves = result.movesLeft - converted;
      this.victoryDisplayScore = result.baseScore + result.specialBonus + converted * POINTS_PER_UNUSED_MOVE;
      $('finale-detail').textContent = elapsed < 600 && plan.firedSpecials.length
        ? t('finaleSpecials') : t('finaleMoves', { score: formatNumber(converted * POINTS_PER_UNUSED_MOVE) });
      this.renderHud();
      if (elapsed >= 1800) this.finishVictoryFinale();
    };
    this.finaleTimer = setInterval(update, 40);
    update();
  },

  refillVictoryBoard(animate) {
    const result = this.victoryResult;
    if (!result || result.refilled) return;
    result.refilled = true;
    this.collapseAndRefill(result.finalePlan.clearSet, [], animate);
  },

  finishVictoryFinale() {
    if (this.outcome !== 'won' || !this.victoryResult) return;
    clearInterval(this.finaleTimer);
    this.finaleTimer = null;
    if (this.victoryResult.presented) return;
    this.refillVictoryBoard(false);
    // Мгновенно завершаем уже начавшееся падение при нажатии «пропустить».
    this.grid.forEach((row, r) => row.forEach((cell, c) => {
      if (cell.el) this.placeTile(cell.el, r, c, false);
    }));
    this.victoryResult.presented = true;
    this.victoryDisplayScore = null;
    this.victoryDisplayMoves = 0;
    $('victory-finale').classList.add('hidden');
    this.renderHud();
    this.renderWinSummary();
    $('modal-win').classList.remove('hidden');
    $('btn-win-next').focus({ preventScroll: true });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) spawnConfetti($('modal-win'));
  },

  renderWinSummary() {
    const { earnedStars, previousStars, newRecord, baseScore, specialBonus, moveBonus, movesLeft } = this.victoryResult;
    const levelId = this.level.id;
    $('win-score').textContent = formatNumber(this.score);
    $('win-moves').textContent = movesLeft;
    $('win-base-score').textContent = formatNumber(baseScore);
    $('win-special-bonus').textContent = '+' + formatNumber(specialBonus);
    $('win-move-bonus').textContent = '+' + formatNumber(moveBonus);
    $('win-move-bonus-label').textContent = t('moveBonus', { moves: movesLeft, points: POINTS_PER_UNUSED_MOVE });
    renderStarsRow($('win-stars'), earnedStars, previousStars);
    $('win-record-badge').textContent = newRecord ? t('newRecord') : '';
    $('win-record-badge').classList.toggle('visible', newRecord);
    $('win-best-record').textContent = t('bestRecord', { score: formatNumber(progress.bestScore[levelId] || this.score), moves: progress.bestMoves[levelId] ?? this.moves });
    $('win-star-hint').textContent = levelId === LEVELS.length
      ? t('allLevels')
      : nextStarDescription(this.level, earnedStars);
    const packHint = !unlockedBoosterIds().length ? ''
      : this.victoryResult.starPacksEarned > 0
        ? t('starPackEarned', { count: this.victoryResult.starPacksEarned })
        : (Number(progress.starPacks) || 0) > 0
          ? t('starPackAvailable', { count: progress.starPacks })
          : '';
    $('win-booster-hint').textContent = packHint;
    $('win-booster-hint').classList.toggle('hidden', !packHint);
  },

  onLose() {
    if (this.outcome) return;
    this.outcome = 'lost';
    this.busy = true;
    this.stopIdleHint();
    Sound.play('lose');
    this.renderLoseSummary();
    $('modal-lose').classList.remove('hidden');
    $('btn-lose-retry').focus({ preventScroll: true });
  },

  renderLoseSummary() {
    const container = $('lose-goals');
    container.innerHTML = '';
    this.level.goals.filter((goal) => !this.isGoalComplete(goal)).forEach((goal) => {
      const current = goal.type === 'collect' ? (this.collected[goal.gem] || 0)
        : goal.type === 'flower' ? this.flowersGrown : goal.type === 'cage' ? this.cagesFreed : goal.type === 'ice' ? this.iceCleared : this.score;
      const row = document.createElement('div');
      row.className = 'lose-goal';
      const label = document.createElement('span');
      label.textContent = goal.type === 'collect' ? t('loseCollect', { item: gemName(goal.gem) })
        : t({ flower: 'loseFlower', cage: 'loseRoots', ice: 'loseIce', score: 'loseScore' }[goal.type]);
      const amount = document.createElement('strong');
      amount.textContent = formatNumber(Math.max(0, goal.amount - current));
      row.append(makeGoalIcon(goal), label, amount);
      container.appendChild(row);
    });
  },
};


/* =============================================================
   9. ИНИЦИАЛИЗАЦИЯ
   ============================================================= */

function showFirstLevelWelcome(force = false) {
  if (!Board.level || Board.level.id !== 1 || Board.busy || Board.outcome) return;
  if (!force && (progress.welcomeSeen || progress.unlockedLevel > 1)) return;
  $('welcome-goal').textContent = t('welcomeGoal', {
    amount: Board.level.goals.find(goal => goal.type === 'collect' && goal.gem === 'apple').amount,
    moves: Board.level.moves,
  });
  Board.stopIdleHint();
  Board.pointer = null;
  Board.clearSelection();
  Board.clearPressed();
  Board.busy = true;
  $('screen-game').inert = true;
  $('modal-welcome').classList.remove('hidden');
  $('btn-welcome-start').focus();
}

function closeFirstLevelWelcome() {
  if ($('modal-welcome').classList.contains('hidden')) return;
  progress.welcomeSeen = true;
  saveProgress(progress);
  $('modal-welcome').classList.add('hidden');
  $('screen-game').inert = false;
  Board.busy = false;
  Board.scheduleIdleHint();
  const firstTile = Board.gridEl.querySelector('.gem');
  if (firstTile) firstTile.focus();
}

function startLevel(levelId) {
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level) return;
  if (syncBoosterUnlocks(progress)) saveProgress(progress);
  rememberMapPage(Math.floor((level.id - 1) / MAP_NODE_POSITIONS.length));
  showScreen('screen-game');
  $('modal-win').classList.add('hidden');
  $('modal-lose').classList.add('hidden');
  $('modal-level-info').classList.add('hidden');
  Board.start(level);
  showFirstLevelWelcome();
}

function goToMap() {
  renderLevelMap();
  showScreen('screen-map');
  fitLevelMap();
}

// Держим Tab внутри модального окна, чтобы фокус не уходил на фон.
function trapModalFocus(event, modalId) {
  if (event.key !== 'Tab') return;
  const focusable = [...$(modalId).querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
    .filter((el) => el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function bindGlobalUI() {
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !Board.boosterMode) return;
    event.preventDefault();
    Board.setBoosterMode(null);
    showToast(t('boosterCancel'));
  });
  $('btn-game-help').addEventListener('click', () => {
    if (Board.busy) { showToast(t('waitMove')); return; }
    showFirstLevelWelcome(true);
  });
  $('btn-welcome-start').addEventListener('click', closeFirstLevelWelcome);
  $('modal-welcome').addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeFirstLevelWelcome();
    if (event.key === 'Tab') {
      event.preventDefault();
      $('btn-welcome-start').focus();
    }
  });
  $('btn-booster-update-close').addEventListener('click', closeBoosterUpdate);
  $('modal-booster-update').addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeBoosterUpdate();
    if (event.key === 'Tab') {
      event.preventDefault();
      $('btn-booster-update-close').focus();
    }
  });
  $('btn-endless-close').addEventListener('click', closeEndlessInfo);
  $('btn-endless-entry').addEventListener('click', () => {
    if (!Endless.unlocked()) {
      Sound.play('invalid');
      showToast(t('endlessUnlockToast'));
      return;
    }
    Sound.play('tap');
    enterEndlessMode();
  });
  BOOSTER_IDS.forEach((id) => {
    $('booster-' + id).addEventListener('click', () => Board.toggleBooster(id));
  });
  $('map-star-pack').addEventListener('click', openBoosterChoice);
  $('btn-booster-choice-close').addEventListener('click', closeBoosterChoice);
  $('modal-booster-choice').addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeBoosterChoice();
  });
  $('modal-booster-choice').addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { closeBoosterChoice(); return; }
    trapModalFocus(event, 'modal-booster-choice');
  });
  $('modal-win').addEventListener('keydown', (event) => trapModalFocus(event, 'modal-win'));
  $('modal-lose').addEventListener('keydown', (event) => trapModalFocus(event, 'modal-lose'));
  $('modal-endless-info').addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeEndlessInfo();
  });
  $('modal-endless-info').addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeEndlessInfo();
    if (event.key === 'Tab') {
      event.preventDefault();
      const play = $('btn-endless-play');
      (document.activeElement === play || play.disabled ? $('btn-endless-close') : play).focus();
    }
  });
  $('btn-endless-play').addEventListener('click', () => Endless.start());
  $('btn-endless-continue').addEventListener('click', () => { Sound.play('tap'); continueEndlessRun(); });
  $('btn-endless-restart').addEventListener('click', () => { Sound.play('tap'); restartEndlessRun(); });
  $('btn-endless-choice-close').addEventListener('click', closeEndlessChoice);
  $('modal-endless-choice').addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeEndlessChoice();
  });
  $('modal-endless-choice').addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { closeEndlessChoice(); return; }
    trapModalFocus(event, 'modal-endless-choice');
  });
  $('btn-leaderboard-info').addEventListener('click', () => { Sound.play('tap'); openLeaderboard(); });
  $('btn-records-menu').addEventListener('click', () => { Sound.play('tap'); openLeaderboard(); });
  $('btn-leaderboard-open').addEventListener('click', () => { Sound.play('tap'); openLeaderboard(); });
  $('btn-leaderboard-close').addEventListener('click', closeLeaderboard);
  $('btn-leaderboard-refresh').addEventListener('click', () => { Sound.play('tap'); refreshLeaderboard(); });
  $('modal-leaderboard').addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeLeaderboard();
  });
  $('modal-leaderboard').addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { closeLeaderboard(); return; }
    trapModalFocus(event, 'modal-leaderboard');
  });
  $('btn-leaderboard-send').addEventListener('click', () => { Sound.play('tap'); Leaderboard.submit(); });
  $('leaderboard-nickname').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') { event.preventDefault(); Leaderboard.submit(); }
  });
  $('btn-endless-retry').addEventListener('click', () => Endless.start(false));
  $('btn-endless-map').addEventListener('click', () => {
    $('modal-endless-result').classList.add('hidden');
    goToMap();
  });
  $('victory-finale').addEventListener('click', () => Board.finishVictoryFinale());
  $('btn-map-prev').addEventListener('click', () => { Sound.play('tap'); setMapPage(currentMapPage - 1); });
  $('btn-map-next').addEventListener('click', () => { Sound.play('tap'); setMapPage(currentMapPage + 1); });
  window.addEventListener('resize', fitLevelMap);
  $('btn-play').addEventListener('click', () => { Sound.play('menuStart'); goToMap(); });
  $('btn-map-home').addEventListener('click', () => { Sound.play('tap'); updateMenuProgress(); showScreen('screen-menu'); });
  $('btn-game-back').addEventListener('click', () => {
    if (Board.busy) { showToast(t('waitMove')); return; }
    Sound.play('tap');
    Board.clearSelection();
    Board.stopIdleHint();
    Board.setBoosterMode(null);
    Endless.save();
    goToMap();
  });

  $('btn-sound-menu').addEventListener('click', () => Sound.toggle());
  $('btn-sound-map').addEventListener('click', () => Sound.toggle());
  $('btn-sound-game').addEventListener('click', () => Sound.toggle());
  ['btn-language-menu', 'btn-language-map', 'btn-language-game'].forEach((id) => {
    $(id).addEventListener('click', () => setLanguage(currentLanguage === 'ru' ? 'en' : 'ru'));
  });

  $('btn-win-next').addEventListener('click', () => {
    $('modal-win').classList.add('hidden');
    const nextId = Board.level.id + 1;
    const nextLevel = LEVELS.find((l) => l.id === nextId);
    // Переходим не сразу в игру следующего уровня, а на его карточку
    // (как при клике по уровню на карте) — так игрок видит цели/звёзды.
    if (nextLevel) {
      currentMapPage = Math.floor((nextId - 1) / MAP_NODE_POSITIONS.length);
      renderLevelMap();
      showScreen('screen-map');
      fitLevelMap();
      openLevelInfo(nextId);
    } else {
      // Последний уровень пройден — ведём на зимний участок с бесконечным садом.
      rememberMapPage(lastMapPage());
      goToMap();
      enterEndlessMode(true);
    }
  });

  $('btn-lose-retry').addEventListener('click', () => {
    $('modal-lose').classList.add('hidden');
    startLevel(Board.level.id);
  });

  $('btn-lose-map').addEventListener('click', () => {
    $('modal-lose').classList.add('hidden');
    goToMap();
  });

  $('btn-level-info-close').addEventListener('click', () => {
    Sound.play('tap');
    closeLevelInfo();
  });

  $('btn-level-info-play').addEventListener('click', () => {
    Sound.play('tap');
    if (pendingLevelId != null) startLevel(pendingLevelId);
  });

  // клик по затемнённому фону (не по самой карточке) закрывает окно уровня
  $('modal-level-info').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLevelInfo();
  });
  $('modal-level-info').addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { closeLevelInfo(); return; }
    trapModalFocus(event, 'modal-level-info');
  });

  // На первое пользовательское нажатие "прогреваем" аудио-контекст
  // (требование политик автоплея в браузерах).
}

const STARTUP_IMAGES = [
  'assets/backgrounds/menu-bg.jpg',
  'assets/backgrounds/game-field-bg.png',
  'assets/gems/apple.png?v=20261020c', 'assets/gems/corn.png?v=20261020c', 'assets/gems/cucumber.png?v=20261020c',
  'assets/gems/berry.png?v=20261020c', 'assets/gems/eggplant.png?v=20261020c',
  'assets/gems/flower-rocket.png?v=20261020c', 'assets/gems/pumpkin.png?v=20261020c',
  'assets/gems/rainbow-flower.png?v=20261020c',
];

function startupImages() {
  return [...STARTUP_IMAGES, mapPageBackground(normalizeMapPage(currentMapPage))];
}

async function init() {
  validateGameConfig();
  applyLanguage();
  Sound.init();
  updateSoundButtons();
  updateMenuProgress();
  bindGlobalUI();
  // The interactive shell and loading screen are ready; images may still load.
  // SDK onload handles late arrival; this call handles an already loaded SDK.
  appShellReady = true;
  initGemSpaceBridge();
  await restoreHostProgress();
  if (window.GardenLoader) {
    await window.GardenLoader.load(startupImages(), {
      loading: currentLanguage === 'en' ? 'Loading the garden…' : 'Загружаем сад…',
      slow: currentLanguage === 'en' ? 'Still loading. A slow connection may take a little longer.' : 'Загрузка продолжается. При медленном интернете нужно немного больше времени.',
      error: currentLanguage === 'en' ? 'Some garden images could not load. Check your connection and try again.' : 'Не удалось загрузить все картинки. Проверь подключение и попробуй ещё раз.',
      retry: currentLanguage === 'en' ? 'Retry' : 'Повторить',
    });
  }
  if (window.GardenLoader) {
    window.GardenLoader.finish();
    // Let the menu paint before starting nonessential requests.
    setTimeout(() => window.GardenLoader.preload?.([
      ...MAP_PAGE_BACKGROUNDS, 'assets/backgrounds/garden-desktop.png',
    ]), 100);
  }
  maybeShowBoosterUpdate();
}

document.addEventListener('DOMContentLoaded', init);
