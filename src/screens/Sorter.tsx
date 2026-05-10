import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, ActivityIndicator } from 'react-native';
import { Camera, CameraView, useCameraPermissions } from 'expo-camera';
import BottomNav from '../components/BottomNav';

const Sorter = ({ navigation }: any) => {
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ textAlign: 'center' }}>We need your permission to show the camera</Text>
        <BottomNav navigation={navigation} currentScreen="Sorter" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Camera Scanner</Text>
      </View>

      <View style={styles.cameraContainer}>
        <CameraView style={styles.camera} facing="back" />
      </View>

      <View style={styles.resultContainer}>
        <Text style={styles.detectedTitle}>Detected Item: Hyaluronic Acid Serum</Text>
        <Text style={styles.binInfo}>Recycling Bin: Blue (Plastic)</Text>
      </View>

      <BottomNav navigation={navigation} currentScreen="Sorter" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#008080', // teal
  },
  cameraContainer: {
    flex: 1,
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#f5f5f5',
  },
  camera: {
    flex: 1,
  },
  resultContainer: {
    backgroundColor: '#f1f8e9', // lightGreen.shade50
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    paddingBottom: 80, // Space for bottom nav
  },
  detectedTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  binInfo: {
    fontSize: 16,
    color: '#008080',
  },
});

export default Sorter;
