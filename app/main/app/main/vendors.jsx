import { Ionicons } from '@expo/vector-icons';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
// CORRECTED PATH
import { router } from 'expo-router';
import CustomHeader from '../../components/CustomHeader';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

const DUMMY_VENDOR_IMAGE = 'https://picsum.photos/70/70';
const DUMMY_PRODUCT_IMAGE = 'https://picsum.photos/150/200';

const TopVendorCard = ({ onPress }) => (
  <TouchableOpacity style={styles.topVendorCard} onPress={onPress}>
    <Image source={{ uri: DUMMY_VENDOR_IMAGE }} style={styles.topVendorImage} />
    <View style={styles.topVendorInfo}>
      <Text style={styles.topVendorName}>Teez thrift Store</Text>
      <Text style={styles.topVendorDetails}>Hall 3 • 200m away</Text>
      <View style={styles.topVendorRating}>
        <Ionicons name="star" size={TYPOGRAPHY.size.s} color={COLORS.star} />
        <Text style={styles.topVendorRatingText}>4.8</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const ProductCard = ({ name, vendor, price, onPress }) => (
  <TouchableOpacity style={styles.productCard} onPress={onPress}>
    <Image source={{ uri: DUMMY_PRODUCT_IMAGE }} style={styles.productImage} />
    <View style={styles.productDetails}>
      <Text style={styles.productName} numberOfLines={2}>{name}</Text>
      <Text style={styles.productVendor}>{vendor}</Text>
    </View>
  </TouchableOpacity>
);

const Vendors = () => {
  const topVendors = new Array(6).fill(null).map((_, i) => ({ id: i }));
  const recommended = [
    { name: 'Vintage Denim Jacket', vendor: 'Teez thrift store', price: '₦30,000' },
    { name: 'Iphone 17RX store frl2', vendor: 'AZ Gadget store', price: '₦800,000' },
  ];

  return (
    <View style={styles.container}>
      <CustomHeader title="Vendors" showBack={true} />

      <View style={styles.searchBar}>
        <Ionicons name="search" size={TYPOGRAPHY.size.l} color={COLORS.placeholder} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search vendors and items"
          placeholderTextColor={COLORS.placeholder}
        />
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={TYPOGRAPHY.size.l} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Vendors</Text>
          <View style={styles.vendorGrid}>
            {topVendors.map((vendor) => (
              <TopVendorCard key={vendor.id} onPress={() => router.push('main/vendor-details')} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended for You</Text>
            <TouchableOpacity onPress={() => console.log('View all Recommended')}>
              {/* FIX APPLIED: Used &gt; instead of > */}
              <Text style={styles.viewAllText}>View all &gt;</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.recommendedGrid}>
            {recommended.map((product, index) => (
              <ProductCard key={index} {...product} onPress={() => console.log('Product Details')} />
            ))}
          </View>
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
    paddingHorizontal: SPACING.m,
    paddingBottom: SPACING.l,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    height: 48,
    marginHorizontal: SPACING.m,
    marginTop: SPACING.s,
    marginBottom: SPACING.l,
    paddingHorizontal: SPACING.s,
  },
  searchIcon: {
    marginRight: SPACING.s,
  },
  searchInput: {
    flex: 1,
    fontSize: TYPOGRAPHY.size.l,
    color: COLORS.text,
  },
  filterButton: {
    padding: SPACING.xs,
  },
  section: {
    marginBottom: SPACING.l,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.m,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
    marginBottom: SPACING.m,
  },
  viewAllText: {
    fontSize: TYPOGRAPHY.size.m,
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weight.semibold,
  },
  vendorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  topVendorCard: {
    width: '48%',
    marginBottom: SPACING.m,
    backgroundColor: COLORS.white,
    borderRadius: SPACING.s,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.s,
  },
  topVendorImage: {
    width: '100%',
    height: 100,
    borderRadius: SPACING.s,
    marginBottom: SPACING.s,
    resizeMode: 'cover',
  },
  topVendorInfo: {
    paddingHorizontal: SPACING.xs,
  },
  topVendorName: {
    fontSize: TYPOGRAPHY.size.m,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
  },
  topVendorDetails: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
    marginVertical: 2,
  },
  topVendorRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topVendorRatingText: {
    fontSize: TYPOGRAPHY.size.s,
    marginLeft: SPACING.xs,
    color: COLORS.textSecondary,
  },
  recommendedGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    borderRadius: SPACING.s,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    elevation: 2,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  productImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  productDetails: {
    padding: SPACING.s,
  },
  productName: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
    marginBottom: SPACING.xs,
    height: 40,
  },
  productVendor: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
  },
});

export default Vendors;