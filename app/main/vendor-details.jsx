import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// **UPDATED PATH**
import CustomHeader from '../../components/CustomHeader';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

const DUMMY_AVATAR = 'https://picsum.photos/60';
const DUMMY_PRODUCT_IMAGE = 'https://picsum.photos/150/200';

const tabs = ['Products', 'Reviews', 'Location', 'Contact'];

// ... (rest of the component logic and data remains the same)

const ProductItem = ({ name, price, onPress }) => (
  <TouchableOpacity style={styles.productItem} onPress={onPress}>
    <Image source={{ uri: DUMMY_PRODUCT_IMAGE }} style={styles.productImage} />
    <View style={styles.productDetails}>
      <Text style={styles.productName} numberOfLines={2}>{name}</Text>
      <Text style={styles.productVendor}>Teez thrift store</Text>
      <Text style={styles.productPrice}>{price}</Text>
    </View>
  </TouchableOpacity>
);

const ReviewItem = ({ name, rating, date, text }) => (
  <View style={styles.reviewItem}>
    <View style={styles.reviewHeader}>
      <Text style={styles.reviewerName}>{name}</Text>
      <Text style={styles.reviewDate}>{date}</Text>
    </View>
    <View style={styles.ratingRow}>
      {Array(5).fill(0).map((_, i) => (
        <Ionicons
          key={i}
          name={i < rating ? 'star' : 'star-outline'}
          size={TYPOGRAPHY.size.m}
          color={COLORS.star}
          style={styles.starIcon}
        />
      ))}
    </View>
    <Text style={styles.reviewText}>{text}</Text>
  </View>
);

const ReviewStats = ({ score, totalReviews, ratings }) => (
  <View style={styles.reviewStatsContainer}>
    <View style={styles.scoreContainer}>
      <Text style={styles.scoreText}>{score}</Text>
      <Text style={styles.totalReviewsText}>{totalReviews} reviews</Text>
    </View>
    <View style={styles.ratingBars}>
      {ratings.map((count, index) => (
        <View key={index} style={styles.barRow}>
          <Text style={styles.barLabel}>{5 - index} Star</Text>
          <View style={styles.barBackground}>
            <View style={[styles.barFill, { width: `${(count / totalReviews) * 100}%` }]} />
          </View>
          <Text style={styles.barCount}>{count}</Text>
        </View>
      ))}
    </View>
  </View>
);

