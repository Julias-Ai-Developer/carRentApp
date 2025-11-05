import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { colors } from '../../theme/colors';
import Button from '../../components/Button';
import Card from '../../components/Card';

const PaymentScreen = ({ route, navigation }) => {
  const { vehicle, startDate, endDate, totalPrice, paymentMethod } = route.params;
  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    setLoading(true);
    // Simulate payment process
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        "Payment Successful",
        "Your booking has been confirmed!",
        [
          { 
            text: "OK", 
            onPress: () => navigation.navigate('BookingHistory') 
          }
        ]
      );
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <Card style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Payment Summary</Text>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Vehicle</Text>
          <Text style={styles.summaryValue}>{vehicle.name}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Start Date</Text>
          <Text style={styles.summaryValue}>{startDate.toDateString()}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>End Date</Text>
          <Text style={styles.summaryValue}>{endDate.toDateString()}</Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Payment Method</Text>
          <Text style={styles.summaryValue}>{paymentMethod.toUpperCase()}</Text>
        </View>
        
        <View style={styles.divider} />
        
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>${totalPrice}</Text>
        </View>
      </Card>
      
      <View style={styles.paymentMethodCard}>
        <Text style={styles.paymentMethodTitle}>
          {paymentMethod === 'momo' ? 'MTN MoMo Payment' : 
           paymentMethod === 'paypal' ? 'PayPal Payment' : 'Stripe Payment'}
        </Text>
        
        <Text style={styles.paymentInstructions}>
          {paymentMethod === 'momo' ? 
            'Enter your phone number and confirm the payment on your mobile device.' : 
            'Complete your payment securely through our payment gateway.'}
        </Text>
        
        <Button 
          title={`Pay $${totalPrice}`} 
          onPress={handlePayment} 
          loading={loading}
          style={styles.payButton}
        />
        
        <Button 
          title="Cancel" 
          onPress={() => navigation.goBack()} 
          type="outline"
          style={styles.cancelButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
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
  paymentMethodCard: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 16,
    ...{
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
  },
  paymentMethodTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  paymentInstructions: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 24,
    lineHeight: 20,
  },
  payButton: {
    marginBottom: 12,
  },
  cancelButton: {
    backgroundColor: 'transparent',
  },
});

export default PaymentScreen;