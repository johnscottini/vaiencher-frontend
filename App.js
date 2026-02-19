import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from './constants/Colors';
import TabNavigator from './navigation/TabNavigator';


export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor={COLORS.primary} />
      <TabNavigator />
    </NavigationContainer>
  );
}