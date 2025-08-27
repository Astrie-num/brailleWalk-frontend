// Settings screen: Voice toggles features (dummy state).
// Checks for tab switches. Anywhere tap to confirm changes.
// Uses local state for toggles.

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableWithoutFeedback } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Voice from '@react-native-voice/voice';
import * as Speech from 'expo-speech';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const [scanningEnabled, setScanningEnabled] = useState(true);
  const [navigationEnabled, setNavigationEnabled] = useState(true);
  const [emergencyEnabled, setEmergencyEnabled] = useState(true);

  useEffect(() => {
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechError = onSpeechError;
    startListening();
    Speech.speak('Settings mode. Say toggle scanning, or similar.');

    return () => {
      Voice.stop();
      Voice.removeAllListeners();
    };
  }, []);

  const startListening = async () => {
    try {
      await Voice.start('en-US');
    } catch (e) {
      console.error(e);
    }
  };

  const onSpeechResults = (e) => {
    const command = e.value[0].toLowerCase();
    let feedback = '';
    if (command.includes('toggle scanning')) {
      setScanningEnabled(!scanningEnabled);
      feedback = `Scanning ${!scanningEnabled ? 'enabled' : 'disabled'}.`;
    } else if (command.includes('toggle navigation')) {
      setNavigationEnabled(!navigationEnabled);
      feedback = `Navigation ${!navigationEnabled ? 'enabled' : 'disabled'}.`;
    } else if (command.includes('toggle emergency')) {
      setEmergencyEnabled(!emergencyEnabled);
      feedback = `Emergency ${!emergencyEnabled ? 'enabled' : 'disabled'}.`;
    } else if (command.includes('scanning')) {
      navigation.navigate('Scanning');
      return;
    } else if (command.includes('navigation')) {
      navigation.navigate('Navigation');
      return;
    } else if (command.includes('emergency')) {
      navigation.navigate('Emergency');
      return;
    } else {
      feedback = 'Unrecognized command.';
    }
    Speech.speak(feedback);
    startListening();
  };

  const onSpeechError = (e) => {
    console.error(e);
    startListening();
  };

  const handleTap = () => {
    Speech.speak('Settings confirmed.');
    // Dummy confirm all toggles
  };

  return (
    <TouchableWithoutFeedback onPress={handleTap}>
      <View className="flex-1 bg-black justify-center items-center">
        <Text className="text-white text-2xl">Settings</Text>
      </View>
    </TouchableWithoutFeedback>
  );
}