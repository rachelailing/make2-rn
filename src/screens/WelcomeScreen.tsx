import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView } from 'react-native';

const WelcomeScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Welcome!</Text>
        <Text style={styles.subtitle}>
          Your own {"\n"}SMART BIN Companion Robot.
        </Text>
        
        <Image 
          source={require('../../assets/images/robot.jpg')} 
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.loginText}>Please Log In!</Text>

        <TouchableOpacity 
          style={[styles.button, styles.userButton]}
          onPress={() => navigation.navigate('NearestBin')}
        >
          <Text style={styles.buttonText}>User</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.adminButton]}
          onPress={() => navigation.navigate('AdminDashboard')}
        >
          <Text style={styles.buttonText}>Admin</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  content: {
    flex: 1,
    padding: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#008080', // Teal
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: 'grey',
    textAlign: 'center',
    marginBottom: 30,
  },
  image: {
    width: '100%',
    height: 200,
    marginBottom: 30,
  },
  loginText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
  },
  button: {
    width: 200,
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  userButton: {
    backgroundColor: '#26a69a', // Teal[400]
  },
  adminButton: {
    backgroundColor: '#f44336', // Red[500]
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default WelcomeScreen;
