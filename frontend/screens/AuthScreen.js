// Authentication screen: Simulates facial/voice recognition with dummy data.
// On mount, speaks prompt. Listens for voice ("login" or "sign up") or times out to proceed.
// Navigates to tabs on success.

import React, { useEffect } from 'react';
import { View, Text, TouchableWithoutFeedback } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as Voice from '@react-native-voice/voice';
import * as Speech from 'expo-speech';

export default function AuthScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechError = onSpeechError;
    startListening();
    Speech.speak('Welcome to BrailleWalk. Say login or sign up.');

    // Dummy timeout fallback if no voice (for testing)
    const timeout = setTimeout(() => {
      Speech.speak('Logging in with dummy credentials.');
      navigation.navigate('Tabs');
    }, 10000); // 10 seconds

    return () => {
      Voice.stop();
      Voice.removeAllListeners();
      clearTimeout(timeout);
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
    if (command.includes('login') || command.includes('sign up')) {
      Speech.speak('Authenticating with facial and voice recognition. Success.');
      navigation.navigate('Tabs');
    } else {
      Speech.speak('Unrecognized command. Try again.');
      startListening();
    }
  };

  const onSpeechError = (e) => {
    console.error(e);
    Speech.speak('Voice recognition error. Retrying.');
    startListening();
  };

  const handleTap = () => {
    // Dummy tap to proceed (fallback)
    Speech.speak('Tap detected. Logging in.');
    navigation.navigate('Tabs');
  };

  return (
    <TouchableWithoutFeedback onPress={handleTap}>
      <View className="flex-1 bg-black justify-center items-center">
        <Text className="text-white text-2xl">Authenticating...</Text>
      </View>
    </TouchableWithoutFeedback>
  );
}