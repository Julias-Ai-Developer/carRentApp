import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import Card from '../../components/Card';

// Mock booking data
const BOOKINGS = [
  {
    id: '1',
    vehicleName: 'Toyota Camry',
    vehicleImage: require('../../../assets/images/car1.jpeg'),
    vehicleId: '1',
    vehicleType: 'Sedan',
    pricePerDay: 50,
    rating: 4.5,
    bookingDate: '2024-01-15',
    pickupDate: '2024-01-20',
    returnDate: '2024-01-25',
    status: 'active',
    totalAmount: 250,
    location: 'Downtown Branch',
  },
  {
    id: '2',
    vehicleName: 'Honda CR-V',
    vehicleImage: require('../../../assets/images/carnew.jpeg'),
    vehicleId: '2',
    vehicleType: 'SUV',
    pricePerDay: 65,
    rating: 4.7,
    bookingDate: '2024-01-10',
    pickupDate: '2024-01-12',
    returnDate: '2024-01-15',
    status: 'completed',
    totalAmount: 195,
    location: 'Airport Branch',
  },
  {
    id: '3',
    vehicleName: 'Ford F-150',
    vehicleImage: require('../../../assets/images/carrr.jpeg'),
    vehicleId: '3',
    vehicleType: 'Truck',
    pricePerDay: 80,
    rating: 4.3,
    bookingDate: '2024-01-05',
    pickupDate: '2024-01-08',
    returnDate: '2024-01-10',
    status: 'cancelled',
    totalAmount: 160,
    location: 'Suburb Branch',
  },
];

const MyBookingsScreen = ({ navigation }) => {
  const [bookings, setBookings] = useState(BOOKINGS);
  const [selectedTab, setSelectedTab] = useState('all');

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return colors.primary;
      case 'completed':
        return colors.success;
      case 'cancelled':
        return colors.error;
      default:
        return colors.grey;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const filteredBookings = selectedTab === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.status === selectedTab);

  const renderBookingItem = ({ item }) => (
    <Card style={styles.bookingCard}>
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingId}>Booking #{item.id}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
        </View>
      </View>

      <View style={styles.bookingContent}>
        <Image source={item.vehicleImage} style={styles.vehicleImage} />
        
        <View style={styles.bookingDetails}>
          <Text style={styles.vehicleName}>{item.vehicleName}</Text>
          <Text style={styles.bookingDate}>Booked on: {item.bookingDate}</Text>
          
          <View style={styles.dateContainer}>
            <Ionicons name="calendar-outline" size={16} color={colors.primary} />
            <Text style={styles.dateText}>Pickup: {item.pickupDate}</Text>
          </View>
          
          <View style={styles.dateContainer}>
            <Ionicons name="calendar-outline" size={16} color={colors.primary} />
            <Text style={styles.dateText}>Return: {item.returnDate}</Text>
          </View>
          
          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={16} color={colors.primary} />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>

          <View style={styles.amountContainer}>
            <Text style={styles.amountLabel}>Total Amount:</Text>
            <Text style={styles.amountValue}>${item.totalAmount}</Text>
          </View>
        </View>
      </View>

      <View style={styles.bookingActions}>
        {item.status === 'active' && (
          <>
            <TouchableOpacity 
              style={[styles.actionButton, styles.cancelButton]}
              onPress={() => handleCancelBooking(item.id)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.actionButton, styles.extendButton]}
              onPress={() => handleExtendBooking(item.id)}
            >
              <Text style={styles.extendButtonText}>Extend</Text>
            </TouchableOpacity>
          </>
        )}
        {item.status === 'completed' && (
          <TouchableOpacity 
            style={[styles.actionButton, styles.rebookButton]}
            onPress={() => handleRebook(item)}
          >
            <Text style={styles.rebookButtonText}>Rebook</Text>
          </TouchableOpacity>
        )}
      </View>
    </Card>
  );

  const handleCancelBooking = (bookingId) => {
    // Update booking status to cancelled
    setBookings(bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: 'cancelled' } : booking
    ));
  };

  const handleExtendBooking = (bookingId) => {
    // Navigate to extend booking screen or show extend options
    alert('Extend booking functionality will be implemented');
  };

  const handleRebook = (booking) => {
    // Navigate to vehicle detail with vehicle data
    const vehicle = {
      id: booking.vehicleId,
      name: booking.vehicleName,
      type: booking.vehicleType || 'Sedan',
      price: booking.pricePerDay || 50,
      image: booking.vehicleImage,
      location: booking.location,
      rating: booking.rating || 4.5,
      available: true
    };
    navigation.navigate('VehicleDetail', { vehicle });
  };

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'active', label: 'Active' },
    { id: 'completed', label: 'Completed' },
    { id: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, selectedTab === tab.id && styles.activeTab]}
            onPress={() => setSelectedTab(tab.id)}
          >
            <Text style={[styles.tabText, selectedTab === tab.id && styles.activeTabText]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredBookings}
        renderItem={renderBookingItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={(
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={64} color={colors.grey} />
            <Text style={styles.emptyText}>No bookings found</Text>
            <Text style={styles.emptySubtext}>
              {selectedTab === 'all' 
                ? 'You haven\'t made any bookings yet'
                : `No ${selectedTab} bookings found`
              }
            </Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  activeTabText: {
    color: colors.white,
  },
  listContainer: {
    padding: 16,
    paddingBottom: 20,
  },
  bookingCard: {
    marginBottom: 16,
    padding: 16,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bookingId: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: 'bold',
  },
  bookingContent: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  vehicleImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  bookingDetails: {
    flex: 1,
  },
  vehicleName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  bookingDate: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 6,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  locationText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 6,
  },
  amountContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  amountValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  bookingActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 8,
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
  },
  cancelButton: {
    borderColor: colors.error,
    backgroundColor: colors.white,
  },
  cancelButtonText: {
    color: colors.error,
    fontSize: 14,
    fontWeight: '500',
  },
  extendButton: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  extendButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '500',
  },
  rebookButton: {
    borderColor: colors.success,
    backgroundColor: colors.success,
  },
  rebookButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: colors.textSecondary,
    marginTop: 16,
    fontWeight: '500',
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.grey,
    marginTop: 8,
    textAlign: 'center',
  },
});

export default MyBookingsScreen;