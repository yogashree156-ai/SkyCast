import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Shadows } from '../utils/colors';
import { DailyForecast } from '../utils/types';

interface ForecastCardProps {
  forecasts: DailyForecast[];
}

const getWeatherEmoji = (iconCode: string): string => {
  const map: { [key: string]: string } = {
    '01d': '☀️', '01n': '🌙',
    '02d': '⛅', '02n': '☁️',
    '03d': '☁️', '03n': '☁️',
    '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️',
    '10d': '🌦️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️',
    '13d': '❄️', '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️',
  };
  return map[iconCode] || '🌤️';
};

export const ForecastCard: React.FC<ForecastCardProps> = ({ forecasts }) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {forecasts.map((forecast, index) => (
          <LinearGradient
            key={index}
            colors={[Colors.glassGold, Colors.glassWhite]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardGradient}
          >
            <View style={[styles.card, Shadows.medium]}>
              <Text style={styles.dayOfWeek}>{forecast.dayOfWeek}</Text>
              <Text style={styles.icon}>{getWeatherEmoji(forecast.icon)}</Text>
              <View style={styles.tempContainer}>
                <Text style={styles.high}>{forecast.high}°</Text>
                <Text style={styles.low}>{forecast.low}°</Text>
              </View>
            </View>
          </LinearGradient>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingLeft: 16,
  },
  scrollContent: {
    paddingRight: 16,
  },
  cardGradient: {
    borderRadius: 20,
    padding: 1,
    marginRight: 12,
  },
  card: {
    width: 80,
    height: 140,
    backgroundColor: Colors.darkBlack,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.glassWhite,
  },
  dayOfWeek: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.lightGold,
    marginBottom: 8,
  },
  icon: {
    fontSize: 40,
    marginBottom: 8,
  },
  tempContainer: {
    alignItems: 'center',
  },
  high: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
  low: {
    fontSize: 14,
    color: Colors.textTertiary,
    fontWeight: '400',
  },
});
