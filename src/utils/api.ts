import axios from 'axios';
import { WeatherData, ForecastData, DailyForecast } from './types';
import { APP_CONFIG } from '../config';

const api = axios.create({
  baseURL: APP_CONFIG.weather.baseUrl,
  timeout: APP_CONFIG.weather.timeout,
});

export const weatherAPI = {
  getCurrentWeather: async (lat: number, lon: number): Promise<WeatherData> => {
    const response = await api.get<WeatherData>('/weather', {
      params: { lat, lon, appid: APP_CONFIG.weather.apiKey, units: APP_CONFIG.weather.unit },
    });
    return response.data;
  },

  getForecast: async (lat: number, lon: number): Promise<ForecastData> => {
    const response = await api.get<ForecastData>('/forecast', {
      params: { lat, lon, appid: APP_CONFIG.weather.apiKey, units: APP_CONFIG.weather.unit },
    });
    return response.data;
  },

  getWeatherByCity: async (city: string): Promise<WeatherData> => {
    const response = await api.get<WeatherData>('/weather', {
      params: { q: city, appid: APP_CONFIG.weather.apiKey, units: APP_CONFIG.weather.unit },
    });
    return response.data;
  },

  processForecastData: (forecastData: ForecastData): DailyForecast[] => {
    const dailyForecasts: { [key: string]: DailyForecast } = {};

    forecastData.list.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const dateString = date.toISOString().split('T')[0];

      if (!dailyForecasts[dateString]) {
        dailyForecasts[dateString] = {
          date: dateString,
          dayOfWeek: date.toLocaleDateString('en-US', { weekday: 'short' }),
          high: Math.round(item.main.temp_max),
          low: Math.round(item.main.temp_min),
          icon: item.weather[0].icon,
          description: item.weather[0].main,
        };
      } else {
        if (item.main.temp_max > dailyForecasts[dateString].high) {
          dailyForecasts[dateString].high = Math.round(item.main.temp_max);
        }
        if (item.main.temp_min < dailyForecasts[dateString].low) {
          dailyForecasts[dateString].low = Math.round(item.main.temp_min);
        }
      }
    });

    return Object.values(dailyForecasts).slice(0, 7);
  },
};

export default weatherAPI;
