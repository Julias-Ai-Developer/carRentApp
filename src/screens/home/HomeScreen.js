import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import Card from '../../components/Card';

// Mock data for vehicles with local images
const VEHICLES = [
  {
    id: '1',
    name: 'Toyota Camry',
    type: 'Sedan',
    price: 50,
    image: require('../../../assets/images/car.jpeg'),
    available: true,
    location: 'Downtown',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Honda CR-V',
    type: 'SUV',
    price: 65,
    image: require('../../../assets/images/car1.jpeg'),
    available: true,
    location: 'Airport',
    rating: 4.5,
  },
  {
    id: '3',
    name: 'Ford F-150',
    type: 'Truck',
    price: 80,
    image: require('../../../assets/images/carnew.jpeg'),
    available: false,
    location: 'Suburb',
    rating: 4.7,
  },
  {
    id: '4',
    name: 'Mercedes-AMG GLE',
    type: 'Luxury SUV',
    price: 120,
    image: require('../../../assets/images/Mercedes-AMG GLE Coupé – Luxury SUV with Sporty Style.jpeg'),
    available: true,
    location: 'City Center',
    rating: 4.9,
  },
];

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredVehicles, setFilteredVehicles] = useState(VEHICLES);

  const handleSearch = (text) => {
    setSearchQuery(text);
    const filtered = VEHICLES.filter(vehicle => 
      vehicle.name.toLowerCase().includes(text.toLowerCase()) ||
      vehicle.type.toLowerCase().includes(text.toLowerCase()) ||
      vehicle.location.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredVehicles(filtered);
  };

  const renderVehicleItem = ({ item }) => (
    <TouchableOpacity 
      onPress={() => navigation.navigate('VehicleDetail', { vehicle: item })}
    >
      <Card style={styles.vehicleCard}>
        <Image source={item.image} style={styles.vehicleImage} />
        <View style={styles.vehicleInfo}>
          <View style={styles.vehicleHeader}>
            <Text style={styles.vehicleName}>{item.name}</Text>
            {item.available ? (
              <View style={styles.availableBadge}>
                <Text style={styles.availableText}>Available</Text>
              </View>
            ) : (
              <View style={[styles.availableBadge, styles.unavailableBadge]}>
                <Text style={styles.unavailableText}>Unavailable</Text>
              </View>
            )}
          </View>
          
          <Text style={styles.vehicleType}>{item.type}</Text>
          
          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={16} color={colors.primary} />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>
          
          <View style={styles.vehicleFooter}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={16} color="#FFC107" />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
            <Text style={styles.priceText}>${item.price}/day</Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.grey} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search vehicles..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>
      
      <FlatList
        data={filteredVehicles}
        renderItem={renderVehicleItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.lightGrey,
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 16,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  listContainer: {
    paddingBottom: 16,
  },
  vehicleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  vehicleImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 12,
  },
  vehicleInfo: {
    flex: 1,
  },
  vehicleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  vehicleName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  availableBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  availableText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  unavailableBadge: {
    backgroundColor: colors.grey,
  },
  unavailableText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  vehicleType: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  vehicleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: 'bold',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
});

export default HomeScreen;