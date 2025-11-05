// import React, { useState, useEffect } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     TouchableOpacity,
//     SafeAreaView,
//     ScrollView,
//     Image,
//     Modal,
//     Alert
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { useRoute } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const PaymentScreen = ({ navigation }) => {
//     const [isModalVisible, setModalVisible] = useState(false);
//     const [selectedAddress, setSelectedAddress] = useState(null);
//     const [cartItems, setCartItems] = useState([]);
//     const [subtotal, setSubtotal] = useState(0);
//     const [discount, setDiscount] = useState(20);
//     const [deliveryCharge, setDeliveryCharge] = useState(60);
//     const [totalAmount, setTotalAmount] = useState(0);

//     const route = useRoute();

//     const paymentMethods = [
//         { id: 'cod', label: 'Cash on Delivery', icon: require('../Images/money.png') }
//     ];

//     useEffect(() => {
//         const loadAddress = async () => {
//             try {
//                 if (route.params?.selectedAddress) {
//                     setSelectedAddress(route.params.selectedAddress);
//                     await AsyncStorage.setItem('defaultAddress', JSON.stringify(route.params.selectedAddress));
//                 } else {
//                     const storedAddress = await AsyncStorage.getItem('defaultAddress');
//                     if (storedAddress) {
//                         setSelectedAddress(JSON.parse(storedAddress));
//                     }
//                 }
//             } catch (error) {
//                 console.log('❌ Error loading address:', error.message);
//             }
//         };

//         loadAddress();
//     }, [route.params]);

//     useEffect(() => {
//         const loadCartData = async () => {
//             try {
//                 const savedCart = await AsyncStorage.getItem('checkoutData');
//                 if (savedCart) {
//                     const parsed = JSON.parse(savedCart);

//                     if (Array.isArray(parsed.items)) {
//                         setCartItems(parsed.items);
//                         const sub = parsed.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//                         setSubtotal(sub);
//                         setDiscount(parseFloat(parsed.discount || 0));
//                         setDeliveryCharge(parseFloat(parsed.deliveryCharge || 0));
//                         setTotalAmount(parseFloat(parsed.totalPayment || 0));
//                     } else {
//                         console.warn("❌ checkoutData.items is not an array");
//                     }
//                 }
//             } catch (err) {
//                 console.log('❌ Error loading cart data:', err.message);
//             }
//         };

//         loadCartData();
//     }, []);

//     const generateOrderId = () => 'ORD' + Math.floor(Math.random() * 1000000000);

//     const handleOrder = async () => {
//         try {
//             if (!selectedAddress || !selectedAddress.address) {
//                 Alert.alert('⚠️ Address Missing', 'Please select a valid delivery address.');
//                 return;
//             }

//             if (!cartItems || cartItems.length === 0) {
//                 Alert.alert('⚠️ Cart is Empty', 'No items in cart to place order.');
//                 return;
//             }

//             const customerid = await AsyncStorage.getItem('id');
//             const customerName = await AsyncStorage.getItem('Name');

//             const orderPayload = {
//                 orderId: generateOrderId(),
//                 customerid,
//                 customerName,
//                 address: selectedAddress.address,
//                 products: cartItems.map(item => ({
//                     id: item._id,
//                     name: item.productName,
//                     quantity: item.quantity,
//                     price: item.price,
//                     customerid: item.customerid,
//                     customerName: item.customerName,
//                     productName: item.productName,
//                     description: item.description,
//                     margin: item.margin,
//                     category: item.category,
//                     brand: item.brand,
//                     unit: item.unit,
//                     size: item.size,
//                     material: item.material,
//                     color: item.color,
//                     age: item.age,
//                     images: item.images,
//                 })),
//                 subtotal,
//                 discount,
//                 deliveryCharge,
//                 totalAmount
//             };

//             const response = await fetch('http://10.0.2.2:3001/App/orders/create-order', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify(orderPayload)
//             });

//             const result = await response.json();

//             if (response.ok) {
//                 setModalVisible(true);
//                 await AsyncStorage.removeItem('checkoutData');

//                 // ✅ DELETE all cart items for this customer
//                 await fetch('http://10.0.2.2:3001/App/Cart/delete-allCart', {
//                     method: 'DELETE',
//                     headers: { 'Content-Type': 'application/json' },
//                     body: JSON.stringify({ customerid })
//                 });

//                 navigation.navigate("MyOrdersScreen");
//             } else {
//                 Alert.alert('❌ Failed', result.message || 'Something went wrong.');
//             }
//         } catch (error) {
//             Alert.alert('❌ Error', error.message);
//         }
//     };

//     return (
//         <LinearGradient colors={['#E8F6FF', '#F7E8FF']} style={styles.container}>
//             <SafeAreaView style={{ flex: 1 }}>
//                 <ScrollView contentContainerStyle={styles.scrollContent}>
//                     <View style={styles.header}>
//                         <TouchableOpacity onPress={() => navigation.goBack()}>
//                             <Icon name="menu-left" size={34} color="#000" />
//                         </TouchableOpacity>
//                         <Text style={styles.headerTitle}>Payment Method</Text>
//                         <Text style={styles.addCard}></Text>
//                     </View>

//                     {paymentMethods.map((method) => (
//                         <View key={method.id} style={styles.methodCard}>
//                             <View style={styles.methodLeft}>
//                                 <Image source={method.icon} style={styles.methodIcon} />
//                                 <Text style={styles.methodLabel}>{method.label}</Text>
//                             </View>
//                         </View>
//                     ))}

//                     {selectedAddress ? (
//                         <>
//                             <View style={styles.addressBox}>
//                                 <View style={styles.addressHeader}>
//                                     <Text style={styles.addressLabel}>Delivery Address</Text>
//                                     <Icon name="chevron-right" size={22} color="#000" />
//                                 </View>
//                                 <Text style={styles.addressLabel}>{selectedAddress.type}</Text>
//                                 <View style={styles.addressContent}>
//                                     <Icon name="map-marker-account" size={30} color="#e84393" />
//                                     <Text style={styles.addressText}>{selectedAddress.address}</Text>
//                                 </View>
//                             </View>
//                             <TouchableOpacity onPress={() => navigation.navigate("MyAddressScreen")}>
//                                 <Text style={styles.changeAddress}>Change Address</Text>
//                             </TouchableOpacity>
//                         </>
//                     ) : (
//                         <View style={styles.addressBox}>
//                             <Text style={styles.noAddressText}>No address found</Text>
//                             <TouchableOpacity
//                                 style={styles.addAddressButton}
//                                 onPress={() => navigation.navigate("MyAddressScreen")}
//                             >
//                                 <Text style={styles.addAddressText}>+ Add Address</Text>
//                             </TouchableOpacity>
//                         </View>
//                     )}
//                 </ScrollView>

//                 <TouchableOpacity style={styles.proceedButton} onPress={handleOrder}>
//                     <LinearGradient
//                         colors={['#9C6FE4', '#FF93D2', '#FFC173']}
//                         start={{ x: 0, y: 0 }}
//                         end={{ x: 1, y: 1 }}
//                         style={styles.gradientButton}
//                     >
//                         <Text style={styles.proceedText}>Proceed to Pay</Text>
//                     </LinearGradient>
//                 </TouchableOpacity>

//                 <Modal
//                     transparent
//                     visible={isModalVisible}
//                     animationType="fade"
//                     onRequestClose={() => setModalVisible(false)}
//                 >
//                     <View style={styles.modalOverlay}>
//                         <View style={styles.modalContent}>
//                             <TouchableOpacity
//                                 style={styles.closeButton}
//                                 onPress={() => {
//                                     setModalVisible(false);
//                                     navigation.navigate('MyOrdersScreen');
//                                 }}
//                             >
//                                 <Text style={styles.closeText}>✕</Text>
//                             </TouchableOpacity>
//                             <LinearGradient
//                                 colors={['#9C6FE4', '#FF93D2', '#FFC173']}
//                                 style={styles.circle}
//                                 start={{ x: 0, y: 0 }}
//                                 end={{ x: 1, y: 1 }}
//                             >
//                                 <Text style={styles.checkmark}>✓</Text>
//                             </LinearGradient>
//                             <Text style={styles.modalText}>Order placed Successfully!</Text>
//                             <Text style={styles.amount}>₹{totalAmount}</Text>
//                         </View>
//                     </View>
//                 </Modal>
//             </SafeAreaView>
//         </LinearGradient>
//     );
// };

// export default PaymentScreen;
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Modal,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const PaymentScreen = ({ navigation }) => {
  const [isModalVisible, setModalVisible] = useState(false);

  // ✅ Static Data
  const selectedAddress = {
    type: 'Home',
    address: '123 ABC Street, Mumbai, Maharashtra, 400001',
  };

  const cartItems = [
    {
      id: '1',
      productName: 'Basmati Rice',
      quantity: 2,
      price: 120,
    },
    {
      id: '2',
      productName: 'Honey Bottle',
      quantity: 1,
      price: 250,
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 20;
  const deliveryCharge = 60;
  const totalAmount = subtotal - discount + deliveryCharge;

  const paymentMethods = [
    { id: 'cod', label: 'Cash on Delivery', icon: require('../Images/money.png') },
  ];

  const handleOrder = async () => {
    if (!selectedAddress?.address) {
      Alert.alert('⚠️ Address Missing', 'Please select a valid delivery address.');
      return;
    }

    if (!cartItems || cartItems.length === 0) {
      Alert.alert('⚠️ Cart is Empty', 'No items in cart to place order.');
      return;
    }

    // Normally send data to backend, but skipping in static mode
    // const response = await fetch('...')
    // Just show success modal
    setModalVisible(true);
  };

  return (
    <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon name="menu-left" size={34} color="#000" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Payment Method</Text>
            <Text style={styles.addCard}></Text>
          </View>

          {paymentMethods.map((method) => (
            <View key={method.id} style={styles.methodCard}>
              <View style={styles.methodLeft}>
                <Image source={method.icon} style={styles.methodIcon} />
                <Text style={styles.methodLabel}>{method.label}</Text>
              </View>
            </View>
          ))}

          <View style={styles.addressBox}>
            <View style={styles.addressHeader}>
              <Text style={styles.addressLabel}>Delivery Address</Text>
              <Icon name="chevron-right" size={22} color="#000" />
            </View>
            <Text style={styles.addressLabel}>{selectedAddress.type}</Text>
            <View style={styles.addressContent}>
              <Icon name="map-marker-account" size={30} color="#e84393" />
              <Text style={styles.addressText}>{selectedAddress.address}</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate("MyAddressScreen")}>
              <Text style={styles.changeAddress}>Change Address</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <TouchableOpacity style={styles.proceedButton} onPress={handleOrder}>
          <LinearGradient
            colors={['#9C6FE4', '#FF93D2', '#FFC173']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientButton}
          >
            <Text style={styles.proceedText}>Proceed to Pay</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Modal transparent visible={isModalVisible} animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => {
                  setModalVisible(false);
                  navigation.navigate('MyOrdersScreen');
                }}
              >
                <Text style={styles.closeText}>✕</Text>
              </TouchableOpacity>
              <LinearGradient
                colors={['#9C6FE4', '#FF93D2', '#FFC173']}
                style={styles.circle}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.checkmark}>✓</Text>
              </LinearGradient>
              <Text style={styles.modalText}>Order placed Successfully!</Text>
              <Text style={styles.amount}>₹{totalAmount}</Text>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
};
export default PaymentScreen;
const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { padding: 16 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#000' },
    methodCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        backgroundColor: '#fff',
        marginBottom: 10,
    },
    methodLeft: { flexDirection: 'row', alignItems: 'center' },
    methodIcon: { width: 30, height: 30, marginRight: 10 },
    methodLabel: { fontSize: 16, color: '#000' },
    addressBox: {
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 12,
        marginVertical: 10,
    },
    addressHeader: { flexDirection: 'row', justifyContent: 'space-between' },
    addressLabel: { fontSize: 16, fontWeight: 'bold', color: '#000' },
    addressContent: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
    addressText: { marginLeft: 10, fontSize: 14, color: '#555' },
    changeAddress: { color: '#2980b9', marginTop: 10 },
    noAddressText: { color: '#888', fontSize: 16 },
    addAddressButton: { marginTop: 10, padding: 10, backgroundColor: '#eee', borderRadius: 10 },
    addAddressText: { textAlign: 'center', color: '#2980b9' },
    proceedButton: { padding: 16 },
    gradientButton: {
        paddingVertical: 12,
        borderRadius: 30,
        alignItems: 'center',
    },
    proceedText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        width: 300,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
    },
    closeButton: {
        position: 'absolute',
        right: 10,
        top: 10,
    },
    closeText: { fontSize: 18, color: '#000' },
    circle: {
        width: 70,
        height: 70,
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    checkmark: { fontSize: 30, color: '#fff' },
    modalText: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 },
    amount: { fontSize: 16, color: '#444' },
});
