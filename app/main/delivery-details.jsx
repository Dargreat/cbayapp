import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// **UPDATED PATH**
import { router } from 'expo-router';
import CustomHeader from '../../components/CustomHeader';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

// ... (rest of the component logic and data remains the same)

const AddressCard = ({ name, address, selected, onSelect, onEdit }) => (
  <TouchableOpacity 
    style={[styles.addressCard, selected && styles.selectedAddressCard]} 
    onPress={onSelect}
  >
    <Ionicons 
      name={selected ? "radio-button-on" : "radio-button-off"} 
      size={TYPOGRAPHY.size.xl} 
      color={selected ? COLORS.primary : COLORS.textSecondary} 
      style={styles.radioIcon}
    />
    <View style={styles.addressInfo}>
      <Text style={styles.addressName}>{name}</Text>
      <Text style={styles.addressText} numberOfLines={2}>{address}</Text>
    </View>
    <TouchableOpacity onPress={onEdit}>
      <Ionicons name="create-outline" size={TYPOGRAPHY.size.xl} color={COLORS.textSecondary} />
    </TouchableOpacity>
  </TouchableOpacity>
);

const DeliveryDetails = () => {
  const [addresses, setAddresses] = useState([
    { id: 1, name: 'Home', details: 'Hall B, Block 3, Room 104, Student Hostel, Unilorin.', isSelected: true },
    { id: 2, name: 'Office', details: 'Faculty of Engineering Building, Room 201, Main Campus.', isSelected: false },
  ]);

  const handleSelectAddress = (id) => {
    setAddresses(addresses.map(addr => ({ ...addr, isSelected: addr.id === id })));
  };

  const handleEditAddress = (id) => {
    console.log(`Edit address ${id}`);
  };

  const handleAddAddress = () => {
    console.log("Add new address");
  };

  const handleConfirm = () => {
    router.back(); 
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Delivery Details" showBack={true} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Delivery Address</Text>
          {addresses.map(addr => (
            <AddressCard
              key={addr.id}
              name={addr.name}
              address={addr.details}
              selected={addr.isSelected}
              onSelect={() => handleSelectAddress(addr.id)}
              onEdit={() => handleEditAddress(addr.id)}
            />
          ))}
          <TouchableOpacity style={styles.addButton} onPress={handleAddAddress}>
            <Ionicons name="add-circle-outline" size={TYPOGRAPHY.size.l} color={COLORS.primary} />
            <Text style={styles.addButtonText}>Add new address</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Options</Text>
          <View style={styles.optionCard}>
            <Ionicons name="bicycle" size={TYPOGRAPHY.size.xl} color={COLORS.primary} />
            <View style={styles.optionDetails}>
              <Text style={styles.optionTitle}>Standard Delivery (3 days)</Text>
              <Text style={styles.optionPrice}>₦2,000</Text>
            </View>
          </View>
        </View>
        
        {/* Promo Code Input */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Promo Code</Text>
          <View style={styles.promoInputContainer}>
            <TextInput
              style={styles.promoInput}
              placeholder="Enter promo code"
              placeholderTextColor={COLORS.placeholder}
            />
            <TouchableOpacity style={styles.applyButton}>
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.confirmButtonText}>Confirm Delivery Details</Text>
      </TouchableOpacity>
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
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    padding: SPACING.m,
    marginBottom: SPACING.s,
    borderWidth: 1,
    borderColor: COLORS.card,
  },
  selectedAddressCard: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  radioIcon: {
    marginRight: SPACING.m,
  },
  addressInfo: {
    flex: 1,
    marginRight: SPACING.s,
  },
  addressName: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
  },
  addressText: {
    fontSize: TYPOGRAPHY.size.m,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
    padding: SPACING.s,
    borderRadius: SPACING.s,
    marginTop: SPACING.m,
    borderStyle: 'dashed',
  },
  addButtonText: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.primary,
    marginLeft: SPACING.s,
  },
  // Delivery Option Styles
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    padding: SPACING.m,
  },
  optionDetails: {
    flex: 1,
    marginLeft: SPACING.m,
  },
  optionTitle: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
  },
  optionPrice: {
    fontSize: TYPOGRAPHY.size.m,
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weight.bold,
    marginTop: SPACING.xs,
  },
  // Promo Code Styles
  promoInputContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    overflow: 'hidden',
    height: 50,
  },
  promoInput: {
    flex: 1,
    paddingHorizontal: SPACING.m,
    fontSize: TYPOGRAPHY.size.l,
    color: COLORS.text,
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.m,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyButtonText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weight.semibold,
    fontSize: TYPOGRAPHY.size.l,
  },
  // Fixed Button
  confirmButton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.m,
    marginHorizontal: SPACING.m,
    marginBottom: SPACING.l,
    borderRadius: SPACING.s,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weight.bold,
    fontSize: TYPOGRAPHY.size.l,
  },
});

export default DeliveryDetails;