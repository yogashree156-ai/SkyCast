import React, { useState } from 'react';
import { SplashScreen, HomeScreen, CitySelectorScreen } from '../screens';
import { City } from '../utils/types';

export const RootNavigator: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<'Splash' | 'Home' | 'CitySelector'>('Splash');
  const [currentCity, setCurrentCity] = useState<City | null>(null);

  const handleSplashFinish = () => {
    setCurrentScreen('Home');
  };

  const handleAddCity = () => {
    setCurrentScreen('CitySelector');
  };

  const handleSelectCity = (city: City) => {
    setCurrentCity(city);
    setCurrentScreen('Home');
  };

  const handleCloseCitySelector = () => {
    setCurrentScreen('Home');
  };

  switch (currentScreen) {
    case 'Splash':
      return <SplashScreen onFinish={handleSplashFinish} />;
    case 'CitySelector':
      return (
        <CitySelectorScreen
          onSelectCity={handleSelectCity}
          onClose={handleCloseCitySelector}
        />
      );
    case 'Home':
    default:
      return <HomeScreen onAddCity={handleAddCity} selectedCity={currentCity} />;
  }
};

export default RootNavigator;
