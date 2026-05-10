import React, { useMemo } from 'react';
import { StyleSheet, Text, View, Image, ScrollView, SafeAreaView, FlatList } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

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

const AdminDashboard = () => {
  const optimizedBins = useMemo(() => {
    return bins
      .filter((bin) => bin.status === 'Full')
      .sort((a, b) => a.distance - b.distance);
  }, []);

  const renderBinItem = ({ item }: { item: Bin }) => (
    <View style={styles.binItem}>
      <MaterialIcons name="delete" size={24} color="#f44336" style={styles.binIcon} />
      <View>
        <Text style={styles.binLocation}>{item.location}</Text>
        <Text style={styles.binDistance}>Distance: {item.distance} km away</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Top Section */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Hi, Arleen</Text>
          <Text style={styles.headerSubtitle}>Optimized Collection Route</Text>
        </View>

        <View style={styles.mainContent}>
          {/* Optimized Route Card */}
          <View style={styles.routeCard}>
            <Image 
              source={require('../../assets/images/robot.jpg')} 
              style={styles.robotImage}
              resizeMode="contain"
            />
            <Text style={styles.routeTitle}>Optimized Trash Collection Route</Text>
            <MaterialIcons name="route" size={40} color="black" style={styles.routeIcon} />
            
            {optimizedBins.length > 0 ? (
              <View style={styles.binList}>
                {optimizedBins.map((bin, index) => (
                  <View key={index} style={styles.binItem}>
                    <MaterialIcons name="delete" size={24} color="#f44336" style={styles.binIcon} />
                    <View>
                      <Text style={styles.binLocation}>{bin.location}</Text>
                      <Text style={styles.binDistance}>Distance: {bin.distance} km away</Text>
                    </View>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={styles.noBinsText}>No bins to collect</Text>
            )}
          </View>
        </View>
      </ScrollView>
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
  },
  header: {
    backgroundColor: '#ffebee', // red.shade100 roughly
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fe857d', // coral
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#616161',
  },
  mainContent: {
    padding: 20,
  },
  routeCard: {
    backgroundColor: '#fff5f5', // red.shade50
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  robotImage: {
    height: 100,
    width: 100,
    marginBottom: 10,
  },
  routeTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#f44336',
    textAlign: 'center',
    marginBottom: 10,
  },
  routeIcon: {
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
  binDistance: {
    fontSize: 14,
    color: '#757575',
  },
  noBinsText: {
    marginTop: 20,
    color: '#757575',
  },
});

export default AdminDashboard;
