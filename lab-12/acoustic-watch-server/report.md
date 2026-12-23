# Лабораторна робота 12

## Тема

Операції CRUD та пошук даних з використанням агрегацій у MongoDB.

## Реалізовано

- підключення Express до MongoDB Atlas через Mongoose;
- схему та модель датчика `Sensor`;
- CRUD-маршрути `/api/sensors`;
- пошук, фільтрацію, сортування та пагінацію;
- агрегації за загальним станом, містами, статусами, зарядом і шумом;
- стабільне seed-наповнення 30 датчиками;
- автоматичні перевірки `node --test`;
- налаштування Render у `render.yaml`.

## Результати перевірки

- `/health`: 200 OK, база підключена.
- `/api/sensors?page=1&limit=5`: пагінований список, total = 30.
- `/api/sensors/statistics/summary`: 30 датчиків, 15 active, 10 inactive, 5 maintenance.
- `/api/sensors/statistics/by-location`: 5 міст.
- `/api/sensors/statistics/by-status`: active 15, inactive 10, maintenance 5.
- `/api/sensors/statistics/low-battery`: 5 критичних датчиків.
- `/api/sensors/statistics/top-noise?limit=5`: 5 датчиків із найбільшим шумом.
- POST: 201, PUT: 200, DELETE: 204, повторний GET: 404.
