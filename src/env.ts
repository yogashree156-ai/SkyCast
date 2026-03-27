import { APP_CONFIG } from './config';

export const ENV_CONFIG = {
  isDevelopment: __DEV__,
  isProduction: !__DEV__,
  api: {
    baseUrl: APP_CONFIG.weather.baseUrl,
    apiKey: APP_CONFIG.weather.apiKey,
    timeout: APP_CONFIG.weather.timeout,
  },
  features: {
    enableLogging: __DEV__,
    enableDetailedErrors: __DEV__,
    enablePerformanceMonitoring: false,
  },
  debug: {
    logApiCalls: __DEV__,
    logGeolocation: __DEV__,
    showPerformanceMetrics: false,
  },
};

export default ENV_CONFIG;
