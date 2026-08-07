# 🌦️ WeatherVane

> A full-stack weather application providing real-time weather data, forecasts, air quality, location search, favorites, search history, authentication, and dynamic weather animations.

WeatherVane is a modern full-stack weather application built with **React, Node.js, Express, MongoDB, and OpenWeather APIs**.

The application allows users to search for locations, retrieve current weather conditions, view forecasts and air-quality information, use their current GPS location, save favorite cities, manage search history, and customize temperature units and themes.

---

## ✨ Features

### 🌤️ Weather Information

* Current weather conditions
* Temperature
* Feels-like temperature
* Weather description
* Humidity
* Wind information
* Visibility
* UV index
* Sunrise and sunset
* Atmospheric information
* Dynamic weather icons

### 📅 Weather Forecast

* Hourly forecast
* Weekly forecast
* Detailed forecast information
* Temperature trends
* Weather condition visualization

### 🌫️ Air Quality

* Air quality information
* Air quality index
* Pollutant information
* Location-based air-quality data

### 📍 Location Services

* Search locations by name
* Reverse geocoding
* Detect current location using browser geolocation
* Latitude and longitude based weather lookup
* Location selection and persistence

### ⭐ Favorite Cities

Authenticated users can:

* Add cities to favorites
* View favorite cities
* Remove favorite cities
* Quickly access saved locations

Favorite locations are stored per user in MongoDB.

### 🕘 Search History

Authenticated users can:

* View previous location searches
* Delete individual history entries
* Clear complete search history

Search history is associated with the authenticated user.

### 🔐 Authentication

* User registration
* User login
* JWT authentication
* Protected routes
* User profile
* Profile updates
* Password hashing with bcrypt
* Persistent authentication using local storage

### 🌡️ Temperature Units

Users can switch between:

* Celsius / Metric
* Fahrenheit / Imperial

The selected unit is persisted locally.

### 🌓 Theme System

The application supports:

* Light theme
* Dark theme
* System theme
* Automatic system theme detection
* Persistent theme preference

### 🎬 Dynamic Weather Animations

Weather conditions dynamically control the visual background.

Supported animation states include:

* ☀️ Clear sky
* ☁️ Clouds
* 🌧️ Rain
* ❄️ Snow
* ⛈️ Thunderstorm
* 🌫️ Fog
* 🌙 Night

The `BackgroundManager` determines the appropriate animated environment based on the current weather conditions.

### 📱 Responsive Interface

The application is designed for:

* Desktop
* Tablet
* Mobile

The interface uses reusable components and responsive layouts throughout the application.

---

# 🧰 Tech Stack

## Frontend

| Technology            | Purpose             |
| --------------------- | ------------------- |
| React 19              | User interface      |
| Vite                  | Frontend build tool |
| React Router          | Application routing |
| Axios                 | HTTP requests       |
| Tailwind CSS          | Styling             |
| Lucide / Lucide React | Icons               |
| React Icons           | Additional icons    |

## Backend

| Technology         | Purpose                    |
| ------------------ | -------------------------- |
| Node.js            | Runtime                    |
| Express.js         | REST API                   |
| MongoDB            | Database                   |
| Mongoose           | MongoDB ODM                |
| Axios              | External API communication |
| JWT                | Authentication             |
| bcrypt / bcryptjs  | Password hashing           |
| Helmet             | HTTP security headers      |
| CORS               | Cross-origin requests      |
| Express Rate Limit | API rate limiting          |
| dotenv             | Environment configuration  |

## External Services

* OpenWeather API
* MongoDB
* Browser Geolocation API

---

# 🏗️ Project Architecture

