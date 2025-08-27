// Emergency screen: Anywhere tap shares dummy location.
// Listens for voice (e.g., "emergency" redundant here). Checks for tab switches.
// Requests location permission on mount.

import React, { useEffect } from 'react';
import { View, Text, TouchableWithoutFeedback } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Voice from '@react-native-voice/voice';
import * as Speech from 'expo-speech';
import * as Location from 'expo-location';

export default function EmergencyScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechError = onSpeechError;
    startListening();
    Speech.speak('Emergency mode. Tap anywhere to share location.');
    requestLocationPermission();

    return () => {
      Voice.stop();
      Voice.removeAllListeners();
    };
  }, []);

  const requestLocationPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Speech.speak('Location permission denied.');
    }
  };

  const startListening = async () => {
    try {
      await Voice.start('en-US');
    } catch (e) {
      console.error(e);
    }
  };

  const onSpeechResults = (e) => {
    const command = e.value[0].toLowerCase();
    if (command.includes('scanning')) {
      navigation.navigate('Scanning');
    } else if (command.includes('navigation')) {
      navigation.navigate('Navigation');
    } else if (command.includes('settings')) {
      navigation.navigate('Settings');
    } else {
      Speech.speak('Unrecognized command.');
    }
    startListening();
  };

  const onSpeechError = (e) => {
    console.error(e);
    startListening();
  };

  const handleTap = async () => {
    Speech.speak('Sharing live location with emergency contact.');
    // Dummy share: Get location and log
    try {
      const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      console.log('Shared location:', location);
    } catch (e) {
      console.error('Location error:', e);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={handleTap}>
      <View className="flex-1 bg-black justify-center items-center">
        <Text className="text-white text-2xl">Emergency Ready</Text>
      </View>
    </TouchableWithoutFeedback>
  );
}