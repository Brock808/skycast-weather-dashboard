$(function () {
  //Array for favourites
  let fav = [];
  // Save Data
  let weatherData = null;
  let cityData = null;
  let current = null;
  let forecastDays = [];
  //variable for check grades
  let isFahrenheit = false;

  class Location {
    constructor(name, country, latitude, longitude) {
      this.name = name;
      this.country = country;
      this.latitude = latitude;
      this.longitude = longitude;
    }
  }
  class CurrentWeather extends Location {
    constructor(
      name,
      country,
      latitude,
      longitude,
      temperature,
      feelsLike,
      humidity,
      windSpeed,
      weatherCode,
      humidityUnit,
      windUnit,
    ) {
      super(name, country, latitude, longitude);
      this.temperature = temperature;
      this.feelsLike = feelsLike;
      this.humidity = humidity;
      this.windSpeed = windSpeed;
      this.weatherCode = weatherCode;
      this.humidityUnit = humidityUnit;
      this.windUnit = windUnit;
    }
  }

  class DailyForecast extends Location {
    constructor(
      name,
      country,
      latitude,
      longitude,
      date,
      tempMax,
      tempMin,
      weatherCode,
    ) {
      super(name, country, latitude, longitude);
      this.date = date;
      this.tempMax = tempMax;
      this.tempMin = tempMin;
      this.weatherCode = weatherCode;
    }

    getDayName() {
      const date = new Date(this.date + "T00:00");
      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
      return dayName;
    }
  }

  function loadData(cityName) {
    $.ajax({
      url: `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=5&language=en`,

      success: function (data) {
        if (!data.results) {
          Swal.fire({
            text: "City does not exist",
            icon: "error",
          });
          return;
        }
        cityData = data;
        console.log(cityData);

        $.ajax({
          url: `https://api.open-meteo.com/v1/forecast?latitude=${cityData.results[0].latitude}&longitude=${cityData.results[0].longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max&forecast_days=7&timezone=auto`,

          success: function (data) {
            weatherData = data;

            current = new CurrentWeather(
              cityData.results[0].name,
              cityData.results[0].country,
              cityData.results[0].latitude,
              cityData.results[0].longitude,
              data.current.temperature_2m,
              data.current.apparent_temperature,
              data.current.relative_humidity_2m,
              data.current.wind_speed_10m,
              data.current.weather_code,
              data.current_units.relative_humidity_2m,
              data.current_units.wind_speed_10m,
            );

            // Clean the array
            forecastDays = [];

            //Refill the new array
            for (let i = 1; i < data.daily.time.length; i++) {
              forecastDays.push(
                new DailyForecast(
                  cityData.results[0].name,
                  cityData.results[0].country,
                  cityData.results[0].latitude,
                  cityData.results[0].longitude,
                  data.daily.time[i],
                  data.daily.temperature_2m_max[i],
                  data.daily.temperature_2m_min[i],
                  data.daily.weather_code[i],
                ),
              );
            }
            showData();
          },
          error: function () {
            Swal.fire({
              text: "Something went wrong. Try again later",
              icon: "warning",
            });
          },
        });
      },

      error: function () {
        Swal.fire({
          text: "Something went wrong. Try again later",
          icon: "warning",
        });
      },
    });
  }

  //Helper functions
  function weatherCodeToText(code) {
    if (code === 0) {
      return `Clear sky <i class="bi bi-sun"></i>`;
    }
    if (code === 1 || code === 2) {
      return `Partly cloudy <i class="bi bi-cloud-sun"></i>`;
    }
    if (code === 3) {
      return `Overcast <i class="bi bi-cloud"></i>`;
    }
    if (code === 45 || code === 48) {
      return `Fog <i class="bi bi-cloud-fog"></i>`;
    }
    if (code === 51 || code === 53 || code === 55) {
      return `Drizzle <i class="bi bi-cloud-drizzle"></i>`;
    }
    if (code === 56 || code === 57) {
      return `Freezing drizzle <i class="bi bi-cloud-sleet"></i>`;
    }
    if (code === 61 || code === 63 || code === 65) {
      return `Rain <i class="bi bi-cloud-rain"></i>`;
    }
    if (code === 66 || code === 67) {
      return `Freezing rain <i class="bi bi-cloud-sleet"></i>`;
    }
    if (code >= 71 && code <= 77) {
      return `Snow <i class="bi bi-snow"></i>`;
    }
    if (code >= 80 && code <= 82) {
      return `Rain showers <i class="bi bi-cloud-rain-heavy"></i>`;
    }
    if (code === 85 || code === 86) {
      return `Snow showers <i class="bi bi-cloud-snow"></i>`;
    }
    if (code === 95) {
      return `Thunderstorm <i class="bi bi-cloud-lightning"></i>`;
    }
    if (code === 96 || code === 99) {
      return `Thunderstorm with hail <i class="bi bi-cloud-lightning-rain"></i>`;
    }

    return `Unknown <i class="bi bi-question-circle"></i>`;
  }

  //Clock Function
  function liveClock() {
    let date = new Date();
    let getH = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
    let getM =
      date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
    let getS =
      date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();

    return `${getH}:${getM}:${getS}`;
  }

  //render forecast
  function loadSixDays() {
    // Clean row first
    $("#nextDaysRow").empty();

    //Make the card
    for (let i = 0; i < forecastDays.length; i++) {
      $("#nextDaysRow").append(`
    <div class="col-4">
      <div class="mainCard mb-3">
      <p class="ps-3 pt-2 fs-2">${forecastDays[i].getDayName()}</p>
      <p class="text-center fs-4">${weatherCodeToText(forecastDays[i].weatherCode)}</p>
      <p class="ps-2">Max: ${formatTemp(forecastDays[i].tempMax)}</p>
      <p class=ps-2>Min: ${formatTemp(forecastDays[i].tempMin)}</p>
      </div>
    </div>
    `);
    }
  }

  // Load data on page
  function showData() {
    if (current === null) {
      return;
    }

    //Start project
    //Update main page
    // City and country
    $("#updateCity").text(`${current.name}, ${current.country}`);

    // currentWetherNumber and text and last update
    $("#currentWetherNumber").text(`${formatTemp(current.temperature)}`);
    $("#currentWetherText").html(weatherCodeToText(current.weatherCode));
    $("#lastUpdate").text(` ${liveClock()}`);

    //Feels like/ humidity, wind
    $("#feelsLike").text(" " + formatTemp(current.feelsLike));
    $("#humidity").text(" " + current.humidity + current.humidityUnit);
    $("#wind").text(" " + current.windSpeed + " " + current.windUnit);

    //load6Days
    loadSixDays();
  }

  //load data and rest of the page
  //Clock
  setInterval(() => {
    $("#liveClock").text(liveClock());
  }, 1000);

  //search city
  $("#searchCityForm").on("submit", function (event) {
    //stop reload page
    event.preventDefault();
    //searchcity
    let city = $("#searchCityInput").val();
    loadData(city);
  });

  // Favourites section
  // Favourite render
  function renderFavourites() {
    // Clean favourites
    $("#favouriteList").empty();

    //Make the card
    for (let i = 0; i < fav.length; i++) {
      //Adding city to favourites
      $("#favouriteList").append(`
    <li class="mainCard w-75 m-2 p-2 mx-auto text-center position-relative" style="cursor:pointer"><span class="city">${fav[i]}</span><button class="removeFav btn position-absolute end-0 me-2 top-50 translate-middle-y">X</button></li>
    `);
    }
  }

  //FavoriteButton
  $("#btnSave").on("click", function () {
    //Check if is already in favourites
    if (!fav.includes(current.name)) {
      fav.push(current.name);
      renderFavourites();
    } else {
      Swal.fire({
        icon: "info",
        text: `${current.name} is already in favourites`,
      });
    }
  });

  //Check which favourite city is clicked
  $("#favouriteList").on("click", ".city", function () {
    let city = $(this).text();
    loadData(city);
  });

  //Deleting favourites
  $("#favouriteList").on("click", ".removeFav", function () {
    let cityName = $(this).closest("li").find(".city").text();

    for (let i = 0; i < fav.length; i++) {
      if (fav[i] === cityName) {
        fav.splice(i, 1);
        renderFavourites();
        Swal.fire({
          text: `${cityName} was removed`,
          icon: "success",
        });
      }
    }
  });

  //Functionality temperature button
  function formatTemp(temp) {
    if (!isFahrenheit) {
      return `${temp} °C`;
    }

    return `${((temp * 9) / 5 + 32).toFixed(1)} °F`;
  }

  $("#btnChangeGrades").on("click", function () {
    isFahrenheit = !isFahrenheit;
    showData();

    !isFahrenheit
      ? $(".toast-body").text("Temperature in °C")
      : $(".toast-body").text("Temperature in °F");

    bootstrap.Toast.getOrCreateInstance($("#toastTemp")[0]).show();
  });

  //Start with default city
  loadData("Oslo");
});
