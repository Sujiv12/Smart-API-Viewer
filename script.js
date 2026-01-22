// Weather API Integration Script

const API_BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const weatherContainer = document.getElementById('weatherContainer');
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const locationText = document.getElementById('locationText');
const presetBtns = document.querySelectorAll('.preset-btn');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const city = btn.getAttribute('data-city');
        const lat = btn.getAttribute('data-lat');
        const lon = btn.getAttribute('data-lon');
        fetchWeather(lat, lon, city);
    });
});

// Search Handler
async function handleSearch() {
    const cityName = searchInput.value.trim();
    
    if (!cityName) {
        showError('Please enter a city name');
        return;
    }

    try {
        showLoading();
        clearError();
        
        // Get coordinates from city name
        const coordinates = await getCoordinates(cityName);
        
        if (coordinates) {
            await fetchWeather(coordinates.lat, coordinates.lon, coordinates.name);
            searchInput.value = '';
        }
    } catch (error) {
        showError('Error searching city. Please try again.');
        console.error(error);
    }
}

// Get Coordinates from City Name
async function getCoordinates(cityName) {
    try {
        const response = await fetch(`${GEOCODING_API}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`);
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            const result = data.results[0];
            return {
                lat: result.latitude,
                lon: result.longitude,
                name: result.name + (result.admin1 ? ', ' + result.admin1 : '') + (result.country ? ', ' + result.country : '')
            };
        } else {
            showError('City not found. Please try another search.');
            return null;
        }
    } catch (error) {
        console.error('Geocoding error:', error);
        showError('Unable to find city. Please try again.');
        return null;
    }
}

// Fetch Weather Data
async function fetchWeather(latitude, longitude, cityName) {
    try {
        showLoading();
        clearError();

        const params = new URLSearchParams({
            latitude: latitude,
            longitude: longitude,
            current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl',
            hourly: 'temperature_2m,weather_code',
            daily: 'weather_code,temperature_2m_max,temperature_2m_min',
            temperature_unit: 'celsius',
            wind_speed_unit: 'kmh',
            forecast_days: 7
        });

        const response = await fetch(`${API_BASE_URL}?${params}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();
        displayWeather(data, cityName);
        hideLoading();

    } catch (error) {
        hideLoading();
        showError('Error fetching weather data. Please try again.');
        console.error('Weather API error:', error);
    }
}

// Display Weather Data
function displayWeather(data, cityName) {
    const current = data.current;
    const hourly = data.hourly;
    const daily = data.daily;

    // Update Location
    locationText.textContent = `Current location: ${cityName}`;

    // Update Current Weather
    document.getElementById('cityName').textContent = cityName;
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById('temperature').textContent = `${current.temperature_2m}°C`;
    document.getElementById('weatherDescription').textContent = getWeatherDescription(current.weather_code);
    document.getElementById('feelsLike').textContent = `${current.apparent_temperature}°C`;
    document.getElementById('humidity').textContent = `${current.relative_humidity_2m}%`;
    document.getElementById('windSpeed').textContent = `${current.wind_speed_10m} km/h`;
    document.getElementById('pressure').textContent = `${current.pressure_msl} mb`;

    // Update Hourly Forecast
    updateHourlyForecast(hourly);

    // Update Daily Forecast
    updateDailyForecast(daily);

    // Show Weather Container
    weatherContainer.classList.remove('hidden');
}

// Update Hourly Forecast
function updateHourlyForecast(hourly) {
    const forecastContainer = document.getElementById('hourlyForecast');
    forecastContainer.innerHTML = '';

    const now = new Date();
    const startIndex = Math.floor((now.getTime() - new Date(hourly.time[0]).getTime()) / (1000 * 60 * 60));

    // Display next 24 hours
    for (let i = startIndex; i < Math.min(startIndex + 24, hourly.time.length); i++) {
        if (i >= 0) {
            const time = new Date(hourly.time[i]);
            const temp = hourly.temperature_2m[i];
            const code = hourly.weather_code[i];
            const desc = getWeatherDescription(code);

            const hourlyItem = document.createElement('div');
            hourlyItem.className = 'hourly-item';
            hourlyItem.innerHTML = `
                <div class="hourly-item-time">${time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
                <div class="hourly-item-temp">${temp}°</div>
                <div class="hourly-item-desc">${desc}</div>
            `;
            forecastContainer.appendChild(hourlyItem);
        }
    }
}

// Update Daily Forecast
function updateDailyForecast(daily) {
    const forecastContainer = document.getElementById('dailyForecast');
    forecastContainer.innerHTML = '';

    for (let i = 0; i < daily.time.length; i++) {
        const date = new Date(daily.time[i]);
        const high = daily.temperature_2m_max[i];
        const low = daily.temperature_2m_min[i];
        const code = daily.weather_code[i];
        const desc = getWeatherDescription(code);

        const dailyItem = document.createElement('div');
        dailyItem.className = 'daily-item';
        dailyItem.innerHTML = `
            <div class="daily-item-date">${date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
            <div class="daily-item-temps">
                <span class="daily-item-high">${high}°</span>
                <span class="daily-item-low">${low}°</span>
            </div>
            <div class="daily-item-desc">${desc}</div>
        `;
        forecastContainer.appendChild(dailyItem);
    }
}

// Get Weather Description from WMO Code
function getWeatherDescription(code) {
    const weatherCodes = {
        0: '☀️ Clear',
        1: '🌤️ Mostly Clear',
        2: '⛅ Partly Cloudy',
        3: '☁️ Cloudy',
        45: '🌫️ Foggy',
        48: '🌫️ Depositing Rime Fog',
        51: '🌧️ Light Drizzle',
        53: '🌧️ Moderate Drizzle',
        55: '🌧️ Dense Drizzle',
        61: '🌧️ Slight Rain',
        63: '🌧️ Moderate Rain',
        65: '⛈️ Heavy Rain',
        71: '❄️ Slight Snow',
        73: '❄️ Moderate Snow',
        75: '❄️ Heavy Snow',
        77: '❄️ Snow Grains',
        80: '🌧️ Slight Rain Showers',
        81: '🌧️ Moderate Rain Showers',
        82: '⛈️ Violent Rain Showers',
        85: '❄️ Slight Snow Showers',
        86: '❄️ Heavy Snow Showers',
        95: '⛈️ Thunderstorm',
        96: '⛈️ Thunderstorm with Hail',
        99: '⛈️ Thunderstorm with Heavy Hail'
    };

    return weatherCodes[code] || '🌦️ Unknown';
}

// UI Helpers
function showLoading() {
    loadingElement.classList.remove('hidden');
    weatherContainer.classList.add('hidden');
    errorElement.classList.add('hidden');
}

function hideLoading() {
    loadingElement.classList.add('hidden');
}

function showError(message) {
    errorMessage.textContent = message;
    errorElement.classList.remove('hidden');
    weatherContainer.classList.add('hidden');
    loadingElement.classList.add('hidden');
}

function clearError() {
    errorElement.classList.add('hidden');
}

// Initialize with default city on page load
window.addEventListener('load', () => {
    // Optionally load a default city
    console.log('Weather Dashboard ready! Enter a city name or click a preset location.');
});
