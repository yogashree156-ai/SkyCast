import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { Colors } from '../utils/colors';

const { width } = Dimensions.get('window');

interface CloudProps {
  animatedValue: Animated.Value;
  size: number;
  opacity: number;
  yOffset: string;
}

const Cloud: React.FC<CloudProps> = ({ animatedValue, size, opacity, yOffset }) => {
  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-size, width],
  });

  return (
    <Animated.View
      style={[
        styles.cloud,
        {
          width: size,
          height: size * 0.6,
          top: yOffset,
          opacity,
          transform: [{ translateX }],
        },
      ]}
    >
      <View style={[styles.cloudBubble, { width: size * 0.6, height: size * 0.5 }]} />
      <View style={[styles.cloudBubble, { width: size * 0.4, height: size * 0.45, marginLeft: -size * 0.25 }]} />
      <View style={[styles.cloudBubble, { width: size * 0.5, height: size * 0.48 }]} />
    </Animated.View>
  );
};

const CLOUDS = [
  { size: 120, opacity: 0.08, duration: 25000, delay: 0,    yOffset: '5%' },
  { size: 160, opacity: 0.06, duration: 35000, delay: 2000, yOffset: '20%' },
  { size: 140, opacity: 0.07, duration: 30000, delay: 4000, yOffset: '40%' },
  { size: 100, opacity: 0.05, duration: 28000, delay: 6000, yOffset: '60%' },
];

export const AnimatedClouds: React.FC = () => {
  const animValues = useRef(CLOUDS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    CLOUDS.forEach((cloud, i) => {
      const start = () => {
        Animated.timing(animValues[i], {
          toValue: 1,
          duration: cloud.duration,
          useNativeDriver: true,
        }).start(() => {
          animValues[i].setValue(0);
          start();
        });
      };
      setTimeout(start, cloud.delay);
    });
  }, [animValues]);

  return (
    <View style={styles.container} pointerEvents="none">
      {CLOUDS.map((cloud, i) => (
        <Cloud
          key={i}
          animatedValue={animValues[i]}
          size={cloud.size}
          opacity={cloud.opacity}
          yOffset={cloud.yOffset}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  cloud: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
  },
  cloudBubble: {
    backgroundColor: Colors.darkGold,
    borderRadius: 100,
    marginHorizontal: -8,
  },
});
