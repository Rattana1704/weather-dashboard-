# Skyward — Weather Dashboard

A responsive weather dashboard and documented reverse-engineering exercise. All interface text, documentation, and recording materials are in English.

## Run locally

Requires a current Node.js LTS release. No dependency installation or API key is needed for the educational, non-commercial Open-Meteo endpoints used here.

```sh
npm start
```

Open http://127.0.0.1:4173 in your browser. Use an HTTP server rather than opening index.html directly, because the application uses JavaScript modules. To choose a different port: `PORT=4180 npm start`.

```sh
npm test
```

## Features

- Current temperature, feels-like temperature, humidity, wind, daily UV maximum, sunrise and sunset.
- City search with region and country disambiguation.
- Five-day forecast and 24-hour temperature/rain-probability charts.
- Celsius/Fahrenheit display conversion.
- Optional browser location lookup, initiated only when you click the location button.
- Saved cities and unit preferences in browser-local storage.
- Explicitly labelled demo fixtures for Stockholm, London, and Tokyo.
- Responsive interface and in-app project guide.

The dashboard starts in **demo mode** so a predictable reference is available even offline. The fictional demo dates are 25–29 November 2026. Click **Load live weather** or select a search result to fetch a current forecast. Errors preserve the currently displayed forecast and its source label. A forecast is model data, not a guaranteed observation.

## Reverse-engineering scope

The original educational reference is at [dist/reference/index.html](dist/reference/index.html). It is a small, finished, AI-generated prototype using fixed fixtures. The exercise is to infer requirements from its visible behavior, recreate the core features, compare results, and extend the design. No commercial product or proprietary code was reverse engineered. Both source files are available for learning; try observing the reference before inspecting its code.

| Reference feature | Reconstructed behavior | Added capability |
| --- | --- | --- |
| Three-city dropdown | Saved-city buttons | Global city search |
| Current conditions | Current weather card | UV, sunrise and sunset |
| Celsius/Fahrenheit buttons | Shared unit control | Hourly chart conversion |
| Five daily cards | Five-day forecast | Rain probability |
| Fixed fixtures | Explicit demo mode | Open-Meteo live forecast |

## Project files

- `dist/` — complete static website, ready for hosting.
- `dist/weather.js` — data validation, fixtures, API URLs and pure helpers.
- `dist/app.js` — UI state, requests, event handlers and rendering.
- `dist/icons.js` — original vector illustrations.
- `docs/PROJECT_REPORT.md` — all four required project phases and conclusion.
- `docs/VIDEO_SCRIPT.md` — English narration and screen-recording plan.
- `docs/GITHUB_GUIDE.md` — GitHub publication and troubleshooting.
- `docs/VERIFICATION.md` — actual checks and remaining verification limits.
- `tests/` — dependency-free Node.js tests.
- `.github/workflows/` — test and optional GitHub Pages deployment workflows.

Public downloadable copies of the documentation are in `dist/docs/`. After editing the originals, run `npm run sync-docs` to keep the downloads current.

## Submission checklist

- [ ] Read the code, reproduce the comparison exercise, and personalize the report.
- [ ] Add your own name, course details, and personal reflection.
- [ ] Repeat tests on your own computer and update the verification log.
- [ ] Push to your own GitHub repository.
- [ ] Record a clear English screen recording of at least four minutes.
- [ ] Check video duration and submit the requested repository/video links.

The included narration is a draft to rehearse, not a completed video. GitHub publication requires your chosen repository and account access. Sites hosting and GitHub hosting are separate services.

## Sources and data use

- [Open-Meteo Forecast API](https://open-meteo.com/en/docs)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo terms](https://open-meteo.com/en/terms)
- [GitHub Pages documentation](https://docs.github.com/en/pages)
- [MDN JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

Open-Meteo weather data requires attribution; the dashboard includes it. Check the provider's current terms and commercial API options before commercial use. City queries and forecast coordinates are sent to Open-Meteo. Clicking the location button requests browser permission; if granted, the forecast request uses your coordinates. Saved cities remain local to your browser. Fonts use Google Fonts with system fallbacks. There is no account system or analytics.