const VendorDetails = () => {
  const [activeTab, setActiveTab] = useState('Products');

  const productData = [
    { name: 'Vintage Denim Jacket', price: '₦30,000' },
    { name: 'Iphone 17RX store frl2', price: '₦800,000' },
    { name: 'Another cool product', price: '₦5,000' },
    { name: 'Product with a very long name that might wrap', price: '₦12,000' },
  ];

  const reviewData = [
    { name: 'Temi Adeleke', rating: 5, date: '12/12/2023', text: 'Good quality jacket, fast delivery.' },
    { name: 'Ahmed S.', rating: 4, date: '10/11/2023', text: 'Iphone came as described. Only issue was packaging.' },
  ];

  const reviewRatings = [15, 5, 2, 1, 0]; // 5, 4, 3, 2, 1 star counts

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Products':
        return (
          <View style={styles.productsGrid}>
            {productData.map((item, index) => (
              <ProductItem key={index} {...item} onPress={() => console.log('Go to Product Detail')} />
            ))}
          </View>
        );
      case 'Reviews':
        return (
          <View style={styles.reviewsContainer}>
            <ReviewStats score={5.0} totalReviews={23} ratings={reviewRatings} />
            <TouchableOpacity style={styles.writeReviewButton}>
              <Text style={styles.writeReviewButtonText}>Write a review</Text>
            </TouchableOpacity>
            {reviewData.map((review, index) => (
              <ReviewItem key={index} {...review} />
            ))}
          </View>
        );
      case 'Location':
        return (
          <View style={styles.locationContainer}>
            <TouchableOpacity style={styles.locationBubble}>
              <Ionicons name="location-sharp" size={TYPOGRAPHY.size.xl} color={COLORS.primary} />
              <Text style={styles.locationText}>12, Mikel Ogbon Street, Kwara state</Text>
            </TouchableOpacity>
            <Text style={styles.locationMapPlaceholder}></Text>
          </View>
        );
      case 'Contact':
        return (
          <View style={styles.contactContainer}>
            <Text style={styles.contactText}>This vendor has not updated his contact details yet. Check back soon.</Text>
            <TouchableOpacity style={styles.contactButton} onPress={() => console.log('Go to Seller Contact')}>
              <Text style={styles.contactButtonText}>Contact Seller</Text>
            </TouchableOpacity>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Vendor Details" showBack={true} />

      <ScrollView contentContainerStyle={styles.scrollContent} stickyHeaderIndices={[1]} showsVerticalScrollIndicator={false}>
        {/* Vendor Header Info */}
        <View style={styles.vendorHeader}>
          <Image source={{ uri: DUMMY_AVATAR }} style={styles.vendorAvatar} />
          <View style={styles.vendorInfo}>
            <Text style={styles.vendorName}>Teez thrift Store</Text>
            <Text style={styles.vendorBio}>Verified products from trusted student vendors</Text>
          </View>
          <TouchableOpacity style={styles.followButton}>
            <Text style={styles.followButtonText}>Follow</Text>
          </TouchableOpacity>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabBarContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScroll}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tabItem, activeTab === tab && styles.activeTabItem]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>
          {renderTabContent()}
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
    paddingBottom: SPACING.l,
  },
  vendorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.m,
  },
  vendorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: SPACING.m,
  },
  vendorInfo: {
    flex: 1,
    marginRight: SPACING.s,
  },
  vendorName: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
  },
  vendorBio: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  followButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
    borderRadius: SPACING.l,
  },
  followButtonText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weight.semibold,
    fontSize: TYPOGRAPHY.size.m,
  },
  tabBarContainer: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingTop: SPACING.xs,
  },
  tabScroll: {
    paddingHorizontal: SPACING.m,
  },
  tabItem: {
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
    marginRight: SPACING.s,
  },
  activeTabItem: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: TYPOGRAPHY.size.l,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textSecondary,
  },
  activeTabText: {
    color: COLORS.primary,
  },
  tabContent: {
    padding: SPACING.m,
  },
  // Products Tab Styles
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productItem: {
    width: '48%',
    marginBottom: SPACING.m,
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
    fontSize: TYPOGRAPHY.size.m,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
    marginBottom: SPACING.xs,
    height: 36,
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
  // Reviews Tab Styles
  reviewsContainer: {
    paddingTop: SPACING.xs,
  },
  reviewStatsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.l,
    paddingBottom: SPACING.m,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  scoreContainer: {
    alignItems: 'center',
    marginRight: SPACING.l,
  },
  scoreText: {
    fontSize: TYPOGRAPHY.size.huge,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.text,
  },
  totalReviewsText: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
    marginTop: -SPACING.xs,
  },
  ratingBars: {
    flex: 1,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  barLabel: {
    fontSize: TYPOGRAPHY.size.s,
    width: 60,
    color: COLORS.textSecondary,
  },
  barBackground: {
    flex: 1,
    height: 6,
    backgroundColor: COLORS.card,
    borderRadius: 3,
    marginHorizontal: SPACING.s,
  },
  barFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  barCount: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
  },
  writeReviewButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.s,
    borderRadius: SPACING.s,
    alignItems: 'center',
    marginBottom: SPACING.l,
  },
  writeReviewButtonText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weight.bold,
    fontSize: TYPOGRAPHY.size.l,
  },
  reviewItem: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingVertical: SPACING.m,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  reviewerName: {
    fontSize: TYPOGRAPHY.size.m,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
  },
  reviewDate: {
    fontSize: TYPOGRAPHY.size.s,
    color: COLORS.textSecondary,
  },
  ratingRow: {
    flexDirection: 'row',
    marginBottom: SPACING.xs,
  },
  starIcon: {
    marginRight: 2,
  },
  reviewText: {
    fontSize: TYPOGRAPHY.size.m,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  // Location Tab Styles
  locationContainer: {
    alignItems: 'center',
  },
  locationBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary + '20', 
    borderRadius: SPACING.l,
    paddingVertical: SPACING.s,
    paddingHorizontal: SPACING.m,
    marginBottom: SPACING.l,
  },
  locationText: {
    fontSize: TYPOGRAPHY.size.m,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.primary,
    marginLeft: SPACING.s,
  },
  locationMapPlaceholder: {
    width: '100%',
    height: 250,
    backgroundColor: COLORS.card,
    borderRadius: SPACING.s,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    lineHeight: 250,
    fontSize: TYPOGRAPHY.size.l,
    color: COLORS.placeholder,
    overflow: 'hidden',
  },
  // Contact Tab Styles
  contactContainer: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  contactText: {
    fontSize: TYPOGRAPHY.size.l,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: 24,
  },
  contactButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.s,
    borderRadius: SPACING.s,
  },
  contactButtonText: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.weight.bold,
    fontSize: TYPOGRAPHY.size.l,
  },
});

export default VendorDetails;