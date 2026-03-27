export const APP_CONFIG = {
  weather: {
    apiKey: 'a75ce8d4fd44e8ae10fdd417b6aed2f5',
    baseUrl: 'https://api.openweathermap.org/data/2.5',
    unit: 'metric' as const,
    timeout: 10000,
  },
  geolocation: {
    enableHighAccuracy: true,
    maximumAge: 10000,
    timeout: 15000,
  },
  ui: {
    splashDuration: 2500,
    fadeAnimationDuration: 800,
    forecastDays: 7,
    popularCitiesCount: 10,
  },
  popularCities: [
    { name: 'New York',    lat: 40.7128,  lon: -74.006  },
    { name: 'Los Angeles', lat: 34.0522,  lon: -118.2437 },
    { name: 'London',      lat: 51.5074,  lon: -0.1278  },
    { name: 'Tokyo',       lat: 35.6762,  lon: 139.6503 },
    { name: 'Paris',       lat: 48.8566,  lon: 2.3522   },
    { name: 'Toronto',     lat: 43.6532,  lon: -79.3832 },
    { name: 'Sydney',      lat: -33.8688, lon: 151.2093 },
    { name: 'Dubai',       lat: 25.2048,  lon: 55.2708  },
    { name: 'Singapore',   lat: 1.3521,   lon: 103.8198 },
    { name: 'Moscow',      lat: 55.7558,  lon: 37.6173  },
  ],
};

export default APP_CONFIG;
