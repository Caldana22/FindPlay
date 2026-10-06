import 'react-native-gesture-handler';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import AppRoutes from './src/pages/routes/app.routes';
import { UserProvider } from './src/contexts/UserContext'; // <-- Importe o Provider

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <UserProvider>
        <NavigationContainer>
          <AppRoutes />
        </NavigationContainer>
      </UserProvider>
    </GestureHandlerRootView>
  );
}