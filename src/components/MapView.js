import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { colors } from '../theme/colors';

// This is a placeholder for a real map implementation
// In a real app, you would use react-native-maps or a similar library
const MapView = ({ location, style }) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>Map View</Text>
        <Text style={styles.locationText}>{location}</Text>
        <Image 
          source={{ uri: 'https://via.placeholder.com/400x200?text=Map+Placeholder' }}
          style={styles.mapImage}
          resizeMode="cover"
        />
        <View style={styles.pinContainer}>
          <View style={styles.pin}>
            <View style={styles.pinHead} />
            <View style={styles.pinTail} />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textSecondary,
    position: 'absolute',
    top: 10,
    zIndex: 1,
  },
  locationText: {
    fontSize: 14,
    color: colors.textSecondary,
    position: 'absolute',
    bottom: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 4,
    zIndex: 1,
  },
  mapImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  pinContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    zIndex: 2,
  },
  pin: {
    width: 30,
    height: 30,
    marginLeft: -15,
    marginTop: -30,
  },
  pinHead: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.white,
    marginLeft: 5,
  },
  pinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderLeftColor: 'transparent',
    borderRightWidth: 10,
    borderRightColor: 'transparent',
    borderTopWidth: 15,
    borderTopColor: colors.primary,
    marginTop: -5,
  },
});

export default MapView;