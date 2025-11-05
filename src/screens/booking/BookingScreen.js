import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { colors } from '../../theme/colors';
import Button from '../../components/Button';
import Card from '../../components/Card';

const BookingScreen = ({ route, navigation }) => {
  const { vehicle } = route.params;
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date(Date.now() + 86400000)); // Tomorrow
  const [openStartDate, setOpenStartDate] = useState(false);
  const [openEndDate, setOpenEndDate] = useState(false);
  
  // Calculate total days
  const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
  
  // Calculate total price
  const totalPrice = days * vehicle.price;
  
  return (
    <ScrollView style={styles.container}>
      <Card style={styles.vehicleCard}>
        <Text style={styles.vehicleName}>{vehicle.name}</Text>
        <Text style={styles.vehicleType}>{vehicle.type} • {vehicle.location}</Text>
        <Text style={styles.priceText}>${vehicle.price}/day</Text>
      </Card>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Dates</Text>
        
        <View style={styles.dateContainer}>
          <Text style={styles.dateLabel}>Start Date</Text>
          <Button 
            title={startDate.toDateString()} 
            onPress={() => setOpenStartDate(true)}
            type="outline"
            style={styles.dateButton}
          />
          <DatePicker
            modal
            open={openStartDate}
            date={startDate}
            mode="date"
            minimumDate={new Date()}
            onConfirm={(date) => {
              setOpenStartDate(false);
              setStartDate(date);
              // Ensure end date is after start date
              if (endDate <= date) {
                setEndDate(new Date(date.getTime() + 86400000));
              }
            }}
            onCancel={() => setOpenStartDate(false)}
          />
        </View>
        
        <View style={styles.dateContainer}>
          <Text style={styles.dateLabel}>End Date</Text>
          <Button 
            title={endDate.toDateString()} 
            onPress={() => setOpenEndDate(true)}
            type="outline"
            style={styles.dateButton}
          />
          <DatePicker
            modal
            open={openEndDate}
            date={endDate}
            mode="date"
            minimumDate={new Date(startDate.getTime() + 86400000)}
            onConfirm={(date) => {
              setOpenEndDate(false);
              setEndDate(date);
            }}
            onCancel={() => setOpenEndDate(false)}
          />
        </View>
      </View>
      
      <Card style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Booking Summary</Text>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Vehicle</Text>
          <Text style={styles.summaryValue}>{vehicle.name}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Duration</Text>
          <Text style={styles.summaryValue}>{days} day{days > 1 ? 's' : ''}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Price per day</Text>
          <Text style={styles.summaryValue}>${vehicle.price}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${totalPrice}</Text>
        </View>
      </Card>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        
        <View style={styles.paymentOptions}>
          <Button 
            title="MTN MoMo" 
            onPress={() => navigation.navigate('Payment', { vehicle, startDate, endDate, totalPrice, paymentMethod: 'momo' })}
            style={styles.paymentButton}
          />
          
          <Button 
            title="PayPal" 
            onPress={() => navigation.navigate('Payment', { vehicle, startDate, endDate, totalPrice, paymentMethod: 'paypal' })}
            style={styles.paymentButton}
          />
          
          <Button 
            title="Stripe" 
            onPress={() => navigation.navigate('Payment', { vehicle, startDate, endDate, totalPrice, paymentMethod: 'stripe' })}
            style={styles.paymentButton}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  vehicleCard: {
    marginBottom: 16,
  },
  vehicleName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  vehicleType: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  priceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  dateContainer: {
    marginBottom: 16,
  },
  dateLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  dateButton: {
    backgroundColor: colors.white,
  },
  summaryCard: {
    marginBottom: 24,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  paymentOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  paymentButton: {
    flex: 1,
    marginHorizontal: 4,
  },
});

export default BookingScreen;