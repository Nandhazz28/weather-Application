# 🌦️ Weather Application

A modern full-stack Weather Application built with the MERN stack that provides real-time weather information, 5-day forecasts, air quality data, geolocation support, and user authentication with favorite locations.

---

## 🚀 Features

### 🌤 Weather
- Current weather by city name
- Current weather using GPS location
- 5-Day / 3-Hour Forecast
- Temperature
- Feels Like
- Humidity
- Pressure
- Visibility
- Wind Speed & Direction
- Sunrise & Sunset
- Weather Icons

### 🌍 Air Quality
- AQI (Air Quality Index)
- PM2.5
- PM10
- CO
- NO₂
- O₃
- SO₂

### ❤️ User Features
- User Registration
- User Login
- JWT Authentication
- Save Favorite Cities
- Remove Favorite Cities
- View Favorite Locations

### 📍 Location Features
- Detect Current Location
- Search Any City Worldwide
- Recent Search History

### 🎨 UI Features
- Responsive Design
- Animated Weather Backgrounds
- Dynamic Weather Icons
- Loading Skeletons
- Error Handling
- Dark Theme Support
- Mobile Friendly

---

# 🛠 Tech Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Context API
- Framer Motion

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- Express Validator

## APIs
- OpenWeather API
- OpenWeather Air Pollution API
- OpenWeather Geocoding API

---

# 📂 Project Structure

```
weather-application/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── README.md
└── package.json
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/weather-application.git

cd weather-application
```

---

## Install Dependencies

### Frontend

```bash
cd client

npm install
```

### Backend

```bash
cd server

npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_jwt_secret

OPENWEATHER_API_KEY=your_openweather_api_key
```

---

# ▶ Running the Project

## Backend

```bash
cd server

npm run dev
```

---

## Frontend

```bash
cd client

npm run dev
```

---

# 🌐 API Endpoints

## Authentication

```
POST /api/auth/register

POST /api/auth/login

GET /api/auth/profile
```

---

## Weather

```
GET /api/weather/current

GET /api/weather/forecast

GET /api/weather/location
```

---

## Air Quality

```
GET /api/air-quality
```

---

## Favorites

```
GET /api/favorites

POST /api/favorites

DELETE /api/favorites/:id
```



# 🔒 Security

- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- Environment Variables
- Input Validation
- Error Handling

---

# 📈 Future Enhancements

- Hourly Weather Forecast
- Weather Maps
- Severe Weather Alerts
- Weather Notifications
- Multi-language Support
- PWA Support
- Offline Mode
- Unit Conversion (°C / °F)
- Theme Customization
- Weather Widgets

---

# 🧪 Testing

```bash
npm test
```

---

# 🤝 Contributing

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added feature"
```

4. Push

```bash
git push origin feature-name
```

5. Create a Pull Request

---

# 👨‍💻 Author

**Nandha**

GitHub: https://github.com/Nandhazz28



# ⭐ Support

If you found this project useful:

⭐ Star the repository

🍴 Fork the repository

🐛 Report bugs

💡 Suggest new features

---

## Thank You ❤️