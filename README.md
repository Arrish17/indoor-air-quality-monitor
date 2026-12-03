# Indoor Air Quality Monitor / CGS Green Project

This project is a working React and TypeScript dashboard for monitoring indoor environmental conditions. It brings air-quality readings, device status, and a seven-day outlook into a single mobile-friendly interface. The dashboard was developed as part of an air-quality monitoring project at CGS Green Sustainergy.

## Features

- **Air-quality dashboard:** View CO₂, TOC, temperature, and humidity at a glance.
- **Device status:** Check the monitor’s connection indicator and last update time.
- **Forecast visualisation:** Explore a seven-day outlook, an air-quality summary, and a habitability score.

## Data and integration

The dashboard runs with simulated sensor readings and sample forecast values, so it can be explored without hardware. Reading updates are handled in `src/hooks/useDeviceData.ts`, the integration point for a live sensor feed. The forecast view renders supplied values and can be connected to a forecasting service as a separate step.

## Run locally

With Node.js and npm installed, run:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production build, run `npm run build`.

## Project structure

| File | Responsibility |
| --- | --- |
| `src/hooks/useDeviceData.ts` | Device state, sample measurements, and reading updates |
| `src/components/Dashboard.tsx` | Dashboard layout and composition |
| `src/components/PredictionCard.tsx` | Forecast charts and air-quality summary |

**Stack:** React, TypeScript, Vite, Tailwind CSS, and Recharts.

## Screenshots

| Air-quality dashboard | Seven-day outlook |
| --- | --- |
| ![Dashboard displaying sample air-quality readings](docs/images/dashboard-demo.jpg) | ![Forecast view displaying sample values](docs/images/forecast-demo.jpg) |

![Indoor air-quality monitor hardware prototype](docs/images/hardware-prototype.jpg)

*Hardware prototype developed as part of the team project.*
