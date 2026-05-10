import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import AdminDashboard from '../screens/AdminDashboard';
import NearestBin from '../screens/NearestBin';
import Sorter from '../screens/Sorter';
import ChatBot from '../screens/ChatBot';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen 
          name="Welcome" 
          component={WelcomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="NearestBin" 
          component={NearestBin} 
          options={{ title: 'Home' }}
        />
        <Stack.Screen 
          name="AdminDashboard" 
          component={AdminDashboard} 
          options={{ title: 'Admin Dashboard' }}
        />
        <Stack.Screen 
          name="Sorter" 
          component={Sorter} 
          options={{ title: 'Sense' }}
        />
        <Stack.Screen 
          name="ChatBot" 
          component={ChatBot} 
          options={{ title: 'ChatBot' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
