# WhereFirst

Can't decide where to go next? WhereFirst helps you compare your options and start packing.

## What is it

WhereFirst is a web app made with Vue.js. Enter two countries and get a side by side comparison of country info, languages, timezones, and weather conditions — everything you need to make your next trip decision.

## Features

- 🌍 Compare two destinations side by side
- 🌤️ Live weather data including temperature, humidity, wind and UV index
- 📅 Monthly climate averages to find the best time to visit
- 🗺️ Explore all countries in the Explore page
- 💫 Glassmorphism UI with aurora background

## Screenshots

![Home Page](screenshots/home.png)
![Compare Page](screenshots/compare.png)
![Explore Page](screenshots/explore.png)

## Tech Stack

- Vue 3 with Composition API
- TypeScript
- Vite
- Vue Router
- HeroIcons

## APIs Used

- **RestCountries** — country info, flags, languages, timezones
- **Open-Meteo** — current weather and forecast
- **Open-Meteo Archive** — historical climate data for monthly averages
- **Open-Meteo Geocoding** — convert capital city names to coordinates

## Roadmap

- [ ] Currency converter
- [ ] Trip planner with budget estimator
- [ ] Search and filter on Explore page
- [ ] Winner recommendation on Compare page
- [ ] Mobile responsive design

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
