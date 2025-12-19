const apiKey = "cda35dbeaf3f23b9a9433c36cbc3b3d2"; // Replace with your OpenWeatherMap API key

const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherResult = document.getElementById("weatherResult");
const forecastResult = document.getElementById("forecastResult");
const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

getWeatherBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") return alert("Please enter a city name");
    fetchWeather(city);
});

async function fetchWeather(city) {
    weatherResult.innerHTML = `<div class="loader"></div>`;
    forecastResult.innerHTML = "";
    getWeatherBtn.disabled = true;

    try {
        // Current Weather
        const resCurrent = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
        if (!resCurrent.ok) throw new Error("City not found");
        const dataCurrent = await resCurrent.json();
        displayCurrentWeather(dataCurrent);

        // 5-day Forecast (3-hour intervals)
        const resForecast = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);
        if (!resForecast.ok) throw new Error("Forecast not available");
        const dataForecast = await resForecast.json();
        displayForecast(dataForecast.list);
    } catch (err) {
        weatherResult.innerHTML = `<p style="color:red;">${err.message}</p>`;
        forecastResult.innerHTML = "";
    } finally {
        getWeatherBtn.disabled = false;
    }
}

function displayCurrentWeather(data) {
    weatherResult.innerHTML = `
    <div class="card">
        <h2>${data.name}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon">
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Weather: ${capitalize(data.weather[0].description)}</p>
        <p>Humidity: ${data.main.humidity}%</p>
    </div>`;
}

function displayForecast(list) {
    const dailyForecast = list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 6);

    const forecastHTML = dailyForecast.map(f => {
        const date = new Date(f.dt * 1000);
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        return `
        <div class="forecast-card">
            <h4>${date.toLocaleDateString(undefined, options)}</h4>
            <img src="https://openweathermap.org/img/wn/${f.weather[0].icon}@2x.png" alt="Weather Icon">
            <p>${capitalize(f.weather[0].description)}</p>
            <p>🌡 ${f.main.temp.toFixed(1)}°C</p>
            <p>💧 ${f.main.humidity}%</p>
        </div>`;
    }).join("");

    forecastResult.innerHTML = `<div class="forecast-container">${forecastHTML}</div>`;
}


function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function displayForecast(list) {
    const dailyForecast = list.filter(item => item.dt_txt.includes("12:00:00")).slice(0, 6);

    const forecastHTML = dailyForecast.map((f, index) => {
        const date = new Date(f.dt * 1000);
        const options = { weekday: 'short', month: 'short', day: 'numeric' };

        // Add inline animation delay for stagger effect
        return `
        <div class="forecast-card" style="animation-delay: ${index * 0.2}s">
            <h4>${date.toLocaleDateString(undefined, options)}</h4>
            <img src="https://openweathermap.org/img/wn/${f.weather[0].icon}@2x.png" alt="Weather Icon">
            <p>${capitalize(f.weather[0].description)}</p>
            <p>🌡 ${f.main.temp.toFixed(1)}°C</p>
            <p>💧 ${f.main.humidity}%</p>
        </div>`;
    }).join("");

    forecastResult.innerHTML = `<div class="forecast-container">${forecastHTML}</div>`;
}
