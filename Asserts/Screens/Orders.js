// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   FlatList,
//   Image,
//   SafeAreaView,
//   ActivityIndicator,
//   Alert
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const MyOrdersScreen = ({ navigation }) => {
//   const [activeTab, setActiveTab] = useState('Processing');
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [showDetails, setShowDetails] = useState(false); // Move state inside item

//   const getOrders = async () => {
//     setLoading(true);
//     try {
//       const customerid = await AsyncStorage.getItem('id');
//       console.log("📦 Retrieved customerid from AsyncStorage:", customerid);

//       if (!customerid || customerid === 'null') {
//         console.warn('⚠️ Customer ID is missing or invalid');
//         setOrders([]);
//         return;
//       }

//       const response = await fetch('http://10.0.2.2:3001/App/orders/orders-data', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ customerid }),
//       });

//       if (!response.ok) {
//         const text = await response.text();
//         console.error('❌ Server responded with error:', response.status, text);
//         return;
//       }

//       const contentType = response.headers.get('content-type');

//       if (contentType?.includes('application/json')) {
//         const data = await response.json();
//         console.log('✅ API response:', data);

//         if (data.success && Array.isArray(data.response)) {
//           setOrders(data.response);
//         } else {
//           console.warn('⚠️ Unexpected API response structure', data);
//         }
//       } else {
//         const text = await response.text();
//         console.error('❌ Expected JSON but received plain text:', text);
//       }
//     } catch (error) {
//       console.error('❌ Error fetching orders:', error.message || error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getOrders();
//   }, []);

//   const renderTab = (label) => (
//     <TouchableOpacity
//       onPress={() => setActiveTab(label)}
//       style={[styles.tab, activeTab === label && styles.activeTab]}
//     >
//       {activeTab === label ? (
//         <LinearGradient colors={['#9b4fff', '#ff4fd8']} style={styles.gradientTab}>
//           <Text style={styles.activeTabText}>{label}</Text>
//         </LinearGradient>
//       ) : (
//         <Text style={styles.tabText}>{label}</Text>
//       )}
//     </TouchableOpacity>
//   );

//   const filteredOrders = orders.filter((item) => {
//     if (activeTab === 'Processing') return item.orderStatus === 'Processing';
//     if (activeTab === 'Canceled') return item.orderStatus === 'Canceled';
//     if (activeTab === 'Delivered') return item.orderStatus === 'Delivered';
//     return true;
//   });

//   const handleCancelOrder = () => {
//     Alert.alert(
//       'Cancel Order',
//       'Are you sure you want to cancel this order?',
//       [
//         { text: 'No', style: 'cancel' },
//         {
//           text: 'Yes',
//           onPress: () => {
//             // Call cancel API or navigate
//             console.log(`Canceling order: ${item.orderId}`);
//           },
//         },
//       ]
//     );
//   };

//   const renderItem = ({ item }) => {

//     const shouldShowDetails = activeTab === 'Processing'; // Only show for 'Processing'

//     return (
//       <View style={styles.card}>
//         <Text style={styles.orderId}>Order ID: {item.orderId}</Text>
//         <Text
//           style={[
//             styles.statusText,
//             item.orderStatus === 'Processing' && { color: 'orange' },
//             item.orderStatus === 'Canceled' && { color: 'red' },
//             item.orderStatus === 'Delivered' && { color: 'green' },
//           ]}
//         >
//           {item.orderStatus}
//         </Text>

//         {/* Product List */}
//         {item.products.map((product, index) => (
//           <View key={index} style={styles.row}>
//             <Image
//               source={{ uri: `http://10.0.2.2:3001/storage/productimages/${product.images}` }}
//               style={styles.productImage}
//             />
//             <View style={{ flex: 1 }}>
//               <Text style={styles.productTitle}>{product.name}</Text>
//               <Text style={styles.detailText}>
//                 <Text style={styles.label}>Size:</Text> {product.size || 'N/A'}
//               </Text>
//               <Text style={styles.detailText}>
//                 <Text style={styles.label}>Quantity:</Text> {product.quantity || 1}
//               </Text>
//               <Text style={[styles.detailText, styles.priceText]}>
//                 <Text style={styles.label}>Price:</Text> ₹{product.price || '0.00'}
//               </Text>
//             </View>
//           </View>
//         ))}

//         {/* Show/hide toggle and total */}
//         <View style={{ flexDirection: 'row', justifyContent: 'space-between', margin: 5 }}>
//           {shouldShowDetails && (
//             <TouchableOpacity onPress={() => setShowDetails(prev => !prev)}>
//               <Text style={styles.deliveryToggleText}>
//                 {showDetails ? 'Hide' : 'Show'} Delivery Details
//               </Text>
//             </TouchableOpacity>
//           )}
//           <Text style={styles.totalAmountText}>Total Amount: ₹{item.totalAmount}</Text>
//         </View>

//         {/* Delivery details - only for Processing tab and if toggled */}
//         {shouldShowDetails && showDetails && (
//           <View style={{ marginTop: 10 }}>
//             <Text style={styles.deliveryText}>
//               <Text style={styles.label}>Customer Name: </Text>{item.customerName}
//             </Text>
//             <View style={styles.addressRow}>
//               <Icon name="map-marker" size={16} color="#ff4fd8" />
//               <Text style={styles.addressText}>{item.address}</Text>
//             </View>
//             <View style={styles.rowBetween}>
//               <Text style={styles.boldText}>Delivery Method</Text>
//               <Text style={styles.boldText}>Cash on delivery</Text>
//             </View>
//             <LinearGradient colors={['#9b4fff', '#ff4fd8']} style={styles.cancelButton}>
//               <TouchableOpacity  onPress={handleCancelOrder}>
//                 <Text style={styles.cancelButtonText}>Cancel Order</Text>
//               </TouchableOpacity>
//             </LinearGradient>

//           </View> 
//         )}
//       </View>
//     );
//   };

//   return (
//     <LinearGradient colors={['#dff6fd', '#f8e3f9']} style={styles.container}>
//       <SafeAreaView style={{ flex: 1 }}>
//         <View style={styles.header}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Icon name="menu-left" size={35} />
//           </TouchableOpacity>
//           <Text style={styles.headerText}>My Order</Text>
//         </View>

//         <View style={styles.tabsContainer}>
//           {renderTab('Processing')}
//           {renderTab('Delivered')}
//           {renderTab('Canceled')}
//         </View>

//         {loading ? (
//           <ActivityIndicator size="large" color="#9b4fff" style={{ marginTop: 20 }} />
//         ) : filteredOrders.length === 0 ? (
//           <View style={styles.emptyContainer}>
//             <Image
//               source={require('../Images/noordershere.png')} // Replace with your image path
//               style={styles.emptyImage}
//               resizeMode="contain"
//             />
//             <Text style={styles.emptyText}>No orders in this status</Text>
//           </View>
//         ) : (
//           <FlatList
//             data={filteredOrders}
//             keyExtractor={(item) => item._id}
//             renderItem={renderItem}
//             contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
//           />
//         )}

//         {/* <LinearGradient colors={['#9b4fff', '#ff4fd8']} style={styles.trackButton}>
//           <TouchableOpacity>
//             <Text style={styles.trackButtonText}>Track Order</Text>
//           </TouchableOpacity>
//         </LinearGradient> */}
//       </SafeAreaView>
//     </LinearGradient>
//   );
// };
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  SafeAreaView,
  Alert
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const MyOrdersScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Processing');
  const [showDetails, setShowDetails] = useState(false);

  // ✅ Static orders
  const orders = [
    {
      _id: '1',
      orderId: 'ORD123456',
      orderStatus: 'Processing',
      customerName: 'Amit Verma',
      address: '123, Main Street, Mumbai, Maharashtra',
      totalAmount: 950,
      products: [
        {
          name: 'Basmati Rice',
          size: '5kg',
          quantity: 1,
          price: 450,
          images: require('../Images/BasmatiRice.png'),
        },
        {
          name: 'Organic Honey',
          size: '500ml',
          quantity: 1,
          price: 500,
          images: require('../Images/Honey.png'),
        }
      ],
    },
    {
      _id: '2',
      orderId: 'ORD654321',
      orderStatus: 'Delivered',
      customerName: 'Rohit Sharma',
      address: '456, Park Avenue, Delhi',
      totalAmount: 700,
      products: [
        {
          name: 'Bananas',
          size: '1 dozen',
          quantity: 2,
          price: 350,
          images: require('../Images/Banana.png'),
        },
      ],
    },
    {
      _id: '3',
      orderId: 'ORD987654',
      orderStatus: 'Canceled',
      customerName: 'Neha Kapoor',
      address: '78, Sector 12, Bangalore',
      totalAmount: 400,
      products: [
        {
          name: 'Almonds',
          size: '250g',
          quantity: 1,
          price: 400,
          images:require('../Images/almond.png'),
        },
      ],
    },
  ];

  const filteredOrders = orders.filter((item) => {
    if (activeTab === 'Processing') return item.orderStatus === 'Processing';
    if (activeTab === 'Canceled') return item.orderStatus === 'Canceled';
    if (activeTab === 'Delivered') return item.orderStatus === 'Delivered';
    return true;
  });

  const renderTab = (label) => (
    <TouchableOpacity
      onPress={() => setActiveTab(label)}
      style={[styles.tab, activeTab === label && styles.activeTab]}>
      {activeTab === label ? (
        <LinearGradient colors={['#9b4fff', '#ff4fd8']} style={styles.gradientTab}>
          <Text style={styles.activeTabText}>{label}</Text>
        </LinearGradient>
      ) : (
        <Text style={styles.tabText}>{label}</Text>
      )}
    </TouchableOpacity>
  );

  const handleCancelOrder = () => {
    Alert.alert(
      'Cancel Order',
      'Are you sure you want to cancel this order?',
      [
        { text: 'No', style: 'cancel' },
        { text: 'Yes', onPress: () => console.log('Order canceled') },
      ]
    );
  };

  const renderItem = ({ item }) => {
    const shouldShowDetails = activeTab === 'Processing';

    return (
      <View style={styles.card}>
        <Text style={styles.orderId}>Order ID: {item.orderId}</Text>
        <Text
          style={[
            styles.statusText,
            item.orderStatus === 'Processing' && { color: 'orange' },
            item.orderStatus === 'Canceled' && { color: 'red' },
            item.orderStatus === 'Delivered' && { color: 'green' },
          ]}>
          {item.orderStatus}
        </Text>

        {item.products.map((product, index) => (
          <View key={index} style={styles.row}>
            <Image
              source={product.images}
              style={styles.productImage}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.productTitle}>{product.name}</Text>
              <Text style={styles.detailText}>
                <Text style={styles.label}>Size:</Text> {product.size}
              </Text>
              <Text style={styles.detailText}>
                <Text style={styles.label}>Quantity:</Text> {product.quantity}
              </Text>
              <Text style={[styles.detailText, styles.priceText]}>
                <Text style={styles.label}>Price:</Text> ₹{product.price}
              </Text>
            </View>
          </View>
        ))}

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', margin: 5 }}>
          {shouldShowDetails && (
            <TouchableOpacity onPress={() => setShowDetails((prev) => !prev)}>
              <Text style={styles.deliveryToggleText}>
                {showDetails ? 'Hide' : 'Show'} Delivery Details
              </Text>
            </TouchableOpacity>
          )}
          <Text style={styles.totalAmountText}>Total Amount: ₹{item.totalAmount}</Text>
        </View>

        {shouldShowDetails && showDetails && (
          <View style={{ marginTop: 10 }}>
            <Text style={styles.deliveryText}>
              <Text style={styles.label}>Customer Name: </Text>
              {item.customerName}
            </Text>
            <View style={styles.addressRow}>
              <Icon name="map-marker" size={16} color="#ff4fd8" />
              <Text style={styles.addressText}>{item.address}</Text>
            </View>
            <View style={styles.rowBetween}>
              <Text style={styles.boldText}>Delivery Method</Text>
              <Text style={styles.boldText}>Cash on delivery</Text>
            </View>
            <LinearGradient colors={['#9b4fff', '#ff4fd8']} style={styles.cancelButton}>
              <TouchableOpacity onPress={handleCancelOrder}>
                <Text style={styles.cancelButtonText}>Cancel Order</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        )}
      </View>
    );
  };

  return (
    <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="menu-left" size={35} />
          </TouchableOpacity>
          <Text style={styles.headerText}>My Order</Text>
        </View>

        <View style={styles.tabsContainer}>
          {renderTab('Processing')}
          {renderTab('Delivered')}
          {renderTab('Canceled')}
        </View>

        {filteredOrders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Image
              source={require('../Images/noordershere.png')}
              style={styles.emptyImage}
              resizeMode="contain"
            />
            <Text style={styles.emptyText}>No orders in this status</Text>
          </View>
        ) : (
          <FlatList
            data={filteredOrders}
            keyExtractor={(item) => item._id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
          />
        )}
      </SafeAreaView>
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 15,
  },
  tab: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    // backgroundColor: '#dae5e6ff',
  },
  activeTab: {
    borderWidth: 0,
  },
  gradientTab: {
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  tabText: {
    fontSize: 14,
    fontWeight: 'bold', color: '#444',
    margin: 5
  },
  activeTabText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    elevation: 3,
  },
  orderId: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },
  row: {
    flexDirection: 'row',
    marginTop: 10,
  },
  productImage: {
    width: 70,
    height: 70,
    marginRight: 10,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  productTitle: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  detailText: {
    fontSize: 13,
    color: '#555',
  },
  label: {
    fontWeight: 'bold',
  },
  priceText: {
    color: '#9b4fff',
  },
  statusText: {
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'right',
  },
  totalAmountText: {
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'right',
    fontSize: 14,
  },
  trackButton: {
    position: 'absolute',
    bottom: 10,
    left: 20,
    right: 20,
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  trackButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyContainer: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyImage: {
    width: 180,
    height: 180,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#777',
    fontWeight: '600',
  },
  deliveryToggleText: {
    color: '#ff4fd8',
    textAlign: 'right',
    marginTop: 10,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  deliveryText: {
    fontSize: 13,
    marginVertical: 4,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 4,
  },
  addressText: {
    flex: 1,
    marginLeft: 6,
    fontSize: 13,
    color: '#555',
  },
  boldText: {
    fontWeight: '600',
    fontSize: 13,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  cancelButton: {
    backgroundColor: '#ff4fd8',
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },

});

export default MyOrdersScreen;
