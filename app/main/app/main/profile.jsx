import { StatusBar } from 'expo-status-bar';
import { Bell, ChevronRight, Edit3, Heart, HelpCircle, LogOut, Settings, ShoppingBag, Star } from 'lucide-react-native';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Profile() {
  const insets = useSafeAreaInsets();

  const userData = {
    name: 'John Smith',
    email: 'john.smith@email.com',
    avatar: 'https://picsum.photos/200/200?random=13',
    rating: 4.8,
    totalSales: 42,
    totalPurchases: 15,
  };

  const menuItems = [
    { 
      id: 'edit-profile', 
      title: 'Edit Profile', 
      icon: <Edit3 size={20} color="#374151" />,
      action: () => console.log('Edit Profile')
    },
    { 
      id: 'notifications', 
      title: 'Notifications', 
      icon: <Bell size={20} color="#374151" />,
      action: () => console.log('Notifications')
    },
    { 
      id: 'settings', 
      title: 'Settings', 
      icon: <Settings size={20} color="#374151" />,
      action: () => console.log('Settings')
    },
    { 
      id: 'help', 
      title: 'Help & Support', 
      icon: <HelpCircle size={20} color="#374151" />,
      action: () => console.log('Help')
    },
    { 
      id: 'logout', 
      title: 'Sign Out', 
      icon: <LogOut size={20} color="#ef4444" />,
      textColor: '#ef4444',
      action: () => console.log('Sign Out')
    },
  ];

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#f8fafc',
      paddingTop: insets.top,
    }}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={{
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
        paddingHorizontal: 20,
        paddingVertical: 16,
      }}>
        <Text style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: '#111827',
        }}>
          Profile
        </Text>
      </View>

      <ScrollView 
        style={{ flex: 1 }} 
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* User Info */}
        <View style={{
          backgroundColor: '#fff',
          marginHorizontal: 20,
          marginTop: 20,
          borderRadius: 16,
          padding: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
          }}>
            <Image
              source={{ uri: userData.avatar }}
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: '#f3f4f6',
              }}
            />
            
            <View style={{
              flex: 1,
              marginLeft: 16,
            }}>
              <Text style={{
                fontSize: 22,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 4,
              }}>
                {userData.name}
              </Text>
              
              <Text style={{
                fontSize: 16,
                color: '#6b7280',
                marginBottom: 8,
              }}>
                {userData.email}
              </Text>
              
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <Star size={16} color="#fbbf24" fill="#fbbf24" />
                <Text style={{
                  fontSize: 16,
                  fontWeight: '600',
                  color: '#111827',
                  marginLeft: 4,
                }}>
                  {userData.rating}
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: '#6b7280',
                  marginLeft: 8,
                }}>
                  Seller Rating
                </Text>
              </View>
            </View>
          </View>

          {/* Stats */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            paddingTop: 16,
            borderTopWidth: 1,
            borderTopColor: '#e5e7eb',
          }}>
            <View style={{ alignItems: 'center' }}>
              <View style={{
                backgroundColor: '#3b82f620',
                borderRadius: 12,
                padding: 12,
                marginBottom: 8,
              }}>
                <ShoppingBag size={24} color="#3b82f6" />
              </View>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 4,
              }}>
                {userData.totalSales}
              </Text>
              <Text style={{
                fontSize: 14,
                color: '#6b7280',
              }}>
                Items Sold
              </Text>
            </View>
            
            <View style={{ alignItems: 'center' }}>
              <View style={{
                backgroundColor: '#ec489920',
                borderRadius: 12,
                padding: 12,
                marginBottom: 8,
              }}>
                <Heart size={24} color="#ec4899" />
              </View>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: 4,
              }}>
                {userData.totalPurchases}
              </Text>
              <Text style={{
                fontSize: 14,
                color: '#6b7280',
              }}>
                Purchases
              </Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View style={{
          backgroundColor: '#fff',
          marginHorizontal: 20,
          marginTop: 20,
          borderRadius: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              onPress={item.action}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
                paddingVertical: 16,
                borderBottomWidth: index < menuItems.length - 1 ? 1 : 0,
                borderBottomColor: '#e5e7eb',
              }}
            >
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                {item.icon}
                <Text style={{
                  fontSize: 16,
                  fontWeight: '500',
                  color: item.textColor || '#111827',
                  marginLeft: 12,
                }}>
                  {item.title}
                </Text>
              </View>
              
              <ChevronRight size={20} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>

        {/* App Info */}
        <View style={{
          alignItems: 'center',
          marginTop: 32,
          paddingHorizontal: 20,
        }}>
          <Text style={{
            fontSize: 14,
            color: '#9ca3af',
            marginBottom: 4,
          }}>
            CBay Mobile App
          </Text>
          <Text style={{
            fontSize: 14,
            color: '#9ca3af',
          }}>
            Version 1.0.0
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}


