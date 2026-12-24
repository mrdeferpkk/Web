# Звіт — лабораторна робота №13

Студент: Гарбіч Богдан Назарович
Група: КНк-43

## Посилання

- GitHub: https://github.com/mrdeferpkk/Web
- Angular Static Site: https://acoustic-watch-lab13.onrender.com
- REST API: https://acoustic-guard-api.onrender.com
- Angular production API: https://acoustic-guard-api.onrender.com/api/sensors

У GitHub фактична назва репозиторію — `Web`; у методичних вказівках вона
названа `web-programming`, тому посилання наведено на цей репозиторій.

## Реалізовані можливості

- Angular 21 standalone-додаток із signals, HttpClient, FormsModule і Router.
- Форма створення та редагування датчика з перевіркою значень.
- Пошук, фільтрація за статусом і сортування на сервері.
- CRUD-звернення до Express REST API.
- Картки статистики та таблиця датчиків.
- Express 5, Mongoose 9, MongoDB Atlas і агрегаційні маршрути.
- Окремі `package-lock.json` для backend і frontend.
- Публічний origin Angular Static Site додано до `CORS_ORIGIN`.

## Перевірки

| Крок | Перевірка | Результат |
|---|---|---|
| 1 | Відкриття `/sensors`; GET `/search` і `/statistics/summary` | 200; завантажено 30 датчиків і статистику |
| 2 | Створення `Demo-13`: Львів, active, заряд 50, шум 45, онлайн | POST 201; запис з'явився в таблиці та Atlas |
| 3 | Перезавантаження сторінки | Запис `Demo-13` збережено |
| 4 | Редагування заряду з 50 до 15 | PATCH 200; той самий `_id`; лічильник `Заряд < 20%` збільшився |
| 5 | Пошук `Demo-13`, статус `active` | GET `/search`; знайдено відповідний запис |
| 6 | Сортування за зарядом у спадному порядку | Сервер повернув відсортований список |
| 7 | Пошук неіснуючої назви | 200; порожній список і «Записів не знайдено» |
| 8 | Введення заряду 101 | Форма невалідна; кнопка «Зберегти» вимкнена |
| 9 | Скасування й підтвердження видалення `Demo-13` | Після скасування запиту немає; після підтвердження DELETE 204 |
| 10 | Зупинка backend і натискання «Оновити» | Показано помилку мережі / status 0; після повторного запуску дані повернулися |

Додатково перевірено:

- `GET /health` — 200, `database: connected`;
- Backend `npm test` — 7/7 тестів пройдено;
- Frontend `npm run build` — production-збірка успішна;
- Angular Router — пряме відкриття `/sensors` повертає 200;
- Live Static Site — `/sensors` після F5 повертає 200; у Network немає звернень до `localhost`;
- тестовий запис `Demo-13` видалено після перевірки.

## Скриншоти

У папці `screenshots/` збережено:

- `01-main.png` — головна сторінка та статистика;
- `02-edit.png` — редагування датчика;
- `03-filter.png` — пошук і фільтрація;
- `04-live-site.png` — live Static Site після перезавантаження `/sensors`;
- `05-dashboard.png` — dashboard live Static Site;
- `06-network.png` — реальний журнал Network-запитів live Static Site;
- `07-atlas.png` — MongoDB Atlas Data Explorer, база `acoustic_guard`, колекція `sensors`.

Скріншоти Dashboard, Network і Atlas збережено без URI, паролів і токенів.

## Висновок

Реалізовано повний стек «Акустична варта»: Angular-клієнт взаємодіє з Express/Mongoose API, CRUD і пошук виконуються через сервер, а дані зберігаються в MongoDB Atlas. Backend-тести та production-збірка frontend перевірені успішно. Angular Static Site розгорнуто на Render, а backend API доступний окремо.
