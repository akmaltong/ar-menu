// Список блюд: id (имя файла без .glb), название для меню, эмодзи
const dishes = [
  { id: 'Hamburger2', name: 'Бургер', emoji: '🍔' },
  { id: 'Food/krabby_patty_burger', name: 'Крабсбургер', emoji: '🍔' },
  { id: 'Food/pizza_ballerina', name: 'Пицца', emoji: '🍕' },
  { id: 'Food/mexican_food_taco_love', name: 'Тако', emoji: '🌮' },
  { id: 'Food/ham__cheese_sandwich_and_crisps', name: 'Сэндвич с чипсами', emoji: '🥪' },
  { id: 'Food/salmon_tartine', name: 'Тартин с лососем', emoji: '🐟' },
  { id: 'Food/ballotin_of_saithe_with_herbs', name: 'Баллотин из рыбы', emoji: '🐠' },
  { id: 'Food/scallop_sashimi', name: 'Сашими из гребешка', emoji: '🍣' },
  { id: 'Food/prime_rib_with_pommes_dauphines', name: 'Рёбрышки с картофелем', emoji: '🥩' },
  { id: 'Food/soft-boiled_egg', name: 'Яйцо всмятку', emoji: '🥚' },
  { id: 'Food/fruit_muzli', name: 'Фруктовые мюсли', emoji: '🥣' },
  { id: 'Food/bananas_for_scale_in_augmented_reality', name: 'Бананы', emoji: '🍌' },
  { id: 'Food/pomegranade_with_seeds', name: 'Гранат', emoji: '🍎' },
  { id: 'Food/cake_5_-_maison_alyzee', name: 'Торт Maison', emoji: '🎂' },
  { id: 'Food/fresh_strawberry_cake', name: 'Клубничный торт', emoji: '🍰' },
  { id: 'Food/strawberry_cake', name: 'Торт с клубникой', emoji: '🍓' },
  { id: 'Food/sakura_cake_roll', name: 'Ролл Сакура', emoji: '🌸' },
  { id: 'Food/fruit_tart', name: 'Фруктовый тарт', emoji: '🥧' },
  { id: 'Food/lemon_tart', name: 'Лимонный тарт', emoji: '🍋' },
  { id: 'Food/pastry_with_custard_scan', name: 'Выпечка с кремом', emoji: '🧁' },
  { id: 'Food/chocolate_muffin', name: 'Шоколадный маффин', emoji: '🧁' },
  { id: 'Food/extra_chocolate_marshmallow_cupcake', name: 'Капкейк маршмеллоу', emoji: '🧁' },
  { id: 'Food/vanilla_custard_beignet', name: 'Ванильное бенье', emoji: '🍩' },
];

// Блюда с хеш-именами — дадим им нормальные названия
const hashDishes = [
  { id: 'Food/0d4bf93c9f204edcb224804afbf0d670', name: 'Блюдо 1', emoji: '🍽️' },
  { id: 'Food/4562761812f2498bb5dca45025cea271', name: 'Блюдо 2', emoji: '🍽️' },
  { id: 'Food/4cfa21f7bc8e4b949e92b26583ba9607', name: 'Блюдо 3', emoji: '🍽️' },
  { id: 'Food/88fb23f120e6486fa050c9666e639633', name: 'Блюдо 4', emoji: '🍽️' },
  { id: 'Food/933bf1e7d4c64ee58f380ce0a82ecab8', name: 'Блюдо 5', emoji: '🍽️' },
  { id: 'Food/c03bc012c3224603a4cd7b42ada6deb0', name: 'Блюдо 6', emoji: '🍽️' },
  { id: 'Food/d124361b76664f9ba822c54561f765b0', name: 'Блюдо 7', emoji: '🍽️' },
  { id: 'Food/dcf5865610a440ed964e2a5d883b9562', name: 'Блюдо 8', emoji: '🍽️' },
  { id: 'Food/efee225e41aa42869b349ce6ae9ea656', name: 'Блюдо 9', emoji: '🍽️' },
];

const allDishes = [...dishes, ...hashDishes];

const modelViewer = document.querySelector('#ar-model');
const menuGrid = document.querySelector('#menu-grid');

// Генерация карточек меню
allDishes.forEach(dish => {
  const card = document.createElement('button');
  card.className = 'menu-card';
  card.innerHTML = `
    <span class="menu-card-emoji">${dish.emoji}</span>
    <span class="menu-card-name">${dish.name}</span>
  `;
  card.addEventListener('click', () => openViewer(dish.id));
  menuGrid.appendChild(card);
});

// Навигация между экранами
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(name + '-screen').classList.add('active');
}
window.showScreen = showScreen;

// Открыть AR просмотрщик
function openViewer(modelId) {
  modelViewer.src = modelId + '.glb';
  showScreen('viewer');
}

// Splash → Menu через 2 секунды
setTimeout(() => showScreen('menu'), 2000);

// Прогресс-бар модели
modelViewer.addEventListener('progress', (event) => {
  const progressBar = modelViewer.querySelector('.progress-bar');
  const updatingBar = modelViewer.querySelector('.update-bar');
  updatingBar.style.width = `${event.detail.totalProgress * 100}%`;
  if (event.detail.totalProgress === 1) {
    progressBar.classList.add('hide');
  } else {
    progressBar.classList.remove('hide');
  }
});

modelViewer.addEventListener('ar-status', (event) => {
  console.log(`[ar-status] ${event.detail.status}`);
});
