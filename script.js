// ✅ Replace with your OpenWeatherMap API key
const API_KEY = "740693d5d2137814e9e1e07cbdd1a9c8";

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const weatherCard = document.getElementById("weatherCard");
  const errorDiv = document.getElementById("error");

  if (!city) {
    showError("Please enter a city name.");
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    displayWeather(data);
    weatherCard.classList.remove("hidden");
    errorDiv.classList.add("hidden");
  } catch (err) {
    showError("Could not retrieve weather data. Try another city.");
    weatherCard.classList.add("hidden");
  }
}

function displayWeather(data) {
  document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("dateToday").textContent = new Date().toDateString();
  document.getElementById("temp").textContent = Math.round(data.main.temp);
  document.getElementById("humidity").textContent = data.main.humidity;
  document.getElementById("wind").textContent = Math.round(data.wind.speed * 3.6); // m/s to km/h
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}

function showError(message) {
  const errorDiv = document.getElementById("error");
  errorDiv.textContent = message;
  errorDiv.classList.remove("hidden");
}
