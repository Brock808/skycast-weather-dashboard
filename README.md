# SkyCast – Weather Dashboard

SkyCast is a weather dashboard built with HTML, CSS, Bootstrap and JavaScript/jQuery. It shows live weather data for any city using the free [Open-Meteo API](https://open-meteo.com/).

This is my first project working with a public API, built as practice during my studies at Noroff.

<p align="center">
  <img src="Screenshot/SkyCast1.png" alt="SkyCast1" width="65%">
  <img src="Screenshot/SkyCast2.png" alt="SkyCast2" width="65%">
</p>

**[Live demo](https://brock808.github.io/skycast-weather-dashboard/Web%20Application/)**

## Features

- **Current weather** for the selected city: temperature, feels like, humidity, wind, a weather description with icon, and the time of the last update.
- **6-day forecast** with day names, weather icons, and max/min temperatures.
- **City search** using the Open-Meteo Geocoding API (works with Enter or the Search button).
- **Favourites**: save cities, click a favourite to load its weather, and remove it with the X button.
- **°C / °F toggle** that converts all temperatures without calling the API again, with a toast notification.
- **Live clock** that updates every second.
- **Error handling**: alerts when a city is not found or the API is unavailable.

## Built with

- HTML5 and CSS3
- [Bootstrap 5.3.8](https://getbootstrap.com/)
- [Bootstrap Icons 1.13.1](https://icons.getbootstrap.com/)
- [jQuery 4.0.0](https://jquery.com/)
- [SweetAlert2](https://sweetalert2.github.io/)

All libraries are loaded from a CDN, so there is nothing to install.

## APIs

| API                                                                  | Purpose                                                                  |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) | Converts a city name into coordinates                                    |
| [Open-Meteo Forecast](https://open-meteo.com/en/docs)                | Returns the current weather and the daily forecast for those coordinates |

Both APIs are free and need no API key.

## How to run

1. Clone the repository:
   ```bash
   git clone https://github.com/Brock808/skycast-weather-dashboard.git
   ```
2. Open `Web Application/index.html` in your browser.

   Tip: in VS Code, use the **Live Server** extension for automatic reload while editing.

An internet connection is required, since the weather data and the libraries are loaded online.

## Project structure

```
skycast-weather-dashboard/
├── README.md
└── Web Application/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── weather_skycast.js
    └── logo/
        └── (logo and icon images)
```

## Author

**Marcos Cattaneo**, student at Noroff Norway.

- GitHub: [Brock808](https://github.com/Brock808)
