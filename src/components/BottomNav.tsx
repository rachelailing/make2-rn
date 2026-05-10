import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface BottomNavProps {
  navigation: any;
  currentScreen: 'NearestBin' | 'Sorter' | 'ChatBot';
}

const BottomNav = ({ navigation, currentScreen }: BottomNavProps) => {
  const getColor = (screen: string) => (currentScreen === screen ? '#9c27b0' : 'grey');

  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('NearestBin')}>
        <MaterialIcons name="home" size={24} color={getColor('NearestBin')} />
        <Text style={[styles.navText, { color: getColor('NearestBin') }]}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Sorter')}>
        <MaterialIcons name="camera-alt" size={24} color={getColor('Sorter')} />
        <Text style={[styles.navText, { color: getColor('Sorter') }]}>Sense</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('ChatBot')}>
        <MaterialIcons name="chat-bubble" size={24} color={getColor('ChatBot')} />
        <Text style={[styles.navText, { color: getColor('ChatBot') }]}>ChatBot</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#f3e5f5', // purple.shade50
    borderTopWidth: 1,
    borderTopColor: '#e1bee7',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 12,
    marginTop: 2,
  },
});

export default BottomNav;