```text
WeatherVane/
│
├── client/
│   ├── public/
│   │
│   ├── src/
│   │   ├── animations/
│   │   │   ├── BackgroundManager.jsx
│   │   │   ├── ClearSky.jsx
│   │   │   ├── Clouds.jsx
│   │   │   ├── Fog.jsx
│   │   │   ├── Night.jsx
│   │   │   ├── Rain.jsx
│   │   │   ├── Snow.jsx
│   │   │   └── Thunderstorm.jsx
│   │   │
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── AuthModal.jsx
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── SearchBar.jsx
│   │   │   │   └── WeatherIcon.jsx
│   │   │   │
│   │   │   ├── layout/
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Layout.jsx
│   │   │   │   └── Navbar.jsx
│   │   │   │
│   │   │   └── weather/
│   │   │       ├── AirQuality.jsx
│   │   │       ├── CurrentWeather.jsx
│   │   │       ├── HourlyForecast.jsx
│   │   │       ├── HumidityCard.jsx
│   │   │       ├── SunriseSunset.jsx
│   │   │       ├── UVIndex.jsx
│   │   │       ├── VisibilityCard.jsx
│   │   │       ├── WeatherCard.jsx
│   │   │       ├── WeatherDetails.jsx
│   │   │       ├── WeeklyForecast.jsx
│   │   │       └── WindCard.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   ├── LocationContext.jsx
│   │   │   ├── ThemeContext.jsx
│   │   │   └── WeatherContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Favorites.jsx
│   │   │   ├── History.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── Settings.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── favoritesService.js
│   │   │   ├── forecastService.js
│   │   │   ├── historyService.js
│   │   │   ├── locationService.js
│   │   │   └── weatherService.js
│   │   │
│   │   ├── utils/
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   ├── database.js
│   │   ├── env.js
│   │   └── weatherApi.js
│   │
│   ├── controllers/
│   │   ├── airQualityController.js
│   │   ├── favoritesController.js
│   │   ├── forecastController.js
│   │   ├── geocodeController.js
│   │   ├── userController.js
│   │   └── weatherController.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── cache.js
│   │   ├── errorHandler.js
│   │   ├── logger.js
│   │   └── validate.js
│   │
│   ├── models/
│   │   ├── FavoriteCity.js
│   │   ├── SearchHistory.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── favorites.routes.js
│   │   ├── forecast.routes.js
│   │   ├── location.routes.js
│   │   ├── user.routes.js
│   │   └── weather.routes.js
│   │
│   ├── services/
│   │   ├── cache.service.js
│   │   ├── forecast.service.js
│   │   ├── geocode.service.js
│   │   └── weather.service.js
│   │
│   ├── utils/
│   │   ├── apiError.js
│   │   ├── asyncHandler.js
│   │   └── generateToken.js
│   │
│   ├── server.js
│   └── package.json
│
└── .gitignore
```

---

# 🏛️ System Architecture

```text
                         ┌───────────────────┐
                         │       User        │
                         └─────────┬─────────┘
                                   │
                                   ▼
                         ┌───────────────────┐
                         │   React Client    │
                         │      + Vite       │
                         └─────────┬─────────┘
                                   │
                                Axios
                                   │
                                   ▼
                         ┌───────────────────┐
                         │  Express Backend  │
                         └─────────┬─────────┘
                                   │
             ┌─────────────────────┼─────────────────────┐
             │                     │                     │
             ▼                     ▼                     ▼
       Weather API             MongoDB              Middleware
       OpenWeather             Database          Auth / Cache /
                                                Validation /
                                                Rate Limit
             │                     │
             ▼                     ▼
       Weather Data         Users / Favorites /
       Forecasts            Search History
       Air Quality
       Geocoding
```

---

# 🔄 Weather Data Flow

```text
User selects location
        │
        ▼
LocationContext
        │
        ▼
WeatherContext
        │
        ├───────────────┐
        ▼               ▼
Current Weather      Forecast
        │               │
        └───────┬───────┘
                ▼
         Express API
                │
                ▼
        Weather Services
                │
                ▼
        OpenWeather API
                │
                ▼
          Weather Data
                │
                ▼
        React Components
                │
                ▼
       Weather Dashboard
```

---

# 📍 Location Flow

WeatherVane supports both manual location search and browser-based geolocation.

```text
                 Location
                    │
          ┌─────────┴─────────┐
          │                   │
          ▼                   ▼
    Search Location       Current GPS
          │                   │
          ▼                   ▼
   Geocoding API       Browser Geolocation
          │                   │
          └─────────┬─────────┘
                    ▼
             Selected Place
                    │
                    ▼
            WeatherContext
                    │
                    ▼
             Weather Data
```

---

# 🔐 Authentication Flow

```text
                 User
                  │
          ┌───────┴────────┐
          │                │
          ▼                ▼
       Register           Login
          │                │
          └───────┬────────┘
                  ▼
             Express API
                  │
                  ▼
            Validate User
                  │
                  ▼
            bcrypt Password
                  │
                  ▼
             Generate JWT
                  │
                  ▼
            React Client
                  │
                  ▼
          Store Auth Token
                  │
                  ▼
       Protected API Requests
```

JWT-protected functionality includes:

* Profile
* Profile updates
* Favorites
* Search history

---

# 🌦️ Dynamic Weather Backgrounds

WeatherVane includes a dedicated animation system.

