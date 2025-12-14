let windStatusDiv = document.querySelector("#windstatusdiv");
let uvIndexDiv = document.querySelector("#uvIndexdiv");
let timeDiv = document.querySelector("#timediv");
let searchDiv = document.querySelector("#search");
let input = document.querySelector("#cityInput");
let cityNameCountryDiv = document.querySelector("#citynameDiv");
let dateTimeDiv = document.querySelector("#dateTimeDiv");
let timediv = document.querySelector("#timediv");
let temeratureDiv = document.querySelector("#temeratureDiv");
let forcastDiv = document.querySelector(".botmid");
let humidityDiv = document.querySelector("#humidityDiv");
let visiblityDiv = document.querySelector("#visiblityDiv");
let feelslikeDiv = document.querySelector("#feelslikeDiv");
let cloud = document.querySelector("#cloud");
let forcastDetails = document.querySelector("#forcastDetails");

function uiAnimations() {
  lottie.loadAnimation({
    container: document.getElementById("windAnim"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "Wind farm.json",
  });
  lottie.loadAnimation({
    container: document.getElementById("uvAnim"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "uv index.json",
  });
  lottie.loadAnimation({
    container: document.getElementById("sunriseAnim"),
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: "Dark Mode.json",
  });
}
function loadWeatherAnimation(code) {
  let path = "";

  if (code === 0) path = "sun.json";
  else if (code <= 2) path = "cloudy.json";
  else if (code === 3) path = "cloudy.json";
  else if (code <= 48) path = "fog.json";
  else if (code <= 67) path = "rain.json";
  else if (code <= 77) path = "snow.json";
  else if (code <= 82) path = "rain.json";
  else path = "storm.json";

  // clear previous animation
  cloud.innerHTML = "";

  lottie.loadAnimation({
    container: cloud,
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: path,
  });
}
function loadForecastAnimation(code, container) {
  let path = "";

  if (code === 0) path = "sun.json";
  else if (code <= 2) path = "partly-cloudy.json";
  else if (code === 3) path = "cloudy.json";
  else if (code <= 48) path = "fog.json";
  else if (code <= 67) path = "rain.json";
  else if (code <= 77) path = "snow.json";
  else if (code <= 82) path = "showers.json";
  else path = "storm.json";

  lottie.loadAnimation({
    container,
    renderer: "svg",
    loop: true,
    autoplay: true,
    path: path,
  });
}
uiAnimations();
function getWeatherCondition(code) {
  if (code === 0) return "Clear sky";
  if (code <= 2) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if (code <= 48) return "Fog";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain showers";
  if (code <= 95) return "Thunderstorm";
  return "Unknown";
}

async function getCityWeather() {
  // input.value = "delhi";
  const city = input.value;
  // console.log(input.value);
  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    // 1️⃣ Convert City → Lat/Lon (Geocoding)
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );
    const geoData = await geoRes.json();

    if (!geoData.results) {
      alert("City not found");
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2️⃣ Fetch Weather Data
    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${latitude}` +
      `&longitude=${longitude}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,windspeed_10m,visibility,uv_index,weathercode` +
      `&daily=temperature_2m_max,temperature_2m_min,weathercode` +
      `&timezone=auto`;

    const weatherRes = await fetch(weatherUrl);
    const data = await weatherRes.json();

    // 3️⃣ Extract Current Data
    const current = data.current;
    // console.log("Current object:", current);
    // console.log("Weather code:", current.weathercode);
    loadWeatherAnimation(current.weathercode);
    forcastDetails.textContent = getWeatherCondition(current.weathercode);

    function formatDate(dateStr) {
      return new Date(dateStr).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      });
    }
    function getDayName(dateStr) {
      return new Date(dateStr).toLocaleDateString("en-IN", {
        weekday: "long",
      });
    }
    function formatTimeAMPM(dateStr) {
      return new Date(dateStr).toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    }

    cityNameCountryDiv.textContent = `${name}, ${country}`;
    dateTimeDiv.textContent = `${current.time}`;
    timeDiv.textContent = formatTimeAMPM(current.time);
    humidityDiv.textContent = `${current.relative_humidity_2m}%`;
    feelslikeDiv.innerHTML = `${current.apparent_temperature}°C`;
    temeratureDiv.innerHTML = `${current.temperature_2m}°C`;
    windStatusDiv.innerHTML = `${current.windspeed_10m} km/h`;
    visiblityDiv.innerHTML = `${(current.visibility / 1000).toFixed(1)} km`;
    uvIndexDiv.textContent = current.uv_index ?? "N/A";

    // 4️⃣ 7-Day Forecast
    let forecastHTML = "";
    data.daily.time.forEach((day, i) => {
      forecastHTML += `
          <div class="container">
                  <div class="logo">
                     <div class="forecast-icon" id="forecast-${i}"></div>
                  </div>
                  <div class="temps">
                      <p> 
                         ${data.daily.temperature_2m_max[i]}°C /   
                         ${data.daily.temperature_2m_min[i]}°C
                      </p>
                  </div>
                  <div class="dates">
                      <p>${formatDate(day)}</p>
                  </div>
                  <div class="days">
                       <p>${getDayName(day)}</p>
                  </div>
              </div>
        `;
    });

    forcastDiv.innerHTML = forecastHTML;
    data.daily.weathercode.forEach((code, i) => {
      loadForecastAnimation(code, document.getElementById(`forecast-${i}`));
    });
  } catch (error) {
    console.error(error);
    alert("Failed to fetch weather data");
  }
}

searchDiv.addEventListener("click", getCityWeather);
