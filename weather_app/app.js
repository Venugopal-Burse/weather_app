const apiKey = "0c2060cc664f0889e4a316a495a649f2";
const cityInput = document.getElementById("city-input");
const weatherInfo = document.getElementById("weather-info");

cityInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    fetchWeather(cityInput.value);
  }
});

async function fetchWeather(city) {
  if (!city) return;
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    if (!response.ok) {
      throw new Error("City not found");
    }
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherInfo.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

function displayWeather(data) {
  const { name, main, weather } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
  weatherInfo.innerHTML = `
                <h2>${name}</h2>
                <img src="${iconUrl}" alt="${
    weather[0].description
  }" class="weather-icon">
                <div class="temp">${Math.round(main.temp)}°C</div>
                <div class="humidity">Humidity: ${main.humidity}%</div>
            `;
}
