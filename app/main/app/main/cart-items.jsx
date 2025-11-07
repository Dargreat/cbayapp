import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// **UPDATED PATH**
import { router } from 'expo-router';
import CustomHeader from '../../components/CustomHeader';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

const DUMMY_PRODUCT_IMAGE = 'https://picsum.photos/80/80';

// ... (rest of the component logic and data remains the same)

const CartItemCard = ({ name, vendor, price, quantity, onQuantityChange, onRemove }) => (
  <View style={styles.cartItemCard}>
    <TouchableOpacity style={styles.removeButton} onPress={onRemove}>
      <Ionicons name="close-circle" size={TYPOGRAPHY.size.xl} color={COLORS.danger} />
    </TouchableOpacity>
    <Image source={{ uri: DUMMY_PRODUCT_IMAGE }} style={styles.productImage} />
    <View style={styles.itemDetails}>
      <Text style={styles.productName} numberOfLines={2}>{name}</Text>
      <Text style={styles.productVendor}>{vendor}</Text>
      <Text style={styles.productPrice}>{price}</Text>
      <View style={styles.quantityContainer}>
        <TouchableOpacity onPress={() => onQuantityChange(quantity - 1)}>
          <Ionicons name="remove-circle-outline" size={TYPOGRAPHY.size.xl} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <Text style={styles.quantityText}>{quantity}</Text>
        <TouchableOpacity onPress={() => onQuantityChange(quantity + 1)}>
          <Ionicons name="add-circle-outline" size={TYPOGRAPHY.size.xl} color={COLORS.primary} />
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const CartItems = () => {
  const cartData = [
    { id: 1, name: 'Vintage Denim Jacket', vendor: 'Teez thrift store', price: '₦30,000', quantity: 1 },
    { id: 2, name: 'Iphone 17RX', vendor: 'AZ Gadget store', price: '₦800,000', quantity: 1 },
    { id: 3, name: 'Hiking Boots', vendor: 'Outdoor Gear Hub', price: '₦15,000', quantity: 2 },
  ];

  const subtotal = '₦860,000';
  const shippingFee = '₦2,000';
  const total = '₦862,000';

  const handleQuantityChange = (id, newQuantity) => {
    // Logic to update cart quantity state
    console.log(`Update item ${id} quantity to ${newQuantity}`);
  };

  const handleRemove = (id) => {
    // Logic to remove item from cart state
    console.log(`Remove item ${id}`);
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Cart" showBack={true} />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.cartTitle}>My Cart ({cartData.length} Items)</Text>

        {cartData.map(item => (
          <CartItemCard
            key={item.id}
            {...item}
            onQuantityChange={(qty) => handleQuantityChange(item.id, qty)}
            onRemove={() => handleRemove(item.id)}
          />
        ))}

        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{subtotal}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping Fee</Text>
            <Text style={styles.summaryValue}>{shippingFee}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.summaryTotalLabel}>Total</Text>
            <Text style={styles.summaryTotalValue}>{total}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View style={styles.totalInfo}>
          <Text style={styles.totalLabel}>Total Payment</Text>
          <Text style={styles.totalAmount}>{total}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton} onPress={() => router.push('main/checkout')}>
          <Text style={styles.checkoutButtonText}>Checkout</Text>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.m,
    paddingBottom: SPACING.xxl * 3, 
  },
  cartTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
    marginBottom: SPACING.m,
  },
  cartItemCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    padding: SPACING.s,
    marginBottom: SPACING.m,
    position: 'relative',
    alignItems: 'center',
  },
  removeButton: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    zIndex: 10,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: SPACING.xs,
    marginRight: SPACING.s,
    resizeMode: 'cover',
  },
  itemDetails: {
    flex: 1,
  },
  productName: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  productVendor: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  productPrice: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
    marginBottom: SPACING.s,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.s,
  },
  quantityText: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
    marginHorizontal: SPACING.m,
  },
  // Summary Styles
  summaryContainer: {
    marginTop: SPACING.m,
    padding: SPACING.m,
    backgroundColor: COLORS.white,
    borderRadius: SPACING.s,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryTitle: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
    marginBottom: SPACING.m,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.s,
  },
  summaryLabel: {
    fontSize: TYPOGRAPHY.size.m,
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: TYPOGRAPHY.size.m,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.s,
    marginTop: SPACING.s,
  },
  summaryTotalLabel: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
  },
  summaryTotalValue: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primary,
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
  checkoutButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.m,
    borderRadius: SPACING.s,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weight.bold,
    fontSize: TYPOGRAPHY.size.l,
  },
});

export default CartItems;