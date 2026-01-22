# Weather Dashboard - API Integration Project

## 📋 Project Overview

A fully responsive weather dashboard that fetches real-time weather data from a public API and displays it dynamically. Users can search for any city worldwide or use preset location buttons.

## ✨ Features

### Core Functionality
- **Real-time Weather Data**: Fetches current weather using Open-Meteo Weather API
- **City Search**: Search any city worldwide with geocoding
- **Preset Locations**: Quick access buttons for popular cities (New York, London, Tokyo, Sydney)
- **24-Hour Forecast**: Hourly weather predictions
- **7-Day Forecast**: Daily weather forecast with high/low temperatures
- **Current Weather Details**:
  - Temperature & "Feels Like" temperature
  - Weather description with emoji icons
  - Humidity percentage
  - Wind speed
  - Atmospheric pressure

### Design Features
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Gradient backgrounds, smooth animations, and intuitive layout
- **Loading States**: Visual feedback while fetching data
- **Error Handling**: User-friendly error messages for invalid searches
- **Dynamic Content**: All data loaded and updated without page reload

## 📁 File Structure

```
task 3/
├── index.html      # HTML structure and layout
├── styles.css      # Responsive styling and animations
├── script.js       # JavaScript API integration and DOM manipulation
└── README.md       # Documentation (this file)
```

## 🚀 How to Use

1. **Open in Browser**: Simply open `index.html` in any modern web browser
2. **Search by City**:
   - Type a city name in the search box
   - Press Enter or click the Search button
3. **Use Presets**:
   - Click any of the preset location buttons
   - Instant weather data loads

## 🌐 API Used

**Open-Meteo Weather API** (Free, no authentication required)
- **Base URL**: https://api.open-meteo.com/v1/forecast
- **Geocoding API**: https://geocoding-api.open-meteo.com/v1/search
- **Features**:
  - Current weather conditions
  - Hourly forecasts
  - Weekly forecasts
  - Temperature, humidity, wind speed, pressure
  - WMO Weather Codes for descriptions

## 💻 Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Flexbox, Grid, Media Queries, Animations
- **Vanilla JavaScript**: Fetch API, DOM manipulation, Event handling
- **Responsive Design**: Mobile-first approach

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## 🎨 Design Highlights

1. **Gradient Background**: Purple gradient for modern aesthetic
2. **Smooth Animations**: Fade-in, slide-down effects
3. **Card-based Layout**: Weather info organized in cards
4. **Color Scheme**: 
   - Primary: #667eea (Purple)
   - Secondary: #764ba2 (Dark Purple)
   - Accents: White backgrounds with shadows

## 🔧 JavaScript Features

### Key Functions

- `handleSearch()`: Manages search input and validation
- `getCoordinates()`: Converts city names to lat/lon coordinates
- `fetchWeather()`: Fetches weather data from API
- `displayWeather()`: Updates UI with fetched data
- `updateHourlyForecast()`: Renders 24-hour forecast
- `updateDailyForecast()`: Renders 7-day forecast
- `getWeatherDescription()`: Converts WMO codes to readable descriptions
- Error handling and loading state management

### API Integration Pattern

```javascript
// Geocoding: City name → Coordinates
getCoordinates(cityName) → {lat, lon, name}

// Weather: Coordinates → Weather Data
fetchWeather(lat, lon) → Weather Data

// Display: Weather Data → UI Update
displayWeather(data, cityName) → Rendered interface
```

## ✅ Deliverables

- ✅ Responsive webpage (works on all screen sizes)
- ✅ API data dynamically loaded (no hardcoded data)
- ✅ Real-time weather information displayed
- ✅ Interactive search functionality
- ✅ Preset location buttons
- ✅ Comprehensive forecasting (hourly + daily)
- ✅ Error handling and loading states
- ✅ Modern, polished user interface

## 🌟 Additional Features

- Weather description with emoji icons (☀️ 🌧️ ❄️ ⛈️)
- Smooth scrolling hourly forecast
- Hover effects on interactive elements
- Date and time formatting
- Animated transitions and loading spinner
- Footer with API attribution

## 📝 Notes

- API data is free and doesn't require authentication
- No API key needed
- Data updates with each new search
- All data is processed client-side
- Perfect for learning API integration with vanilla JavaScript

## 🎯 Learning Outcomes

This project demonstrates:
1. Fetching data from public APIs
2. Handling asynchronous operations (async/await)
3. DOM manipulation and updates
4. Error handling and user feedback
5. Responsive web design principles
6. Event handling and user interactions
7. Working with JSON data
8. Modern CSS layout techniques

---

**Built as a learning project for API integration and responsive web design.**
