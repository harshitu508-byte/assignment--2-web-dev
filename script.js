const apiKey = "0dae6058eeab8ce06f3f1ea94ee0ba2d";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");
const historyDiv = document.getElementById("history");
const consoleOutput = document.getElementById("consoleOutput");

// Utility function to log in UI console
function log(message) {
  console.log(message);
  consoleOutput.innerHTML += `<p>${message}</p>`;
}

// Save to local storage
function saveToHistory(city) {
  let cities = JSON.parse(localStorage.getItem("cities")) || [];

  if (!cities.includes(city)) {
    cities.push(city);
    localStorage.setItem("cities", JSON.stringify(cities));
  }

  renderHistory();
}

// Load history on page load
function renderHistory() {
  historyDiv.innerHTML = "";
  let cities = JSON.parse(localStorage.getItem("cities")) || [];

  cities.forEach(city => {
    const btn = document.createElement("button");
    btn.textContent = city;
    btn.onclick = () => fetchWeather(city);
    historyDiv.appendChild(btn);
  });
}

// ------------------------------
// Async/Await Version
// ------------------------------
async function fetchWeather(city) {
  weatherResult.innerHTML = "";
  consoleOutput.innerHTML = "";

  log("Sync Start");

  if (!city) {
    weatherResult.innerHTML = "<p style='color:red'>Please enter a city</p>";
    return;
  }

  try {
    log("[ASYNC] Start fetching");

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    log("Promise (Microtask)");

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    log("[ASYNC] Data received");

    displayWeather(data);
    saveToHistory(city);

  } catch (error) { 
    weatherResult.innerHTML = `<p style='color:red'>${error.message}</p>`;
  }

  log("Sync End");

  setTimeout(() => {
    log("setTimeout (Macrotask)");
  }, 0);
}

// Display weather data
function displayWeather(data) {
  weatherResult.innerHTML = `
    <p><strong>City:</strong> ${data.name}</p>
    <p><strong>Temp:</strong> ${data.main.temp} °C</p>
    <p><strong>Weather:</strong> ${data.weather[0].description}</p>
    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    <p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
  `;
}

// Event Listener
searchBtn.addEventListener("click", () => {
  fetchWeather(cityInput.value.trim());
});

// Load history on start
renderHistory();