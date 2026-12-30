const cityInput = document.querySelector("#city");
const searchBtn = document.querySelector("#search");
const weatherInfo = document.querySelector("#result");
const temp = document.querySelector("#temp");
const wind = document.querySelector("#wind");

async function getWeather(city) {
  try {
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const geoData = await geoResponse.json();
    console.log(geoData);

    if (!geoData.results) {
      weatherInfo.textContent = "City not found";
      tempBox.textContent = "";
      windBox.textContent = "";
      return;
    }

    const place = geoData.results[0];
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current_weather=true`);
    const weatherData = await weatherResponse.json();
    console.log(weatherData);

    weatherInfo.textContent = `📍 ${place.name}`;
    temp.textContent = `🌡️ ${weatherData.current_weather.temperature} °C`;
    wind.textContent = `💨 ${weatherData.current_weather.windspeed} km/h`;
  } catch (error) {
    console.log(error);
    weatherInfo.textContent = "Something went wrong";
  }
}

searchBtn.addEventListener("click", () => {
  getWeather(cityInput.value);
});


