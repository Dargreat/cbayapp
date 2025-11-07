import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// **UPDATED PATH**
import { router } from 'expo-router';
import CustomHeader from '../../components/CustomHeader';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

// ... (rest of the component logic and data remains the same)

const PaymentOption = ({ title, details, icon, selected, onSelect }) => (
  <TouchableOpacity 
    style={[styles.paymentOption, selected && styles.selectedPaymentOption]} 
    onPress={onSelect}
  >
    <Ionicons 
      name={icon} 
      size={TYPOGRAPHY.size.xl} 
      color={selected ? COLORS.primary : COLORS.textSecondary} 
      style={styles.optionIcon}
    />
    <View style={styles.optionDetails}>
      <Text style={styles.optionTitle}>{title}</Text>
      <Text style={styles.optionDetail}>{details}</Text>
    </View>
    <Ionicons 
      name={selected ? "radio-button-on" : "radio-button-off"} 
      size={TYPOGRAPHY.size.xl} 
      color={selected ? COLORS.primary : COLORS.textSecondary} 
    />
  </TouchableOpacity>
);

const MakePayment = () => {
  const [selectedMethod, setSelectedMethod] = useState('card');

  const totalAmount = '₦862,000';

  const handleConfirm = () => {
    router.back(); 
  };

  const paymentMethods = [
    { id: 'card', title: 'Debit/Credit Card', details: 'MasterCard **** 1234', icon: 'card-outline' },
    { id: 'bank', title: 'Bank Transfer', details: 'Pay using your bank app', icon: 'business-outline' },
    { id: 'cash', title: 'Cash on Delivery', details: 'Pay when the item arrives', icon: 'cash-outline' },
  ];

  const renderCardForm = () => {
    if (selectedMethod !== 'card') return null;

    return (
      <View style={styles.cardForm}>
        <Text style={styles.formTitle}>Card Details</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Card Number"
          placeholderTextColor={COLORS.placeholder}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.textInput}
          placeholder="Card Holder Name"
          placeholderTextColor={COLORS.placeholder}
        />
        <View style={styles.rowInputs}>
          <TextInput
            style={[styles.textInput, styles.halfInput]}
            placeholder="MM/YY"
            placeholderTextColor={COLORS.placeholder}
            keyboardType="numeric"
          />
          <TextInput
            style={[styles.textInput, styles.halfInput]}
            placeholder="CVV"
            placeholderTextColor={COLORS.placeholder}
            keyboardType="numeric"
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Make Payment" showBack={true} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Payment Method</Text>
          {paymentMethods.map(method => (
            <PaymentOption
              key={method.id}
              {...method}
              selected={selectedMethod === method.id}
              onSelect={() => setSelectedMethod(method.id)}
            />
          ))}
        </View>

        {renderCardForm()}
        
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.totalInfo}>
          <Text style={styles.totalLabel}>Amount to Pay</Text>
          <Text style={styles.totalAmount}>{totalAmount}</Text>
        </View>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Confirm Payment</Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: SPACING.xxl * 2, 
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
    marginBottom: SPACING.m,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    padding: SPACING.m,
    marginBottom: SPACING.s,
    borderWidth: 1,
    borderColor: COLORS.card,
  },
  selectedPaymentOption: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  optionIcon: {
    marginRight: SPACING.m,
  },
  optionDetails: {
    flex: 1,
    marginRight: SPACING.s,
  },
  optionTitle: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
  },
  optionDetail: {
    fontSize: TYPOGRAPHY.size.m,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  // Card Form Styles
  cardForm: {
    padding: SPACING.m,
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    marginBottom: SPACING.l,
  },
  formTitle: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
    marginBottom: SPACING.m,
  },
  textInput: {
    backgroundColor: COLORS.white,
    borderRadius: SPACING.xs,
    padding: SPACING.s,
    paddingHorizontal: SPACING.m,
    marginBottom: SPACING.m,
    fontSize: TYPOGRAPHY.size.l,
    color: COLORS.text,
  },
  rowInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
    marginBottom: 0,
  },
  // Bottom Bar Styles
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
    height: 90, 
  },
  totalInfo: {
    paddingRight: SPACING.m,
  },
  totalLabel: {
    fontSize: TYPOGRAPHY.size.m,
    color: COLORS.textSecondary,
  },
  totalAmount: {
    fontSize: TYPOGRAPHY.size.xxl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primary,
  },
  confirmButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.m,
    borderRadius: SPACING.s,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weight.bold,
    fontSize: TYPOGRAPHY.size.l,
  },
});

export default MakePayment;