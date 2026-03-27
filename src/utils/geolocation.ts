import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from 'react-native-geolocation-service';

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
  accuracy: number;
}

export const requestLocationPermission = async (): Promise<boolean> => {
  try {
    if (Platform.OS === 'ios') {
      return true;
    }
    const permission = PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION;
    const hasPermission = await PermissionsAndroid.check(permission);
    if (hasPermission) {
      return true;
    }
    const granted = await PermissionsAndroid.request(permission, {
      title: 'SkyCast Location Permission',
      message: 'SkyCast needs access to your location to show weather for your area.',
      buttonNeutral: 'Ask Me Later',
      buttonNegative: 'Deny',
      buttonPositive: 'Allow',
    });
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch {
    return false;
  }
};

export const getCurrentLocation = (
  onSuccess: (location: LocationCoordinates) => void,
  onError: (error: string) => void,
): void => {
  Geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      onSuccess({ latitude, longitude, accuracy });
    },
    (error) => {
      let errorMessage = 'Failed to get location';
      if (error.code === 1) {
        errorMessage = 'Location permission denied. Please enable in settings.';
      } else if (error.code === 2) {
        errorMessage = 'Location service unavailable. Please enable location services.';
      } else if (error.code === 3) {
        errorMessage = 'Location request timeout. Please try again.';
      }
      onError(errorMessage);
    },
    { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 },
  );
};

export const requestAndGetLocation = async (
  onSuccess: (location: LocationCoordinates) => void,
  onError: (error: string) => void,
): Promise<void> => {
  const hasPermission = await requestLocationPermission();
  if (!hasPermission) {
    onError('Location permission not granted');
    return;
  }
  getCurrentLocation(onSuccess, onError);
};

export default { requestLocationPermission, getCurrentLocation, requestAndGetLocation };
