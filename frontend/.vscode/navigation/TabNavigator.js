// Tab navigator for core features.
// Tab bar is hidden for minimal UI; switching via voice commands only.

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ScanningScreen from '../screens/ScanningScreen';
import NavigationScreen from '../screens/NavigationScreen';
import EmergencyScreen from '../screens/EmergencyScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarStyle: { display: 'none' } }}>
      <Tab.Screen name="Scanning" component={ScanningScreen} />
      <Tab.Screen name="Navigation" component={NavigationScreen} />
      <Tab.Screen name="Emergency" component={EmergencyScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}