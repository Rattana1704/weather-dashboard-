# English screen-recording script

**Target duration:** approximately 5–6 minutes at a calm pace with demonstrations.  
**Requirement:** the actual video must be at least 4 minutes. Time a rehearsal and check the finished recording.  
**Before recording:** run the application, open the reference and source files, enlarge the code font, test your microphone, and hide private windows. Use OBS Studio, Loom or PowerPoint recording. Replace any statements that do not reflect your own work.

## 0:00–0:40 — Purpose and finished result

**Show:** dashboard overview; temperature and daily forecast.

“Hello. This is Skyward, a weather dashboard and a reverse-engineering project. The purpose is to help a user understand current weather and plan the next few days, while showing how a finished example can be broken down and reconstructed.

The dashboard includes current conditions, humidity, wind, an hourly chart and a five-day forecast. It also supports city search and Celsius or Fahrenheit. All documentation and this presentation are in English. I will explain the research, implementation, testing and main problems.”

## 0:40–1:40 — Research and reverse engineering

**Show:** reference prototype, change its city and unit; show README mapping and API documentation.

“This is the reference prototype. It is an original educational example with fictional weather. It is not a commercial product. Before looking at implementation details, I can observe its behavior: selecting a city changes the current conditions and daily forecast, and changing units updates all temperatures.

These observations become requirements. The reconstructed dashboard should preserve the three reference cities, current-weather measurements, unit conversion and five daily cards.

I also researched the Open-Meteo documentation. A forecast request needs coordinates rather than just a city name. This led to a two-step search: first find matching cities, then request the forecast for the selected latitude and longitude. Showing the country and region helps avoid choosing the wrong Paris, for example.

The project uses HTML, CSS and JavaScript modules to keep the code understandable.”

## 1:40–3:10 — Implementation and examples

**Show:** project folder; weather.js; app.js; dashboard unit switch and live search.

“The project separates structure, styling, data and interaction. The HTML defines the page. The CSS controls the card layout and responsive behavior. The weather module handles conversions, weather codes, fixtures and request URLs. The app module connects controls to state and updates the interface.

The reference fixtures make the first comparison predictable. For Stockholm, the demo current temperature is four degrees Celsius. Switching to Fahrenheit shows thirty-nine degrees. The same conversion is applied to the daily cards and hourly chart.

The code always keeps the original Celsius values. This matters because converting already rounded display values back and forth can introduce errors.

Next, I can load live weather or search for a new city. Here I enter Paris and select the result in France. The source badge changes to live forecast after a successful request. Demo data remains explicitly labelled, including its fictional dates, so it cannot be mistaken for a current forecast.

The hourly chart can switch between temperature and rain probability. Saved locations are stored in this browser, and the location button asks for browser permission only when it is used.”

## 3:10–4:20 — Problems, solutions and testing

**Show:** report problem table, request cancellation code, test output, narrow-screen layout.

“One actual problem during preview was that valid local pages returned Forbidden. The server root included a trailing separator, and the path comparison added another separator. Normalizing the root before the comparison fixed the problem, and the dashboard then loaded correctly.

Another challenge is asynchronous requests. If a user changes cities quickly, an older response could arrive last. The code cancels previous requests and checks a request identifier before updating the screen.

The response validator also rejects incomplete required forecast arrays. Missing optional values display a dash. If a live request fails, the displayed forecast and its source label are preserved.

The automated tests check conversions, fixtures, malformed responses, coordinates, dates crossing midnight and weather codes. Here is the actual test result. I also check the layout at a narrow screen width. Implemented error handling and fully simulated failure tests are listed separately in the verification report.”

## 4:20–5:20 — Completion, GitHub and conclusion

**Show:** English report, verification log, GitHub guide, your repository if pushed.

“The completion phase includes the working dashboard, structured documentation, a verification log and this recording plan. The report covers research, implementation, completion, and a consolidated problems-and-solutions table.

For version control, the project includes clear GitHub instructions and a workflow for GitHub Pages. Before submitting, I need to verify that the source is pushed to my own repository. If I have not completed that step, I should state it honestly instead of showing a publication that does not exist.

This project demonstrates how observable behavior can become requirements and reusable code. The most useful lessons are keeping data separate from presentation, making errors visible, and testing assumptions with small examples.

Possible improvements are better offline support, stronger validation and more accessibility testing. My personal learning and changes are documented in the final reflection. Thank you for watching.”

## Final recording checklist

- [ ] Narration is entirely in English and describes your own work accurately.
- [ ] Recording lasts at least 4 minutes; do not rely on the suggested timestamps alone.
- [ ] Screen and code are readable; audio is clear and paced calmly.
- [ ] Show research sources, code, functioning features, problems, test evidence and conclusion.
- [ ] Show your actual GitHub repository after publication, or state that it remains pending.
- [ ] Watch the exported file before submitting its link.
