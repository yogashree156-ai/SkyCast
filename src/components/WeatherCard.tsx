import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Shadows } from '../utils/colors';

interface WeatherCardProps {
  temperature: number;
  description: string;
  feelsLike: number;
  location: string;
  icon: string;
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

export const WeatherCard: React.FC<WeatherCardProps> = ({
  temperature,
  description,
  feelsLike,
  location,
  icon,
}) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.glassGold, Colors.glassWhite]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.cardGradient}
      >
        <View style={[styles.card, Shadows.large]}>
          <Text style={styles.location}>📍 {location}</Text>
          <View style={styles.mainContent}>
            <Text style={styles.emoji}>{getWeatherEmoji(icon)}</Text>
            <View style={styles.tempContainer}>
              <Text style={styles.temperature}>{Math.round(temperature)}°</Text>
              <Text style={styles.tempUnit}>C</Text>
            </View>
          </View>
          <Text style={styles.description}>{description}</Text>
          <Text style={styles.feelsLike}>🌡️ Feels like {Math.round(feelsLike)}°</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 24,
  },
  cardGradient: {
    borderRadius: 20,
    padding: 1,
  },
  card: {
    backgroundColor: Colors.darkBlack,
    borderRadius: 20,
    paddingTop: 30,
    paddingBottom: 30,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.glassWhite,
  },
  location: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.lightGold,
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  mainContent: {
    alignItems: 'center',
    marginBottom: 20,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 15,
  },
  tempContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 10,
  },
  temperature: {
    fontSize: 72,
    fontWeight: '300',
    color: Colors.white,
    letterSpacing: -2,
  },
  tempUnit: {
    fontSize: 24,
    fontWeight: '400',
    color: Colors.lightGold,
    marginLeft: 4,
    marginTop: 8,
  },
  description: {
    fontSize: 18,
    color: Colors.lightGold,
    marginBottom: 12,
    textTransform: 'capitalize',
    fontWeight: '500',
  },
  feelsLike: {
    fontSize: 14,
    color: Colors.textTertiary,
    fontWeight: '400',
    marginTop: 4,
  },
});
