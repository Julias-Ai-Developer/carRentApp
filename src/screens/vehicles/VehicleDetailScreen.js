import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import Button from '../../components/Button';

const VehicleDetailScreen = ({ route, navigation }) => {
  const { vehicle } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={vehicle.image} style={styles.image} />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{vehicle.name}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${vehicle.price}</Text>
            <Text style={styles.priceUnit}>/day</Text>
          </View>
        </View>
        
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="car-outline" size={20} color={colors.primary} />
            <Text style={styles.infoText}>{vehicle.type}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="location-outline" size={20} color={colors.primary} />
            <Text style={styles.infoText}>{vehicle.location}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="star" size={20} color="#FFC107" />
            <Text style={styles.infoText}>{vehicle.rating}</Text>
          </View>
        </View>
        
        {vehicle.available ? (
          <View style={styles.availableBadge}>
            <Text style={styles.availableText}>Available Now</Text>
          </View>
        ) : (
          <View style={[styles.availableBadge, styles.unavailableBadge]}>
            <Text style={styles.unavailableText}>Currently Unavailable</Text>
          </View>
        )}
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>
            Experience the comfort and reliability of the {vehicle.name}. This {vehicle.type} 
            offers excellent fuel efficiency, smooth handling, and all the modern features 
            you need for a comfortable journey. Perfect for both city driving and longer trips.
          </Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
              <Text style={styles.featureText}>Air Conditioning</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
              <Text style={styles.featureText}>Bluetooth</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
              <Text style={styles.featureText}>Navigation System</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
              <Text style={styles.featureText}>Backup Camera</Text>
            </View>
          </View>
        </View>
        
        <Button 
          title="Book Now" 
          onPress={() => navigation.navigate('Booking', { vehicle })}
          disabled={!vehicle.available}
          style={styles.bookButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    flex: 1,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  priceUnit: {
    fontSize: 14,
    color: colors.textSecondary,
    marginLeft: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    marginLeft: 4,
    fontSize: 14,
    color: colors.textSecondary,
  },
  availableBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  availableText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  unavailableBadge: {
    backgroundColor: colors.grey,
  },
  unavailableText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  featuresList: {
    marginTop: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    marginLeft: 8,
    fontSize: 14,
    color: colors.textSecondary,
  },
  bookButton: {
    marginTop: 16,
  },
});

export default VehicleDetailScreen;