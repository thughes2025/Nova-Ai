import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { OPENAI_API_KEY } from '@env';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('Ask Nova something...');

  const handleSend = async () => {
    // 🛡️ Validation Check
    if (!OPENAI_API_KEY) {
      setResponse('System Error: API Key missing. Please check your .env file.');
      return;
    }

    if (!prompt.trim()) return;

    // This is where you'll eventually call your AI API
    setResponse(`Nova is thinking about: ${prompt}`);
    setPrompt('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Nova AI</Text>
      
      <ScrollView style={styles.chatBox}>
        <Text style={styles.aiText}>{response}</Text>
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input}
          placeholder="Type your prompt..."
          value={prompt}
          onChangeText={setPrompt}
        />
        <TouchableOpacity style={styles.button} onPress={handleSend}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, paddingTop: 60 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  chatBox: { flex: 1, backgroundColor: '#1e1e1e', borderRadius: 10, padding: 15 },
  aiText: { color: '#00ffcc', fontSize: 16 },
  inputContainer: { flexDirection: 'row', marginTop: 20, marginBottom: 30 },
  input: { flex: 1, backgroundColor: '#fff', borderRadius: 5, paddingHorizontal: 15, marginRight: 10 },
  button: { backgroundColor: '#00ffcc', padding: 15, borderRadius: 5, justifyContent: 'center' },
  buttonText: { fontWeight: 'bold', color: '#000' }
});
