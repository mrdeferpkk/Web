# Звіт — лабораторна робота №13

Студент: Гарбіч Богдан Назарович
Група: КНк-43

## Посилання

- GitHub: https://github.com/mrdeferpkk/Web
- REST API: https://acoustic-watch-server-m2x5.onrender.com
- Angular production API: https://acoustic-watch-server-m2x5.onrender.com/api/sensors

## Реалізовані можливості

- Angular 21 standalone-додаток із signals, HttpClient, FormsModule і Router.
- Форма створення та редагування датчика з перевіркою значень.
- Пошук, фільтрація за статусом і сортування на сервері.
- CRUD-звернення до Express REST API.
- Картки статистики та таблиця датчиків.
- Express 5, Mongoose 9, MongoDB Atlas і агрегаційні маршрути.
- Окремі `package-lock.json` для backend і frontend.

## Перевірки

| Операція | HTTP-статус | Результат |
|---|---|---|
| GET /health | 200 | `database: connected` |
| GET /api/sensors/search | 200 | Повернуто пагінований список |
| GET /api/sensors/statistics/summary | 200 | Повернуто загальну статистику |
| POST /api/sensors | 201 | Тимчасовий датчик створено |
| PATCH /api/sensors/:id | 200 | Значення датчика оновлено |
| DELETE /api/sensors/:id | 204 | Тимчасовий датчик видалено |
| Повторний GET видаленого id | 404 | Запис більше не існує |
| Backend `npm test` | — | 7/7 тестів пройдено |
| Frontend `npm run build` | — | Production-збірка успішна |

## Скриншоти

Скріншоти додатково можна розмістити у `screenshots/` без URI, паролів і токенів.

## Висновок

Реалізовано повний стек «Акустична варта»: Angular-клієнт взаємодіє з Express/Mongoose API, CRUD і пошук виконуються через сервер, а дані зберігаються в MongoDB Atlas. Backend-тести та production-збірка frontend перевірені успішно.
