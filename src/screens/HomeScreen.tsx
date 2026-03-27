import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Text,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  SearchBar,
  WeatherCard,
  ForecastCard,
  DetailGrid,
  FloatingAddButton,
  AnimatedClouds,
} from '../components';
import weatherAPI from '../utils/api';
import { Colors } from '../utils/colors';
import { WeatherData, DailyForecast, City } from '../utils/types';
import { requestAndGetLocation } from '../utils/geolocation';

interface HomeScreenProps {
  onAddCity: () => void;
  selectedCity?: City | null;
}

interface LocationState {
  isSearchingCity: boolean;
  selectedCity: string | null;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onAddCity, selectedCity }) => {
  const insets = useSafeAreaInsets();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecasts, setForecasts] = useState<DailyForecast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchCity, setSearchCity] = useState('');
  const [isCitySelected, setIsCitySelected] = useState(false);
  const [locationState, setLocationState] = useState<LocationState>({
    isSearchingCity: false,
    selectedCity: null,
  });

  const fetchWeatherByLocation = useCallback(async () => {
    if (isCitySelected) {
      return;
    }
    setLoading(true);
    setError(null);
    setLocationState({ isSearchingCity: false, selectedCity: null });
    requestAndGetLocation(
      async (location) => {
        try {
          const { latitude, longitude } = location;
          const weatherData = await weatherAPI.getCurrentWeather(latitude, longitude);
          setWeather(weatherData);
          const forecastData = await weatherAPI.getForecast(latitude, longitude);
          setForecasts(weatherAPI.processForecastData(forecastData));
          setLoading(false);
        } catch {
          setError('Failed to fetch weather data');
          setLoading(false);
        }
      },
      (errorMessage) => {
        setError(errorMessage);
        setLoading(false);
      },
    );
  }, [isCitySelected]);

  const handleSearchTextChange = useCallback((text: string) => {
    setSearchCity(text);
  }, []);

  const handleSearch = useCallback(async (city: string) => {
    if (city.trim().length < 2) {
      return;
    }
    setLoading(true);
    setError(null);
    setLocationState({ isSearchingCity: true, selectedCity: city });
    setIsCitySelected(true);
    try {
      const weatherData = await weatherAPI.getWeatherByCity(city);
      setWeather(weatherData);
      const forecastData = await weatherAPI.getForecast(
        weatherData.coord.lat,
        weatherData.coord.lon,
      );
      setForecasts(weatherAPI.processForecastData(forecastData));
      setLocationState({ isSearchingCity: true, selectedCity: weatherData.name });
      setSearchCity('');
      setLoading(false);
    } catch {
      setError(`Could not find weather for "${city}"`);
      setLoading(false);
    }
  }, []);

  const handleResetToLocation = useCallback(() => {
    setSearchCity('');
    setIsCitySelected(false);
    setLocationState({ isSearchingCity: false, selectedCity: null });
    setWeather(null);
    setForecasts([]);
  }, []);

  useEffect(() => {
    if (!selectedCity?.name && !isCitySelected) {
      fetchWeatherByLocation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isCitySelected && !selectedCity) {
      fetchWeatherByLocation();
    }
  }, [isCitySelected, selectedCity, fetchWeatherByLocation]);

  useEffect(() => {
    if (selectedCity?.name) {
      setIsCitySelected(true);
      setLoading(true);
      setError(null);
      setLocationState({ isSearchingCity: true, selectedCity: selectedCity.name });
      Promise.all([
        weatherAPI.getCurrentWeather(selectedCity.lat, selectedCity.lon),
        weatherAPI.getForecast(selectedCity.lat, selectedCity.lon),
      ])
        .then(([weatherData, forecastData]) => {
          setWeather(weatherData);
          setForecasts(weatherAPI.processForecastData(forecastData));
          setLocationState({ isSearchingCity: true, selectedCity: weatherData.name });
          setLoading(false);
        })
        .catch(() => {
          setError(`Failed to fetch weather for ${selectedCity.name}`);
          setLoading(false);
        });
    }
  }, [selectedCity]);

  if (loading) {
    return (
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <AnimatedClouds />
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={Colors.lightGold} />
          <Text style={styles.loaderText}>Loading weather...</Text>
        </View>
      </LinearGradient>
    );
  }

  if (error && !weather) {
    return (
      <LinearGradient
        colors={[Colors.gradientStart, Colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <AnimatedClouds />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={handleResetToLocation} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <AnimatedClouds />
      <View style={[styles.flex, { paddingTop: insets.top }]}>
        <SearchBar
          onSearch={handleSearch}
          searchText={searchCity}
          onSearchTextChange={handleSearchTextChange}
        />
        <ScrollView
          style={styles.flex}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          keyboardDismissMode="none"
        >
          {error && weather && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>{error}</Text>
            </View>
          )}
          {locationState.selectedCity && (
            <View style={styles.cityIndicator}>
              <Text style={styles.cityIndicatorText}>
                📍 {locationState.selectedCity}
              </Text>
              <Text onPress={handleResetToLocation} style={styles.switchToLocationText}>
                Use My Location
              </Text>
            </View>
          )}
          {weather && (
            <>
              <WeatherCard
                temperature={weather.main.temp}
                description={weather.weather[0].main}
                feelsLike={weather.main.feels_like}
                location={weather.name}
                icon={weather.weather[0].icon}
              />
              <Text style={styles.sectionTitle}>7-Day Forecast</Text>
              <ForecastCard forecasts={forecasts} />
              <Text style={styles.sectionTitle}>Details</Text>
              <DetailGrid
                humidity={weather.main.humidity}
                windSpeed={weather.wind.speed}
                pressure={weather.main.pressure}
                visibility={weather.visibility}
              />
              <View style={styles.bottomPadding} />
            </>
          )}
        </ScrollView>
      </View>
      <FloatingAddButton onPress={onAddCity} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.lightGold,
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  errorText: {
    fontSize: 16,
    color: Colors.lightGold,
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 20,
  },
  retryButton: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    backgroundColor: Colors.darkGold,
    borderRadius: 24,
  },
  retryButtonText: {
    color: Colors.textOnGold,
    fontSize: 16,
    fontWeight: '600',
  },
  errorBanner: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.error,
    borderRadius: 8,
  },
  errorBannerText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  cityIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.glassGold,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: Colors.lightGold,
  },
  cityIndicatorText: {
    color: Colors.lightGold,
    fontSize: 14,
    fontWeight: '600',
  },
  switchToLocationText: {
    color: Colors.lightGold,
    fontSize: 12,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.lightGold,
    marginLeft: 16,
    marginTop: 24,
    opacity: 0.95,
  },
  bottomPadding: {
    height: 80,
  },
});
