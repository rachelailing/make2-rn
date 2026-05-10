import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TextInput, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import BottomNav from '../components/BottomNav';

const ChatBot = ({ navigation }: any) => {
  const [inputText, setInputText] = useState('');
  const [response, setResponse] = useState('Awaiting input...');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    setResponse('');
    
    // Mocking AI response
    // In a real app, you would use:
    // const completion = await openai.chat.completions.create({ ... });
    setTimeout(() => {
      setResponse(`This is a mock response to: "${inputText}". In the full version, this will be connected to OpenAI.`);
      setIsLoading(false);
      setInputText('');
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Image 
              source={require('../../assets/images/robot.jpg')} 
              style={styles.robotImage}
              resizeMode="contain"
            />
            <Text style={styles.title}>AI Chatbot</Text>
            <Text style={styles.greeting}>Hi Arleen,</Text>
          </View>

          <View style={styles.chatContainer}>
            <Text style={styles.askAi}>ASK AI</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Text here..."
                value={inputText}
                onChangeText={setInputText}
              />
              <TouchableOpacity onPress={handleSend} disabled={isLoading}>
                <MaterialIcons name="send" size={24} color={isLoading ? 'grey' : '#008080'} />
              </TouchableOpacity>
            </View>

            <View style={styles.responseWrapper}>
              {isLoading ? (
                <Text>Thinking...</Text>
              ) : (
                <Text style={styles.responseText}>{response}</Text>
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <BottomNav navigation={navigation} currentScreen="ChatBot" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 80,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  robotImage: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  greeting: {
    fontSize: 18,
    color: 'grey',
  },
  chatContainer: {
    width: '100%',
    backgroundColor: '#f1f8e9', // lightGreen.shade50
    borderRadius: 20,
    padding: 20,
    flex: 1,
    minHeight: 300,
  },
  askAi: {
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  input: {
    flex: 1,
    height: 50,
  },
  responseWrapper: {
    marginTop: 20,
    flex: 1,
  },
  responseText: {
    fontSize: 16,
    color: 'black',
  },
});

export default ChatBot;
