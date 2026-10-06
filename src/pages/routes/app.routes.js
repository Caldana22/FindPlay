import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import WelcomeScreen from '../welcome';
import LoginScreen from '../login';
import RegisterScreen from '../register';
import ResetPasswordScreen from '../resetPassword';
import HomeScreen from '../home';
import CatalogScreen from '../catalog';
import ProfileScreen from '../profile';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0c0e12',
          borderTopWidth: 1,
          borderTopColor: '#1f242d',
          height: 65,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#a3e635',
        tabBarInactiveTintColor: '#6b7280',
        tabBarIcon: ({ color }) => {
          let icon = '🏠';
          if (route.name === 'Início') icon = '🏠';
          if (route.name === 'Comunidade') icon = '👥';
          if (route.name === 'Catálogo') icon = '🔲';
          if (route.name === 'Perfil') icon = '👤';

          return <Text style={{ fontSize: 18, color }}>{icon}</Text>;
        },
      })}
    >
      <Tab.Screen name="Início" component={WelcomeScreen} />
      <Tab.Screen name="Comunidade" component={HomeScreen} />
      <Tab.Screen name="Catálogo" component={CatalogScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppRoutes() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
    </Stack.Navigator>
  );
}