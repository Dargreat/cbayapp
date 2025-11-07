import { Ionicons } from '@expo/vector-icons';
import {
  FlatList,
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
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

// NOTE: Placeholder image URIs
const DUMMY_AVATAR = 'https://picsum.photos/50';
const DUMMY_PRODUCT_IMAGE = 'https://picsum.photos/150/200';
const DUMMY_VENDOR_IMAGE = 'https://picsum.photos/70/70';

const CategoryItem = ({ name, icon, color }) => (
  <View style={styles.categoryItem}>
    <View style={[styles.categoryIconCircle, { backgroundColor: color }]}>
      <Ionicons name={icon} size={24} color={COLORS.white} />
    </View>
    <Text style={styles.categoryText}>{name}</Text>
  </View>
);

const VendorCard = ({ onPress }) => (
  <TouchableOpacity style={styles.vendorCard} onPress={onPress}>
    <Image source={{ uri: DUMMY_VENDOR_IMAGE }} style={styles.vendorImage} />
    <View style={styles.vendorInfo}>
      <Text style={styles.vendorName}>Teez thrift Store</Text>
      <Text style={styles.vendorDetails}>Hall 3 • 200m away</Text>
      <View style={styles.vendorRating}>
        <Ionicons name="star" size={TYPOGRAPHY.size.s} color={COLORS.star} />
        <Text style={styles.vendorRatingText}>4.8</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const ProductCard = ({ name, vendor, price }) => (
  <View style={styles.productCard}>
    <Image source={{ uri: DUMMY_PRODUCT_IMAGE }} style={styles.productImage} />
    <View style={styles.productDetails}>
      <Text style={styles.productName} numberOfLines={2}>{name}</Text>
      <Text style={styles.productVendor}>{vendor}</Text>
      <Text style={styles.productPrice}>{price}</Text>
    </View>
  </View>
);

const TabItem = ({ iconName, label, active, onPress }) => (
  <TouchableOpacity style={styles.tabItem} onPress={onPress}>
    <Ionicons 
      name={active ? iconName : `${iconName}-outline`} 
      size={24} 
      color={active ? COLORS.primary : COLORS.textSecondary} 
    />
    <Text style={[styles.tabLabel, { color: active ? COLORS.primary : COLORS.textSecondary }]}>
      {label}
    </Text>
  </TouchableOpacity>
);


const Home = () => {
  const categories = [
    { name: 'Food stuff', icon: 'pizza', color: '#24A19C' },
    { name: 'Gadget', icon: 'phone-portrait', color: '#C6833D' },
    { name: 'Fashion', icon: 'shirt', color: '#3498DB' },
    { name: 'Books', icon: 'book', color: '#9B59B6' },
    { name: 'Electrics', icon: 'flash', color: '#F39C12' },
  ];
  
  const topVendors = new Array(2).fill(null).map((_, i) => ({
    id: i,
    name: 'Teez thrift Store',
    hall: 'Hall 3',
    distance: '200m away',
    rating: 4.8,
  }));
  
  const recommended = [
    { name: 'Vintage Denim Jacket', vendor: 'Teez thrift store', price: '₦30,000' },
    { name: 'Iphone 17RX store frl2', vendor: 'AZ Gadget store', price: '₦800,000' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <Image source={{ uri: DUMMY_AVATAR }} style={styles.avatar} />
          <View>
            <Text style={styles.greeting}>Hey Azeez</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={TYPOGRAPHY.size.m} color={COLORS.textSecondary} />
              <Text style={styles.location}>University of Ilorin</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationIcon}>
          <Ionicons name="notifications-outline" size={24} color={COLORS.text} />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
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

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity onPress={() => console.log('View all Categories')}>
              {/* FIX APPLIED: Used &gt; instead of > */}
              <Text style={styles.viewAllText}>View all &gt;</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={categories}
            renderItem={({ item }) => <CategoryItem {...item} />}
            keyExtractor={(item) => item.name}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Vendors</Text>
            <TouchableOpacity onPress={() => router.push('main/vendors')}>
              {/* FIX APPLIED: Used &gt; instead of > */}
              <Text style={styles.viewAllText}>View all &gt;</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.vendorGrid}>
            {topVendors.map((vendor) => (
              <VendorCard key={vendor.id} onPress={() => router.push('main/vendor-details')} />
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
              <ProductCard key={index} {...product} />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Tab Bar (Simulated) */}
      <View style={styles.bottomTabBar}>
        <TabItem iconName="home" label="Home" active={true} />
        <TabItem iconName="storefront" label="Vendors" active={false} onPress={() => router.push('main/vendors')} />
        <TabItem iconName="grid" label="Categories" active={false} />
        <TabItem iconName="cart" label="Cart" active={false} onPress={() => router.push('main/cart-items')} />
        <TabItem iconName="person" label="Profile" active={false} />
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
    paddingHorizontal: SPACING.m,
    paddingBottom: SPACING.xxl * 2, 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.m,
    paddingTop: SPACING.xxl, 
    paddingBottom: SPACING.s,
    backgroundColor: COLORS.white,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: SPACING.s,
  },
  greeting: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  location: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  notificationIcon: {
    position: 'relative',
    padding: SPACING.xs,
  },
  notificationDot: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    width: SPACING.s,
    height: SPACING.s,
    borderRadius: SPACING.xs,
    backgroundColor: COLORS.danger,
    borderWidth: 1,
    borderColor: COLORS.white,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    height: 48,
    marginTop: SPACING.l,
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
  },
  viewAllText: {
    fontSize: TYPOGRAPHY.size.m,
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weight.semibold,
  },
  categoryList: {
    paddingVertical: SPACING.xs,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: SPACING.m,
  },
  categoryIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.s,
  },
  categoryText: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
  },
  vendorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  vendorCard: {
    width: '48%', 
    marginBottom: SPACING.s,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    padding: SPACING.s,
  },
  vendorImage: {
    width: 50,
    height: 50,
    borderRadius: SPACING.s,
    marginRight: SPACING.s,
  },
  vendorInfo: {
    flexShrink: 1,
  },
  vendorName: {
    fontSize: TYPOGRAPHY.size.m,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
  },
  vendorDetails: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
  },
  vendorRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  vendorRatingText: {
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
    marginBottom: SPACING.xs,
  },
  productPrice: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
  },
  bottomTabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingVertical: SPACING.s,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabItem: {
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    marginTop: SPACING.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
  },
});

export default Home;