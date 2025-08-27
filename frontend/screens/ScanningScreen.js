// Scanning screen: Simulates environment scan with dummy data.
// On mount, speaks dummy description. Listens for voice (e.g., "scan" to rescan).
// Checks for tab switch commands. Anywhere tap to confirm/stop.

import React, { useEffect } from 'react';
import { View, Text, TouchableWithoutFeedback } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Voice from '@react-native-voice/voice';
import * as Speech from 'expo-speech';

export default function ScanningScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechError = onSpeechError;
    startListening();
    performScan();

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

  const performScan = () => {
    // Dummy scan data
    const description = 'There is a door ahead, a chair on the left, and a table on the right.';
    Speech.speak('Scanning environment. ' + description);
  };

  const onSpeechResults = (e) => {
    const command = e.value[0].toLowerCase();
    if (command.includes('scan')) {
      performScan();
    } else if (command.includes('navigation')) {
      navigation.navigate('Navigation');
    } else if (command.includes('emergency')) {
      navigation.navigate('Emergency');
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

  const handleTap = () => {
    Speech.speak('Tap confirmed. Stopping scan.');
    // Dummy action: stop or confirm
  };

  return (
    <TouchableWithoutFeedback onPress={handleTap}>
      <View className="flex-1 bg-black justify-center items-center">
        <Text className="text-white text-2xl">Scanning...</Text> {/* Minimal dev text */}
      </View>
    </TouchableWithoutFeedback>
  );
}