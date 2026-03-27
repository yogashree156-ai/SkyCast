import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Shadows } from '../utils/colors';
import { AnimatedClouds } from '../components';
import { APP_CONFIG } from '../config';
import { City } from '../utils/types';

interface CitySelectorScreenProps {
  onSelectCity: (city: City) => void;
  onClose: () => void;
}

export const CitySelectorScreen: React.FC<CitySelectorScreenProps> = ({
  onSelectCity,
  onClose,
}) => {
  const topCities = APP_CONFIG.popularCities;
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <AnimatedClouds />

      <View style={[styles.safeArea, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Select City</Text>
          <View style={{ width: 30 }} />
        </View>

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
        >
          <Text style={styles.sectionTitle}>Popular Cities</Text>

          {topCities.map((city, index) => (
            <LinearGradient
              key={index}
              colors={[Colors.glassGold, Colors.glassWhite]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.cityCardGradient}
            >
              <TouchableOpacity
                style={styles.cityCard}
                onPress={() => {
                  onSelectCity(city);
                  onClose();
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.cityName}>{city.name}</Text>
                <Text style={styles.cityArrow}>›</Text>
              </TouchableOpacity>
            </LinearGradient>
          ))}

          <View style={styles.bottomPadding} />
        </ScrollView>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  closeButton: {
    fontSize: 28,
    color: Colors.lightGold,
    fontWeight: '300',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.lightGold,
  },
  scrollView: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.lightGold,
    marginLeft: 20,
    marginTop: 24,
    marginBottom: 12,
    opacity: 0.9,
  },
  cityCardGradient: {
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 16,
    padding: 1,
  },
  cityCard: {
    backgroundColor: Colors.darkBlack,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.glassWhite,
    ...Shadows.medium,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.white,
  },
  cityArrow: {
    fontSize: 24,
    color: Colors.lightGold,
    fontWeight: '300',
  },
  bottomPadding: {
    height: 40,
  },
});
