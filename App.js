import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';

import AppRoutes from './src/pages/routes/app.routes';

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <AppRoutes />
    </NavigationContainer>
  );
}
