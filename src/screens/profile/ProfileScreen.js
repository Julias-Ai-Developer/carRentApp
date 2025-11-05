import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';

const ProfileScreen = ({ navigation }) => {
  const { logout } = useAuth();
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    memberSince: 'January 2023',
    totalBookings: 12,
    profileImage: null, // Will use placeholder for now
  });

  const menuItems = [
    { icon: 'person-outline', title: 'Edit Profile', onPress: () => handleEditProfile() },
    { icon: 'car-outline', title: 'My Bookings', onPress: () => navigation.navigate('MyBookings') },
    { icon: 'card-outline', title: 'Payment Methods', onPress: () => handlePaymentMethods() },
    { icon: 'location-outline', title: 'Addresses', onPress: () => handleAddresses() },
    { icon: 'settings-outline', title: 'Settings', onPress: () => handleSettings() },
    { icon: 'help-circle-outline', title: 'Help & Support', onPress: () => handleHelpSupport() },
    { icon: 'information-circle-outline', title: 'About', onPress: () => handleAbout() },
    { icon: 'log-out-outline', title: 'Logout', onPress: () => handleLogout(), isLogout: true },
  ];

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Edit profile functionality will be implemented');
  };

  const handlePaymentMethods = () => {
    Alert.alert('Payment Methods', 'Payment methods functionality will be implemented');
  };

  const handleAddresses = () => {
    Alert.alert('Addresses', 'Addresses functionality will be implemented');
  };

  const handleSettings = () => {
    Alert.alert('Settings', 'Settings functionality will be implemented');
  };

  const handleHelpSupport = () => {
    Alert.alert('Help & Support', 'Help & support functionality will be implemented');
  };

  const handleAbout = () => {
    Alert.alert('About', 'Car Rental App v1.0.0\n\nYour trusted car rental service');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          onPress: () => {
            // Call logout function to update auth state
            logout();
          },
          style: 'destructive'
        }
      ]
    );
  };

  const renderMenuItem = (item, index) => (
    <TouchableOpacity key={index} style={styles.menuItem} onPress={item.onPress}>
      <View style={styles.menuItemLeft}>
        <Ionicons name={item.icon} size={24} color={item.isLogout ? colors.error : colors.textPrimary} />
        <Text style={[styles.menuItemText, item.isLogout && styles.logoutText]}>
          {item.title}
        </Text>
      </View>
      <Ionicons 
        name="chevron-forward-outline" 
        size={20} 
        color={item.isLogout ? colors.error : colors.grey} 
      />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            {user.profileImage ? (
              <Image source={{ uri: user.profileImage }} style={styles.profileImage} />
            ) : (
              <View style={styles.profileImagePlaceholder}>
                <Ionicons name="person" size={60} color={colors.white} />
              </View>
            )}
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
            <Text style={styles.userPhone}>{user.phone}</Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user.totalBookings}</Text>
            <Text style={styles.statLabel}>Total Bookings</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user.memberSince}</Text>
            <Text style={styles.statLabel}>Member Since</Text>
          </View>
        </View>
      </View>

      <View style={styles.menuContainer}>
        <Text style={styles.menuTitle}>Account Settings</Text>
        {menuItems.map((item, index) => renderMenuItem(item, index))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: 40,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  profileImageContainer: {
    marginRight: 20,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  profileImagePlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
    marginBottom: 2,
  },
  userPhone: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.8,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 25,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.white,
    opacity: 0.8,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 20,
  },
  menuContainer: {
    backgroundColor: colors.white,
    marginTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 20,
    marginTop: 20,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    color: colors.textPrimary,
    marginLeft: 15,
  },
  logoutText: {
    color: colors.error,
  },
});

export default ProfileScreen;