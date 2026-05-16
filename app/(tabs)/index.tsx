import { useState } from 'react';

import {
  Text,
  View
} from 'react-native';

export default function HomeScreen() {

  const [text, setText] = useState('');

  const [habits, setHabits] = useState<any[]>([]);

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