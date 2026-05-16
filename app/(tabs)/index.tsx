import { useState } from 'react';

import {
  Text,
  View
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {

  const [text, setText] = useState('');

  const [habits, setHabits] = useState<any[]>([]);

  const addHabit = async () => {

    if (text.trim() === '') return;

    const newHabit = {
      id: Date.now(),
      title: text,
      done: false
    };
    
    const updated = [
      ...habits,
      newHabit
    ];

    await AsyncStorage.setItem(
      'habits',
      JSON.stringify(updated)
    );

  };

  return (
    <View style={{
      padding: 20,
      marginTop: 50
    }}>

      <Text style={{
        fontSize: 28,
        marginBottom: 20
      }}>
        Трекер привычек
      </Text>

    </View>
  );
}