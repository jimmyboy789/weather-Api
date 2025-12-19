# Weather App

A modern, responsive weather application that provides current weather conditions and 5-day forecasts using the OpenWeatherMap API. Features a clean interface with dark mode support and smooth animations.

## Features

- **City Search**: Search for weather by city name
- **Current Weather**: Real-time temperature, conditions, and humidity
- **5-Day Forecast**: Daily weather predictions with icons and details
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Weather Icons**: Visual weather representations from OpenWeatherMap
- **Loading States**: Smooth loading animations and error handling
- **Modern UI**: Clean cards with hover effects and animations

## Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (required for API calls)
- OpenWeatherMap API key (free tier available)

## Installation

1. Clone or download this repository to your local machine
2. Navigate to the `weather` folder
3. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
4. Replace the `apiKey` variable in `script.js` with your API key

## How to Run

1. Open the `index.html` file in your web browser
   - You can double-click the file directly, or
   - Use a local server (recommended for better compatibility):
     - Python: `python -m http.server 8000`
     - Node.js: `npx http-server`
     - PHP: `php -S localhost:8000`

2. The weather app will load and be ready to use

## Usage

### Getting Weather Data

1. **Enter City Name**: Type a city name in the input field (e.g., "London", "New York", "Tokyo")
2. **Click Get Weather**: Press the "Get Weather" button or hit Enter
3. **View Results**: Current weather appears immediately, followed by the 5-day forecast

### Features Overview

- **Current Weather Card**: Shows temperature, weather description, and humidity
- **Forecast Cards**: Display daily predictions with icons, descriptions, temperature, and humidity
- **Dark Mode Toggle**: Switch between light and dark themes using the moon button
- **Error Handling**: Displays user-friendly messages for invalid cities or network issues

### Example Cities
- Major cities: London, Paris, Tokyo, New York, Sydney
- Include country code for accuracy: "London,GB", "Paris,FR"

## API Configuration

### OpenWeatherMap API Key
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key from the dashboard
3. Replace the `apiKey` variable in `script.js`:
   ```javascript
   const apiKey = "your_api_key_here";
   ```

### API Endpoints Used
- **Current Weather**: `api.openweathermap.org/data/2.5/weather`
- **5-Day Forecast**: `api.openweathermap.org/data/2.5/forecast`

Both use metric units (°C) and include weather icons.

## Customization

### Changing the Appearance
- Modify colors, fonts, and spacing in `style.css`
- Adjust the background image by replacing `weather.jpg`
- Customize card layouts and animations

### Adding Features
- **Geolocation**: Add automatic location detection
- **Unit Conversion**: Toggle between Celsius/Fahrenheit
- **More Details**: Add wind speed, pressure, visibility
- **Weather Alerts**: Display severe weather warnings
- **Saved Cities**: Store favorite locations locally

### API Enhancements
- Add error retry logic for failed requests
- Implement request caching to reduce API calls
- Add rate limiting to respect API quotas

## Project Structure

```
weather/
├── index.html      # Main HTML page with weather interface
├── script.js       # JavaScript API calls and data handling
├── style.css       # Styling, animations, and responsive design
└── README.md       # This documentation file
```

## Browser Support

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Technical Details

- **API**: OpenWeatherMap (free tier: 60 calls/minute, 1,000,000 calls/month)
- **Data Format**: JSON responses with metric units
- **Icons**: Provided by OpenWeatherMap CDN
- **Styling**: CSS with animations and responsive design
- **Error Handling**: Try-catch blocks with user-friendly messages

## Troubleshooting

### Common Issues

**"City not found" error**
- Check spelling and try adding country code (e.g., "London,GB")
- Ensure the city exists in OpenWeatherMap's database

**API key issues**
- Verify your API key is correctly pasted in `script.js`
- Check that your API key is active and not expired
- Ensure you're not exceeding rate limits

**No forecast data**
- Some locations may not have forecast data available
- Check your internet connection

**Styling issues**
- Clear browser cache if CSS changes don't appear
- Use a local server to avoid CORS issues during development

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Weather icons from OpenWeatherMap