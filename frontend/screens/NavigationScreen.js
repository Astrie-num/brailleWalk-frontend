// Navigation screen: Listens for voice directions (e.g., "go left").
// Provides dummy guidance. Checks for tab switches. Anywhere tap to confirm action.

import React, { useEffect } from 'react';
import { View, Text, TouchableWithoutFeedback } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Voice from '@react-native-voice/voice';
import * as Speech from 'expo-speech';

export default function NavigationScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechError = onSpeechError;
    startListening();
    Speech.speak('Navigation mode. Say a direction like go left.');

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
    let guidance = '';
    if (command.includes('go left')) {
      guidance = 'Turning left. Walk 3 steps.';
    } else if (command.includes('go right')) {
      guidance = 'Turning right. Walk 5 steps.';
    } else if (command.includes('go straight')) {
      guidance = 'Proceed straight. Obstacle in 10 steps.';
    } else if (command.includes('scanning')) {
      navigation.navigate('Scanning');
      return;
    } else if (command.includes('emergency')) {
      navigation.navigate('Emergency');
      return;
    } else if (command.includes('settings')) {
      navigation.navigate('Settings');
      return;
    } else {
      guidance = 'Unrecognized direction.';
    }
    Speech.speak(guidance);
    startListening();
  };

  const onSpeechError = (e) => {
    console.error(e);
    startListening();
  };

  const handleTap = () => {
    Speech.speak('Tap confirmed. Proceeding with navigation.');
    // Dummy confirm action
  };

  return (
    <TouchableWithoutFeedback onPress={handleTap}>
      <View className="flex-1 bg-black justify-center items-center">
        <Text className="text-white text-2xl">Navigating...</Text>
      </View>
    </TouchableWithoutFeedback>
  );
}