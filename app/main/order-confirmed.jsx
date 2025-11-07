import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// **UPDATED PATH**
import { router } from 'expo-router';
import CustomHeader from '../../components/CustomHeader';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

const OrderConfirmed = () => {
  const orderId = 'UNILRN-894723';
  const totalAmount = '₦862,000';

  const handleTrackOrder = () => {
    console.log("Navigate to Order Tracking for ID:", orderId);
  };

  const handleGoHome = () => {
    // Replace the current stack to go back to the main authenticated starting point
    router.replace('main/home'); 
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Order Placed" showBack={false} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Confirmation Icon and Message */}
        <View style={styles.confirmationBox}>
          <Ionicons name="checkmark-circle-sharp" size={SPACING.xxl * 1.5} color={COLORS.primary} style={styles.checkIcon} />
          <Text style={styles.mainTitle}>Order Placed Successfully!</Text>
          <Text style={styles.subText}>
            Your order **#{orderId}** has been confirmed and will be processed soon.
          </Text>
        </View>

        {/* Order Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Order ID</Text>
            <Text style={styles.summaryValue}>#{orderId}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Amount Paid</Text>
            <Text style={[styles.summaryValue, styles.totalAmountText]}>{totalAmount}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Payment Method</Text>
            <Text style={styles.summaryValue}>Debit/Credit Card</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Estimate</Text>
            <Text style={styles.summaryValue}>3 days</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.trackButton} onPress={handleTrackOrder}>
            <Text style={styles.trackButtonText}>Track Order</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.homeButton} onPress={handleGoHome}>
            <Text style={styles.homeButtonText}>Return to Home</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    padding: SPACING.m,
    alignItems: 'center',
  },
  // Confirmation Box Styles
  confirmationBox: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
    marginBottom: SPACING.xl,
  },
  checkIcon: {
    marginBottom: SPACING.m,
  },
  mainTitle: {
    fontSize: TYPOGRAPHY.size.xxl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: SPACING.s,
  },
  subText: {
    fontSize: TYPOGRAPHY.size.l,
    color: COLORS.textSecondary,
    textAlign: 'center',
    paddingHorizontal: SPACING.m,
    lineHeight: 24,
  },
  // Summary Card Styles
  summaryCard: {
    width: '100%',
    padding: SPACING.m,
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.xl,
  },
  summaryTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: SPACING.s,
    marginBottom: SPACING.s,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.s,
  },
  summaryLabel: {
    fontSize: TYPOGRAPHY.size.l,
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
  },
  totalAmountText: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  // Button Styles
  buttonContainer: {
    width: '100%',
    paddingHorizontal: SPACING.m,
  },
  trackButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.m,
    borderRadius: SPACING.s,
    alignItems: 'center',
    marginBottom: SPACING.m,
  },
  trackButtonText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weight.bold,
    fontSize: TYPOGRAPHY.size.l,
  },
  homeButton: {
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.m,
    borderRadius: SPACING.s,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  homeButtonText: {
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weight.bold,
    fontSize: TYPOGRAPHY.size.l,
  },
});

export default OrderConfirmed;