# SkyCast - iOS-Style Weather App

A beautiful, minimal iOS-style weather application built with React Native CLI.

## Features

✨ **Beautiful UI**
- Soft blue gradient background (Apple-style sky tones)
- Glassmorphism and blur effects
- Smooth animations and transitions
- Minimal, clean layout with proper spacing
- Rounded corners and subtle shadows

📍 **Location-Based Weather**
- Current location weather detection via geolocation
- Real-time weather updates from OpenWeather API
- Current temperature, feels-like, description, and details

🔍 **Search & Selection**
- iOS-style rounded search bar with blur effect
- City selector with popular cities
- Quick access to top 10 cities worldwide

📊 **Weather Information**
- Large, readable temperature display
- 7-day forecast in horizontal scroll
- Detail grid showing humidity, wind speed, pressure, and visibility
- Weather condition icons and descriptions

🎨 **Premium UX**
- Smooth splash screen with fade-in animation
- Floating "+" button for city selection
- Full safe area support for notched devices
- Responsive design for all screen sizes

## Project Structure

```
SkyCast/
├── src/
│   ├── screens/
│   │   ├── SplashScreen.tsx       # Intro animation screen
│   │   ├── HomeScreen.tsx          # Main weather display
│   │   ├── CitySelectorScreen.tsx  # City selection modal
│   │   └── index.ts
│   ├── components/
│   │   ├── SearchBar.tsx           # Search input with glass effect
│   │   ├── WeatherCard.tsx         # Main weather display
│   │   ├── ForecastCard.tsx        # 7-day forecast scroll
│   │   ├── DetailGrid.tsx          # Weather details grid
│   │   ├── FloatingAddButton.tsx   # Action button
│   │   └── index.ts
│   ├── utils/
│   │   ├── api.ts                  # OpenWeather API wrapper
│   │   ├── colors.ts               # Color scheme and shadows
│   │   ├── types.ts                # TypeScript interfaces
│   │   └── index.ts
│   └── navigation/
│       └── RootNavigator.tsx       # Screen navigation logic
├── App.tsx                         # App entry point
├── app.json                        # React Native config
├── package.json
├── tsconfig.json
└── README.md
```

## Tech Stack

- **React Native** 0.84.1 with TypeScript
- **React Native CLI** - No Expo
- **Axios** - HTTP client for API calls
- **OpenWeather API** - Real-time weather data
- **react-native-geolocation-service** - Device location
- **react-native-linear-gradient** - Gradient backgrounds
- **react-native-safe-area-context** - Safe area handling

## Setup & Installation

### Prerequisites
- Node.js >= 22.11.0
- npm or yarn
- Xcode (for iOS)
- Android Studio (for Android)

### Installation Steps

1. **Clone/Navigate to the project:**
   ```bash
   cd SkyCast
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install pod dependencies (iOS only):**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run on iOS:**
   ```bash
   npm run ios
   ```

5. **Run on Android:**
   ```bash
   npm run android
   ```

6. **Start development server:**
   ```bash
   npm start
   ```

## Configuration

### API Key
The app uses OpenWeather API. The API key is configured in `src/utils/api.ts`:
```typescript
const API_KEY = '3a7a32e9f3aaaa4fc3dfef7d03bf6c97';
```

To use your own API key:
1. Sign up at https://openweathermap.org/api
2. Get your free API key
3. Replace the `API_KEY` constant in `src/utils/api.ts`

### Permissions

**Android** (`android/app/src/main/AndroidManifest.xml`):
- `ACCESS_FINE_LOCATION` - Precise GPS location
- `ACCESS_COARSE_LOCATION` - Approximate location

**iOS** (`ios/SkyCast/Info.plist`):
- `NSLocationWhenInUseUsageDescription` - Location permission prompt
- `NSLocationAlwaysAndWhenInUseUsageDescription` - Background location

## Design System

### Colors
- **Primary Blue**: `#4a90e2`
- **Sky Blue 2**: `#7bb8f0`
- **White**: `#FFFFFF`
- **Text**: `#1a1a1a`
- **Shadows**: Subtle with 0.1-0.2 opacity

### Typography
- **Large Temp**: 72px, Light weight (300)
- **Section Titles**: 18px, Semibold (600)
- **Body Text**: 16px, Medium (500)
- **Helper Text**: 12-14px, Regular (400)

### Spacing
- Standard padding: 16-24px
- Component margins: 8-12px
- Section spacing: 24px

## Key Features Explained

### Splash Screen
- 2.5 second display with fade-in animation
- Logo emoji and app name
- Smooth transition to home screen

### Home Screen
- Geolocation-based weather detection
- SearchBar for quick city lookup
- Main WeatherCard with large temperature
- Horizontal ForecastCard scroll for 7-day forecast
- DetailGrid with 4-item information display
- FloatingAddButton for city selection

### City Selector
- Modal overlay with gradient background
- 10 popular cities worldwide
- Tap to select and return to home
- Smooth open/close animation

## API Integration

### Endpoints Used
1. **Current Weather**: `/weather?lat={lat}&lon={lon}`
2. **5-Day Forecast**: `/forecast?lat={lat}&lon={lon}`

### Data Processing
- Temperature in Celsius (metric)
- 5-day forecast processed into 7-day daily summaries
- High/low temperature calculation from forecast data
- Weather icon mapping to emoji for display

## Animation Details

- **Splash Screen**: 800ms fade-in + scale animation
- **Floating Button**: Spring animation on press (0.9 scale)
- **Forecast Cards**: Horizontal scroll with momentum
- **All Transitions**: Smooth and performant using React Native Animated API

## Performance Optimizations

- Lazy component rendering with ScrollView
- Memoized animation values
- Efficient geolocation requests (timeout: 15s, max age: 10s)
- Optimized re-renders with proper state management

## Troubleshooting

### Geolocation not working
- Check permissions are granted in device settings
- Ensure location services are enabled
- For iOS: Check Info.plist has proper keys
- For Android: Check AndroidManifest.xml permissions

### API errors
- Verify API key is correct and valid
- Check internet connection
- Ensure OpenWeather API is accessible in your region
- Check API quota limits

### Build issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear pods (iOS): `cd ios && rm -rf Pods Podfile.lock && pod install && cd ..`
- Clear Android build: `cd android && ./gradlew clean && cd ..`

## Future Enhancements

- Multiple saved cities with tabs
- Hourly forecast view
- Air quality index (AQI)
- Weather alerts and notifications
- Dark mode support
- Wind direction visualization
- Sunrise/sunset times
- Rain probability display
- Humidity graph
- Temperature graph

## License

MIT License - Feel free to use this project as a reference or base for your own weather app.

---

Built with ❤️ for beautiful iOS-style weather experience on React Native.
