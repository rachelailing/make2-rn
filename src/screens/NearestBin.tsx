import React, { useMemo } from 'react';
import { StyleSheet, Text, View, Image, ScrollView, SafeAreaView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import BottomNav from '../components/BottomNav';

interface Bin {
  location: string;
  status: string;
  distance: number;
}

const bins: Bin[] = [
  { location: 'Block A', status: 'Not Full', distance: 0.5 },
  { location: 'Block B', status: 'Full', distance: 1.2 },
  { location: 'Cafeteria', status: 'Not Full', distance: 0.8 },
  { location: 'Library', status: 'Full', distance: 1.5 },
];

const NearestBin = ({ navigation }: any) => {
  const sortedBins = useMemo(() => {
    return [...bins].sort((a, b) => a.distance - b.distance);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Top Section */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Hi, Arleen</Text>
          <Text style={styles.headerSubtitle}>Seri Iskandar Residency</Text>
        </View>

        <View style={styles.mainContent}>
          {/* Nearest Bins Card */}
          <View style={styles.binsCard}>
            <Image 
              source={require('../../assets/images/robot.jpg')} 
              style={styles.robotImage}
              resizeMode="contain"
            />
            <Text style={styles.cardTitle}>Nearest Available Bins</Text>
            <MaterialIcons name="location-pin" size={40} color="black" style={styles.pinIcon} />
            
            <View style={styles.binList}>
              {sortedBins.map((bin, index) => (
                <View key={index} style={styles.binItem}>
                  <MaterialIcons 
                    name={bin.status === 'Full' ? 'error' : 'check'} 
                    size={24} 
                    color={bin.status === 'Full' ? '#f44336' : '#4caf50'} 
                    style={styles.binIcon} 
                  />
                  <View>
                    <Text style={styles.binLocation}>{bin.location}</Text>
                    <Text style={styles.binStatus}>
                      Status: {bin.status} - {bin.distance} km away
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <BottomNav navigation={navigation} currentScreen="NearestBin" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 80, // Space for bottom nav
  },
  header: {
    backgroundColor: '#e0f2f1', // teal.shade100
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#008080', // teal
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#616161',
  },
  mainContent: {
    padding: 20,
  },
  binsCard: {
    backgroundColor: '#f1f8f7', // teal.shade50
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  robotImage: {
    height: 100,
    width: 100,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#008080',
    textAlign: 'center',
    marginBottom: 10,
  },
  pinIcon: {
    marginBottom: 10,
  },
  binList: {
    width: '100%',
    marginTop: 10,
  },
  binItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
  },
  binIcon: {
    marginRight: 15,
  },
  binLocation: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  binStatus: {
    fontSize: 14,
    color: '#757575',
  },
});

export default NearestBin;
