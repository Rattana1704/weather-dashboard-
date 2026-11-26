# Weather Dashboard — Project Report

**Name:** Rattana Rueanmoon  
**Course:** Jensen APL  
**Date:** 25 November 2026

## 1. Purpose

The purpose of this project is to create a weather dashboard that makes weather information easy to understand. Users can search for a city, view current conditions, and check hourly and five-day forecasts.

The project also provides practice in working with APIs, organising code, testing features, and documenting problems and solutions.

## 2. Research and Sources

The research focused on how weather information can be requested and displayed in a website.

Open-Meteo provides the weather data. Its geocoding API finds locations from city names. After a location is selected, its latitude and longitude are used to request a forecast. This is important because several places can have the same name.

The project includes an AI-generated educational prototype for comparison. It is a practice example rather than an independently existing commercial website.

The main research sources were:

- [Open-Meteo Forecast API](https://open-meteo.com/en/docs)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Terms and Data Use](https://open-meteo.com/en/terms)
- [MDN JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

## 3. Tools and Technologies

The project uses:  

| Tool | Purpose |
|---|---|
| HTML | Creates the page structure and controls. |
| CSS | Controls colours, spacing, and responsive layouts. |
| JavaScript | Handles searches, API requests, calculations, and page updates. |
| Open-Meteo | Supplies location and weather information. |
| Node.js | Runs the local server and automated tests. |
| Git and GitHub | Support version control and sharing the source code. |

AI assistance was used to prepare the starter implementation and draft documentation.

## 4. Implementation

The dashboard separates its code into smaller files. HTML defines the interface, CSS controls its appearance, and JavaScript modules handle data and interaction.

The main features are:

- City search with country and region information.
- Current temperature and feels-like temperature.
- Humidity, wind speed, UV index, sunrise, and sunset.
- Five-day forecasts and hourly charts.
- Celsius and Fahrenheit controls.
- Saved locations stored in the browser.

The dashboard starts in a clearly labelled demo mode. This uses fictional weather so the interface can be explored without a successful live request. Users can then load live forecasts.

Temperature values are kept in Celsius and converted for display. This avoids repeatedly converting rounded values.

## 5. Testing and Improvements

The latest automated test run completed with **six tests passed and no failures**.

The tests cover temperature conversion, demo data, incomplete forecast responses, location coordinates, hourly dates crossing midnight, and weather-code descriptions.

The existing verification log also records browser checks for city search, live forecasts, saved locations, unit switching, and a narrow-screen layout.

Further manual testing is still needed for denied location access, slow or unavailable networks, keyboard navigation, and different devices.

Possible improvements include a dark mode, stronger data validation, and better offline support.

## 6. Problems and Solutions

| Problem | Solution |
|---|---|
| Several cities have the same name. | Show the region and country before requesting weather. |
| Demo weather could be mistaken for live information. | Display a clear data-source label and fictional demo dates. |
| Missing forecast data could break the interface. | Validate required fields and display a dash for unavailable optional values. |
| An older request could overwrite a newer city selection. | Cancel previous requests and check request identifiers. |
| Temperature conversion could introduce rounding errors. | Always convert from the original Celsius values. |
| The local server initially rejected valid page paths. | Normalise the server path before checking whether a file is allowed. |

Some safeguards are implemented but still need additional failure testing.

## 7. Conclusion and Learning

The current result is a weather dashboard with city search, forecasts, unit controls, and a responsive layout. GitHub publication has been left for later, and the required English video still needs to be recorded.

Personal reflection 

My main learning from this project was understanding how HTML, CSS, and JavaScript work together to create a weather dashboard. HTML gives the page its structure, CSS controls its appearance, and JavaScript makes the features interactive. Studying the separate files helped me understand each part more clearly.

I also learned how an API connects an application to information from another service. In this project, city search finds matching locations, and the selected location’s coordinates are used to request weather data. This showed me why a city name alone is not always enough, especially when several places have the same name.

Another important lesson was the difference between demo data and live weather. The dashboard needs clear labels so users understand what they are viewing. I also learned why temperature conversion should use the original values and why missing data needs to be handled carefully.

Another important lesson was the difference between demo data and live weather. The dashboard needs clear labels so users understand what they are viewing. I also learned why temperature conversion should use the original values and why missing data needs to be handled carefully.

The project helped me understand that development includes planning, research, testing, and documentation. Explaining the dashboard in simple words also helped me identify which parts I understood and which parts needed more study.
