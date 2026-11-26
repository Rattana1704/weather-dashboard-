# Verification log

Date: 25 November 2026. This log describes checks performed on the supplied implementation. It is not a record of student work; add your own checks before submission.

## Automated checks

`npm test`: **6 tests passed, 0 failed**.

1. Celsius/Fahrenheit conversion, zero, negative and unavailable values.
2. Complete fixtures for Stockholm, London and Tokyo, matching reference current temperatures.
3. Rejection of missing current temperature and misaligned daily/hourly arrays.
4. Exact API coordinates, local-time setting and invalid coordinate rejection.
5. Hourly selection across midnight.
6. Stable daily date labels and snow/thunderstorm code mapping.

`node --check dist/app.js` and `node --check dist/guide.js`: passed.

## Browser checks performed

| Check | Observed result |
| --- | --- |
| Local preview | Dashboard served successfully after correcting the server path check. |
| Initial data source | Demo badge and fictional 25–29 November 2026 dates were visible. |
| Unit switch | Stockholm current temperature changed from 4°C to 39°F; daily cards and chart changed with it. |
| Live forecast | Stockholm loaded successfully and the source badge changed to Live forecast. |
| City search | Paris returned selectable results in France and several US states. |
| Selected result | Paris, France loaded a live forecast and Europe/Paris time-zone label. |
| Save location | Paris appeared in saved locations and remained after reload. |
| Hourly view | Displayed 24 hourly entries. Rain probability control updated the chart. |
| Project guide | Research and presentation guidance rendered with the expected headings. |
| Responsive layout | Inspected a 390×844 viewport: cards stacked, highlights formed two columns, chart labels remained readable and daily cards adapted. |
| Horizontal overflow | Document scroll width equalled viewport width at 390 pixels. |

## Checks still required before submission

- Test denied geolocation, offline requests, timeouts and deliberately unavailable storage.
- Simulate fast overlapping city searches/forecast requests under a slow connection.
- Perform complete keyboard and screen-reader checks and formal color-contrast auditing.
- Test on your target phone, browser and final hosting environment.
- Verify your GitHub repository and any GitHub Pages deployment after pushing.
- Record your English presentation; check that its actual length is at least four minutes.

The code includes timeouts, request cancellation, storage fallbacks and error notices, but these safeguards should not be described as exhaustively tested.
