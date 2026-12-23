# Acoustic Watch MongoDB API

Express API for the Acoustic Watch sensor project.

## Run locally

Requires Node.js 18.11 or later.

```bash
npm install
npm run dev
```

The server listens on `http://localhost:3000` by default. Set the `PORT`
environment variable to use a different port.

## Endpoints

| Method | Path | Result |
| --- | --- | --- |
| GET | `/` | API running message |
| GET | `/api/sensors` | All sensors; supports `status` and `district` query filters |
| GET | `/api/sensors/stats` | Sensor totals, status counts, and average noise level |
| GET | `/api/sensors/:id` | A sensor by ID, or `404` if it does not exist |
| POST | `/api/sensors` | Create a sensor |
| PUT | `/api/sensors/:id` | Fully update a sensor |
| DELETE | `/api/sensors/:id` | Delete a sensor |

Example requests:

```bash
curl http://localhost:3000/api/sensors
curl http://localhost:3000/api/sensors/1
```

## Deploy to Render

Create a **Web Service** connected to this repository and set its **Root
Directory** to `lab-11/acoustic-watch-server`. Use `npm install` as the build
command and `npm start` as the start command. The server reads Render's `PORT`
environment variable and listens on `0.0.0.0`.
