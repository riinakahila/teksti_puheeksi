import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Speech from 'expo-speech';
import { useState } from 'react';
import SegmentedControl from '@react-native-segmented-control/segmented-control';

export default function App() {

  const [text,setText] = useState('')
  const [index, setIndex] = useState(0);
  const languages = ['en-US', 'fi-FI', 'sv-SE'];

  const speak = () => {
    const thingToSay = languages[index];
    Speech.speak(text, {
      language: languages[index],
    });
  }


  return (
    <View style={styles.container}>
    <SegmentedControl style={styles.segmentControl}
      values={['English', 'Finnish', 'Swedish']}
      selectedIndex={index}
      onChange={(event) => {
        const i =  event.nativeEvent.selectedSegmentIndex;
      setIndex(i);
      }}
    />
      <TextInput style={styles.input}
        placeholder='Type something here..'
        onChangeText={text => setText(text)} 
        value={text}
      />
      <Button onPress={speak} title="Say it" />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 30,
    marginBottom: 40,
  },
  segmentControl: {
    height:40,
    width: 300,
    marginBottom: 10,
    borderWidth: 1, 
    borderColor: "#000"
  }
});
