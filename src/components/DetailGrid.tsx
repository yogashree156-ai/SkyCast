import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Shadows } from '../utils/colors';

interface DetailGridProps {
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
}

interface DetailItemProps {
  icon: string;
  label: string;
  value: string;
  unit: string;
}

const DetailItem: React.FC<DetailItemProps> = ({ icon, label, value, unit }) => (
  <LinearGradient
    colors={[Colors.glassGold, Colors.glassWhite]}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={styles.itemGradient}
  >
    <View style={[styles.itemContainer, Shadows.medium]}>
      <Text style={styles.itemIcon}>{icon}</Text>
      <Text style={styles.itemLabel}>{label}</Text>
      <Text style={styles.itemValue}>
        {value}
        <Text style={styles.itemUnit}>{unit}</Text>
      </Text>
    </View>
  </LinearGradient>
);

export const DetailGrid: React.FC<DetailGridProps> = ({
  humidity,
  windSpeed,
  pressure,
  visibility,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.itemWrapper}>
          <DetailItem icon="💧" label="Humidity" value={Math.round(humidity).toString()} unit="%" />
        </View>
        <View style={styles.itemWrapper}>
          <DetailItem icon="💨" label="Wind" value={Math.round(windSpeed).toString()} unit=" m/s" />
        </View>
      </View>
      <View style={styles.row}>
        <View style={styles.itemWrapper}>
          <DetailItem icon="🔵" label="Pressure" value={Math.round(pressure).toString()} unit=" mb" />
        </View>
        <View style={styles.itemWrapper}>
          <DetailItem icon="👁️" label="Visibility" value={Math.round(visibility / 1000).toString()} unit=" km" />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  itemWrapper: {
    flex: 1,
    marginHorizontal: 8,
  },
  itemGradient: {
    borderRadius: 16,
    padding: 1,
  },
  itemContainer: {
    backgroundColor: Colors.darkBlack,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.glassWhite,
  },
  itemIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  itemLabel: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginBottom: 6,
    fontWeight: '500',
  },
  itemValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
  itemUnit: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.lightGold,
  },
});
