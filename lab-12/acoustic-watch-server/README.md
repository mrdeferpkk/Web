# Acoustic Guard MongoDB API

Сервер лабораторної роботи №12 для проєкту «Акустична варта».

## Встановлення

Потрібні Node.js 20.19+ та доступ до MongoDB Atlas.

```bash
npm install
cp .env.example .env
npm run seed
npm run dev
```

У `.env` задайте реальний `MONGODB_URI`. Не комітьте `.env`.

## Основні маршрути

| Метод | Маршрут | Опис |
| --- | --- | --- |
| GET | `/health` | Статус сервера та MongoDB |
| GET | `/api/sensors` | Список, пошук і пагінація |
| GET | `/api/sensors/:id` | Датчик за ObjectId |
| POST | `/api/sensors` | Створення датчика |
| PUT або PATCH | `/api/sensors/:id` | Оновлення датчика |
| DELETE | `/api/sensors/:id` | Видалення датчика |
| GET | `/api/sensors/statistics/summary` | Загальна статистика |
| GET | `/api/sensors/statistics/by-location` | Статистика за містами |
| GET | `/api/sensors/statistics/by-status` | Статистика за статусами |
| GET | `/api/sensors/statistics/low-battery` | Датчики із зарядом нижче 20% |
| GET | `/api/sensors/statistics/top-noise` | Найгучніші датчики |

## Приклади

```text
GET /api/sensors?status=active&page=1&limit=10
GET /api/sensors/search?location=Львів&minNoise=40&page=1&limit=5
GET /api/sensors/statistics/top-noise?limit=5
```

## Render

Root Directory: `lab-12/acoustic-watch-server`

Build Command:

```text
npm install
```

Start Command:

```text
npm start
```

Environment variables:

```text
PORT=3000
MONGODB_URI=<URI Atlas>
MONGODB_DB=acoustic_guard
SEED_ON_START=true
CORS_ORIGIN=http://localhost:4200
```