```text
Weather Condition
        │
        ▼
BackgroundManager
        │
 ┌──────┼────────┬─────────┬──────────┐
 ▼      ▼        ▼         ▼          ▼
Clear  Clouds   Rain      Snow   Thunderstorm
 │      │        │         │          │
 ▼      ▼        ▼         ▼          ▼
Clear  Clouds   Rain      Snow   Thunderstorm
Sky    Animation Animation Animation Animation
```

Additional environments:

* Fog
* Night

This allows the interface to visually respond to the current weather rather than displaying only static weather information.

---

# 📊 Weather Dashboard

The dashboard combines multiple weather data components.

### Current Conditions

* Current temperature
* Weather description
* Weather icon
* Feels-like temperature

### Weather Details

* Humidity
* Wind
* Visibility
* UV index
* Sunrise
* Sunset

### Forecast

* Hourly forecast
* Weekly forecast

### Air Quality

* Air-quality information
* Pollutant data

---

# 🔌 REST API

The backend exposes the following API groups.

## Weather

### Current Weather

```http
GET /api/weather/current
```

Returns current weather information for the requested coordinates.

### Air Quality

```http
GET /api/weather/air-quality
```

Returns air-quality information for the requested coordinates.

---

## Forecast

```http
GET /api/forecast
```

Returns forecast information for a location.

---

## Location

### Search

```http
GET /api/location/search
```

Searches for locations using the geocoding service.

### Reverse Geocoding

```http
GET /api/location/reverse
```

Converts latitude and longitude into location information.

---

## Authentication & Users

### Register

```http
POST /api/users/register
```

Creates a new user account.

### Login

```http
POST /api/users/login
```

Authenticates an existing user and returns a JWT.

### Profile

```http
GET /api/users/profile
```

Returns the authenticated user's profile.

### Update Profile

```http
PUT /api/users/profile
```

Updates authenticated user information.

---

## Search History

### Get History

```http
GET /api/users/history
```

Returns the user's search history.

### Clear History

```http
DELETE /api/users/history
```

Removes the user's search history.

### Delete History Item

```http
DELETE /api/users/history/:id
```

Deletes a specific history entry.

---

## Favorites

### Get Favorites

```http
GET /api/favorites
```

Returns the authenticated user's favorite cities.

### Add Favorite

```http
POST /api/favorites
```

Adds a city to favorites.

### Remove Favorite

```http
DELETE /api/favorites/:id
```

Removes a favorite city.

---

# 🗄️ Database Models

## User

```text
User
│
├── name
├── email
├── password
├── unit
├── theme
├── createdAt
└── updatedAt
```

Passwords are hashed before being stored.

Supported temperature units:

```text
metric
imperial
```

Supported themes:

```text
light
dark
```

---

## Favorite City

```text
FavoriteCity
│
├── user
├── cityName
├── country
├── state
├── lat
├── lon
├── createdAt
└── updatedAt
```

A unique database index prevents the same user from storing duplicate coordinates as favorites.

---

## Search History

```text
SearchHistory
│
├── user
├── cityName
├── country
├── lat
├── lon
├── createdAt
└── updatedAt
```

Search history is indexed by user and creation time for efficient retrieval.

---

# ⚡ API Performance

The backend includes caching middleware for frequently requested external data.

Caching is applied to:

* Current weather
* Air quality
* Forecasts
* Location search
* Reverse geocoding

Example cache durations include:

```text
Current Weather      → 10 minutes
Air Quality          → 10 minutes
Forecast             → 15 minutes
Location Search      → 60 minutes
Reverse Geocoding    → 60 minutes
```

This reduces unnecessary external API requests and improves response performance.

---

# 🛡️ Backend Security

The server includes several security and reliability mechanisms.

### Helmet

Adds HTTP security headers.

### CORS

Restricts cross-origin access to the configured client application.

### Rate Limiting

Protects the API from excessive requests.

Default configuration:

```text
Window: 15 minutes
Limit: 100 requests
```

### Authentication Middleware

JWT-based route protection ensures that private resources can only be accessed by authenticated users.

### Input Validation

The backend validates:

* Coordinates
* Registration data
* Login data
* Favorite city data

### Password Security

Passwords are hashed using bcrypt before being persisted.

---

# 🧱 Backend Architecture

The backend follows a layered architecture:

```text
Request
   │
   ▼
Routes
   │
   ▼
Middleware
   │
   ├── Authentication
   ├── Validation
   ├── Cache
   └── Rate Limiting
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ├── Weather Service
   ├── Forecast Service
   ├── Geocode Service
   └── Cache Service
   │
   ▼
External APIs / MongoDB
```

