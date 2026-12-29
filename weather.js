const cityInput = document.querySelector("#city");
const searchBtn = document.querySelector("#search");
const weatherInfo = document.querySelector("#result");

async function getWeather(city) {
  try {
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geoResponse.json();
    console.log(geoData);

    if (!geoData.results) {
      weatherInfo.textContent = "City not found";
      return;
    }

    const place = geoData.results[0];
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current_weather=true`);
    const weatherData = await weatherResponse.json();
    console.log(weatherData);

    weatherInfo.textContent = `${city}: ${weatherData.current_weather.temperature} °C, wind ${weatherData.current_weather.windspeed} km/h`;
  } catch (error) {
    weatherInfo.textContent = "Something went wrong";
  }
}

searchBtn.addEventListener("click", () => {
  getWeather(cityInput.value);
});


