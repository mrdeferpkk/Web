# Лабораторна робота 12

## Тема

Операції CRUD та пошук даних з використанням агрегацій в MongoDB.

## Реалізовано

- Підключення Express до MongoDB Atlas через Mongoose.
- Схему та модель датчика `Sensor`.
- CRUD-маршрути `/api/sensors`.
- Фільтрацію, пошук, сортування та пагінацію.
- Агрегації для загальної статистики, статистики за містами та статусами.
- Аналіз датчиків із низьким зарядом і топ датчиків за рівнем шуму.
- Навчальну вибірку із 30 датчиків у `data/sensors.json`.

## Запуск

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

Заповніть `MONGODB_URI` у `.env`. Секрети не додавайте до репозиторію.

## Параметри Render

| Змінна | Значення |
| --- | --- |
| `PORT` | `3000` |
| `MONGODB_URI` | URI підключення MongoDB Atlas |
| `MONGODB_DB` | `acoustic_guard` |
| `SEED_ON_START` | `true` лише для початкового наповнення |
| `CORS_ORIGIN` | адреса Angular-клієнта |

## Результати перевірки

| Ендпоінт | Результат |
| --- | --- |
| `/health` | Сервер і MongoDB працюють |
| `/api/sensors?page=1&limit=10` | Отримано 10 документів із загальним total 30 |
| `/api/sensors/statistics/summary` | 30 датчиків: 15 active, 10 inactive, 5 maintenance |
| `/api/sensors/statistics/by-location` | Повернуто статистику для п'яти міст |
| `/api/sensors/statistics/by-status` | Повернуто 15/10/5 за статусами |
| `/api/sensors/statistics/low-battery` | Повернуто 5 критичних датчиків |
| `/api/sensors/statistics/top-noise?limit=5` | Повернуто п'ять датчиків із найбільшим шумом |

Усі перевірені CRUD-операції також успішні:

- POST тимчасового датчика: 201 Created.
- PUT тимчасового датчика: 200 OK.
- DELETE тимчасового датчика: 204 No Content.
- Повторний GET видаленого датчика: 404 Not Found.