This separation keeps routing, business logic, external API communication, and database operations organized.

---

# ⚙️ Environment Variables

Create a `.env` file inside the `server` directory.

```env
NODE_ENV=development

PORT=5000

CLIENT_URL=http://localhost:5173

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

JWT_EXPIRES_IN=7d

OPENWEATHER_API_KEY=your_openweather_api_key

OPENWEATHER_BASE_URL=https://api.openweathermap.org

RATE_LIMIT_WINDOW_MS=900000

RATE_LIMIT_MAX=100
```

### Required Variables

| Variable              | Description                 |
| --------------------- | --------------------------- |
| `MONGO_URI`           | MongoDB connection string   |
| `JWT_SECRET`          | Secret used for JWT signing |
| `OPENWEATHER_API_KEY` | OpenWeather API key         |

### Optional Variables

| Variable               | Default         |
| ---------------------- | --------------- |
| `NODE_ENV`             | `development`   |
| `PORT`                 | `5000`          |
| `JWT_EXPIRES_IN`       | `7d`            |
| `OPENWEATHER_BASE_URL` | OpenWeather API |
| `RATE_LIMIT_WINDOW_MS` | `15 minutes`    |
| `RATE_LIMIT_MAX`       | `100`           |

---

# 🚀 Getting Started

## Prerequisites

Make sure the following are installed:

* Node.js
* npm
* MongoDB
* OpenWeather API key

---

## 1. Clone the Repository

```bash
git clone https://github.com/Nandhazz28/weather-application.git
```

```bash
cd weather-application
```

---

## 2. Install Backend Dependencies

```bash
cd server
npm install
```

---

## 3. Configure Environment Variables

Create:

```text
server/.env
```

Add the required MongoDB, JWT, and OpenWeather configuration.

---

## 4. Start the Backend

Development:

```bash
npm run dev
```

Production-style start:

```bash
npm start
```

The backend uses the port defined by `PORT`, defaulting to:

```text
5000
```

---

## 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

---

## 6. Start the Frontend

```bash
npm run dev
```

Vite will provide the local development URL.

---

# 📦 Available Scripts

## Client

### Development

```bash
npm run dev
```

Starts the Vite development server.

### Build

```bash
npm run build
```

Creates the optimized frontend build.

### Preview

```bash
npm run preview
```

Previews the generated build.

### Lint

```bash
npm run lint
```

Runs ESLint.

---

## Server

### Development

```bash
npm run dev
```

Starts the backend with Nodemon.

### Start

```bash
npm start
```

Starts the backend using Node.js.

---

# 🧩 React Context Architecture

The frontend uses multiple React Context providers.

```text
ThemeProvider
      │
      ▼
AuthProvider
      │
      ▼
LocationProvider
      │
      ▼
WeatherProvider
      │
      ▼
Application
```

### AuthContext

Handles:

* User state
* Login
* Registration
* Logout
* Profile state
* Authentication status

### LocationContext

Handles:

* Selected location
* Browser geolocation
* Reverse geocoding
* Location errors

### WeatherContext

Handles:

* Current weather
* Forecast
* Air quality
* Temperature unit
* Weather loading state
* Weather errors
* Weather refresh

### ThemeContext

Handles:

* Light mode
* Dark mode
* System preference
* Theme persistence

---

# 🧭 Application Routes

| Route        | Page              |
| ------------ | ----------------- |
| `/`          | Home              |
| `/dashboard` | Weather Dashboard |
| `/favorites` | Favorite Cities   |
| `/history`   | Search History    |
| `/settings`  | User Settings     |
| `*`          | Not Found         |

---

# 🎯 Project Goals

WeatherVane was developed to demonstrate practical full-stack application development with a real external API and persistent user data.

The project focuses on:

* REST API architecture
* React application architecture
* External API integration
* MongoDB data persistence
* JWT authentication
* Location-based services
* Browser geolocation
* API caching
* API rate limiting
* Input validation
* Error handling
* Responsive UI
* Dynamic weather animations
* Theme management
* User-specific favorites
* Search history

---

# 🔮 Future Improvements

Potential improvements for the application include:

* Push weather alerts
* Severe-weather notifications
* More detailed historical weather data
* Weather maps
* Multi-city comparison
* PWA support
* Offline weather caching
* More advanced analytics
* Extended forecast visualizations

---

# 👨‍💻 Author

**Nandha**

GitHub: **Nandhazz28**

---

## 🌦️ WeatherVane

A modern full-stack weather platform built with:

**React + Vite + Node.js + Express + MongoDB + OpenWeather API**
