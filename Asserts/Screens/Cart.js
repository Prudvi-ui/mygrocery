// import React, { useState, useEffect, useContext, useMemo, useCallback } from 'react';
// import {
//     View,
//     Text,
//     Image,
//     TouchableOpacity,
//     StyleSheet,
//     FlatList,
//     TextInput,
//     SafeAreaView,
//     Alert,
//     ActivityIndicator,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation, useFocusEffect } from '@react-navigation/native';
// import { CartContext } from '../context';

// const CartScreen = () => {
//     const navigation = useNavigation();
//     const { cartCount, setCartCount } = useContext(CartContext);
//     const [cartItems, setCartItems] = useState([]);
//     const [areaCode, setAreaCode] = useState('');
//     const [deliveryCharge, setDeliveryCharge] = useState(0);
//     const [isPincodeValid, setIsPincodeValid] = useState(true);
//     const [deliveryData, setDeliveryData] = useState([]);
//     const [loading, setLoading] = useState(true);

//     const getDeliveryCharges = async () => {
//         try {
//             const response = await fetch('http://10.0.2.2:3001/App/deliverypincode/all-delivery-pincodes');
//             const data = await response.json();
//             if (Array.isArray(data)) {
//                 setDeliveryData(data);
//             } else {
//                 console.warn('❗ "deliverycharges" is not an array:', data);
//             }
//         } catch (error) {
//             console.error('❌ Error fetching deliverycharges:', error);
//         }
//     };

//     const fetchAreaCode = async () => {
//         const storedCode = await AsyncStorage.getItem('postalcode');
//         if (storedCode) {
//             setAreaCode(storedCode);
//         }
//     };

//     const validateAreaCode = (code) => {
//         const found = deliveryData.find(item => item.pincode.toString() === code.toString());
//         console.log("Validating Area Code:", code, found);
//         if (found) {
//             setDeliveryCharge(parseInt(found.deliveryPrice, 10));
//             setIsPincodeValid(true);
//         } else {
//             setDeliveryCharge(0);
//             setIsPincodeValid(false);
//         }
//     };

//     const fetchCartItems = async () => {
//         const userId = await AsyncStorage.getItem('id');
//         try {
//             const response = await fetch('http://10.0.2.2:3001/App/Cart/Cart-data', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ customerid: userId }),
//             });

//             if (response.ok && response.headers.get('content-type')?.includes('application/json')) {
//                 const data = await response.json();
//                 const items = Array.isArray(data.response)
//                     ? data.response.map(item => ({
//                         ...item,
//                         quantity: Number(item.quantity),
//                         price: Number(item.price),
//                     }))
//                     : [];

//                 setCartItems(items);
//                 setCartCount(items.length);
//             } else {
//                 setCartItems([]);
//                 setCartCount(0);
//             }
//         } catch (error) {
//             console.error('❌ Error fetching cart items:', error);
//             setCartItems([]);
//             setCartCount(0);
//         }
//     };

//     useFocusEffect(
//         useCallback(() => {
//             let isActive = true;

//             const loadInitial = async () => {
//                 setLoading(true);
//                 await Promise.all([fetchAreaCode(), fetchCartItems(), getDeliveryCharges()]);
//                 if (isActive) setLoading(false);
//             };

//             loadInitial().catch(err => {
//                 console.error("❌ Error loading cart screen:", err);
//                 setLoading(false);
//             });

//             return () => { isActive = false };
//         }, [])
//     );

//     useEffect(() => {
//         if (areaCode && deliveryData.length > 0) {
//             validateAreaCode(areaCode);
//         }
//     }, [areaCode, deliveryData]);

//     const handleAreaCodeChange = async (code) => {
//         setAreaCode(code);
//         validateAreaCode(code);
//         try {
//             await AsyncStorage.setItem('postalcode', code);
//         } catch (e) {
//             console.error('❌ Failed to save pincode:', e);
//         }
//     };

//     const handleRemove = async (cartId) => {
//         const customerId = await AsyncStorage.getItem('id');
//         try {
//             const response = await fetch('http://10.0.2.2:3001/App/Cart/delete-Cart', {
//                 method: 'DELETE',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ _id: cartId, customerid: customerId }),
//             });

//             if (response.ok) {
//                 setCartItems(prev => prev.filter(item => item._id !== cartId));
//                 setCartCount(prev => Math.max(prev - 1, 0));
//             } else {
//                 const result = await response.json();
//                 console.warn('⚠️ Failed to remove item:', result.error || 'Unknown error');
//             }
//         } catch (error) {
//             console.error('❌ Error removing item:', error.message || error);
//         }
//     };

//     const handleIncrement = (id) => {
//         setCartItems(prevItems =>
//             prevItems.map(item =>
//                 item._id === id ? { ...item, quantity: item.quantity + 1 } : item
//             )
//         );
//     };

//     const handleDecrement = (id) => {
//         setCartItems(prevItems =>
//             prevItems.map(item =>
//                 item._id === id && item.quantity > 1
//                     ? { ...item, quantity: item.quantity - 1 }
//                     : item
//             )
//         );
//     };

//     const subtotal = useMemo(() => {
//         return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
//     }, [cartItems]);

//     const discount = useMemo(() => (cartItems.length > 0 ? 10.1 : 0), [cartItems]);

//     const effectiveDeliveryCharge = useMemo(() => {
//         return subtotal >= 3000 ? 0 : deliveryCharge;
//     }, [subtotal, deliveryCharge]);

//     const total = useMemo(() => {
//         return subtotal - discount + effectiveDeliveryCharge;
//     }, [subtotal, discount, effectiveDeliveryCharge]);

//     const handleCheckout = async () => {
//         if (cartItems.length === 0) {
//             Alert.alert("Cart is empty. Cannot proceed to checkout.");
//             return;
//         }

//         if (!isPincodeValid) {
//             Alert.alert("Invalid Pincode", "We do not deliver to this pincode area.");
//             return;
//         }

//         const checkoutData = {
//             items: cartItems,
//             subtotal: subtotal.toFixed(2),
//             discount: discount.toFixed(2),
//             deliveryCharge: deliveryCharge,
//             totalPayment: total.toFixed(2),
//         };

//         try {
//             await AsyncStorage.setItem('checkoutData', JSON.stringify(checkoutData));
//             navigation.navigate('PaymentScreen');
//         } catch (error) {
//             console.error('❌ Error saving checkout data:', error);
//         }
//     };

//     const SummaryRow = ({ label, value, bold }) => (
//         <View style={styles.summaryRow}>
//             <Text style={[styles.summaryLabel, bold && { fontWeight: 'bold' }]}>{label}</Text>
//             <Text style={[styles.summaryValue, bold && { fontWeight: 'bold' }]}>{value}</Text>
//         </View>
//     );

//     if (loading) {
//         return (
//             <SafeAreaView style={styles.container}>
//                 <ActivityIndicator size="large" color="#888" style={{ marginTop: 40 }} />
//                 <Text style={{ textAlign: 'center', marginTop: 10 }}>Loading cart...</Text>
//             </SafeAreaView>
//         );
//     }

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => navigation.goBack()}>
//                     <Icon name="menu-left" size={34} color="#333" />
//                 </TouchableOpacity>
//                 <Text style={styles.title}>Cart</Text>
//             </View>

//             {cartItems.length === 0 ? (
//                 <View style={styles.emptyCartContainer}>
//                     <Image
//                         source={require('../Images/cartempty.png')}
//                         style={styles.emptyCartImage}
//                         resizeMode="contain"
//                     />
//                     <Text style={styles.emptyCartText}>Your cart is empty!</Text>
//                     <TouchableOpacity onPress={() => navigation.navigate("Products")}>
//                         <LinearGradient colors={['#fcb0f7', '#a18cd1']} style={styles.checkoutButton}>
//                             <Text style={styles.checkoutText}>Add now</Text>
//                         </LinearGradient>
//                     </TouchableOpacity>
//                 </View>
//             ) : (
//                 <FlatList
//                     data={cartItems}
//                     keyExtractor={(item) => item._id.toString()}
//                     keyboardShouldPersistTaps="handled"
//                     renderItem={({ item }) => (
//                         <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.cartItem}>
//                             <Image source={{ uri: `http://10.0.2.2:3001/storage/productimages/${item.images}` }} resizeMode="contain" style={styles.cartImage} />
//                             <View style={styles.cartInfo}>
//                                 <View style={styles.cartHeader}>
//                                     <Text style={styles.cartTitle}>{item.productName}</Text>
//                                     <TouchableOpacity onPress={() => handleRemove(item._id)}>
//                                         <Icon name="close" size={30} color="#444" />
//                                     </TouchableOpacity>
//                                 </View>
//                                 <Text style={styles.cartSize}>Size: {item.size}</Text>
//                                 <View style={styles.cartBottom}>
//                                     <View style={styles.quantityContainer}>
//                                         <TouchableOpacity onPress={() => handleDecrement(item._id)}>
//                                             <Icon name="minus-circle-outline" size={30} />
//                                         </TouchableOpacity>
//                                         <Text style={styles.quantityText}>{item.quantity}</Text>
//                                         <TouchableOpacity onPress={() => handleIncrement(item._id)}>
//                                             <Icon name="plus-circle-outline" size={30} />
//                                         </TouchableOpacity>
//                                     </View>
//                                     <Text style={styles.cartPrice}>₹{(item.price * item.quantity).toFixed(2)}</Text>
//                                 </View>
//                             </View>
//                         </LinearGradient>
//                     )}
//                     ListFooterComponent={
//                         <>
//                             <View style={styles.voucherInputContainer}>
//                                 <Icon name="ticket-percent-outline" size={20} color="#ccc" />
//                                 <TextInput placeholder="Add Voucher" style={styles.voucherInput} />
//                             </View>

//                             <Text style={{ fontSize: 15, fontWeight: 'bold', color: '#444', marginBottom: 10 }}>
//                                 Add your Pincode
//                             </Text>

//                             <View style={styles.voucherInputContainer}>
//                                 <Icon name="map-marker-radius-outline" size={20} color="#ccc" />
//                                 <TextInput
//                                     placeholder="Enter Area Code"
//                                     value={areaCode}
//                                     onChangeText={handleAreaCodeChange}
//                                     style={styles.voucherInput}
//                                     keyboardType="numeric"
//                                 />
//                             </View>


//                             {!isPincodeValid && areaCode.length > 0 && (
//                                 <Text style={styles.errorText}>
//                                     We do not deliver to this pincode area
//                                 </Text>
//                             )}

//                             <View style={styles.summary}>
//                                 <SummaryRow label="Items" value={`${cartItems.length}`} />
//                                 <SummaryRow label="Subtotal" value={`₹ ${subtotal.toFixed(2)}`} />
//                                 <SummaryRow label="Discount" value={`-₹ ${discount.toFixed(2)}`} />
//                                 <SummaryRow label="Delivery Charge" value={`₹ ${deliveryCharge}`} />
//                                 <SummaryRow label="Total Payment" value={`₹ ${total.toFixed(2)}`} bold />
//                             </View>

//                             <TouchableOpacity onPress={handleCheckout}>
//                                 <LinearGradient colors={['#fcb0f7', '#a18cd1']} style={styles.checkoutButton}>
//                                     <Text style={styles.checkoutText}>Checkout</Text>
//                                 </LinearGradient>
//                             </TouchableOpacity>
//                         </>
//                     }
//                 />
//             )}
//         </SafeAreaView>
//     );
// };

import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    FlatList,
    TextInput,
    SafeAreaView,
    Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const StaticCartScreen = () => {
    const navigation = useNavigation();
    const [areaCode, setAreaCode] = useState('560001');
    const [isPincodeValid, setIsPincodeValid] = useState(true);

    const [cartItems, setCartItems] = useState([
        {
            _id: '1',
            productName: 'Basmati Rice',
            size: '1kg',
            price: 120,
            quantity: 2,
            images: require('../Images/BasmatiRice.png'),
        },
        {
            _id: '2',
            productName: 'Honey Jar',
            size: '500ml',
            price: 90,
            quantity: 1,
            images: require('../Images/Honey.png'),
        },
    ]);

    const handleRemove = (cartId) => {
        setCartItems((prev) => prev.filter((item) => item._id !== cartId));
    };

    const handleIncrement = (id) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item._id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const handleDecrement = (id) => {
        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item._id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    const subtotal = useMemo(() => {
        return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }, [cartItems]);

    const discount = 10.1;
    const deliveryCharge = 50;
    const effectiveDeliveryCharge = subtotal >= 3000 ? 0 : deliveryCharge;
    const total = subtotal - discount + effectiveDeliveryCharge;

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            Alert.alert('Cart is empty. Cannot proceed to checkout.');
            return;
        }
        if (!isPincodeValid) {
            Alert.alert('Invalid Pincode', 'We do not deliver to this pincode area.');
            return;
        }

        navigation.navigate('PaymentScreen');
    };

    const SummaryRow = ({ label, value, bold }) => (
        <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, bold && { fontWeight: 'bold' }]}>{label}</Text>
            <Text style={[styles.summaryValue, bold && { fontWeight: 'bold' }]}>{value}</Text>
        </View>
    );

    return (
        <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
            <SafeAreaView >
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Icon name="menu-left" size={34} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Cart</Text>
                </View>

                {cartItems.length === 0 ? (
                    <View style={styles.emptyCartContainer}>
                        <Text style={styles.emptyCartText}>Your cart is empty!</Text>
                    </View>
                ) : (
                    <FlatList
                        data={cartItems}
                        keyExtractor={(item) => item._id}
                        renderItem={({ item }) => (
                            <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.cartItem}>
                                <Image source={item.images} style={styles.cartImage} />
                                <View style={styles.cartInfo}>
                                    <View style={styles.cartHeader}>
                                        <Text style={styles.cartTitle}>{item.productName}</Text>
                                        <TouchableOpacity onPress={() => handleRemove(item._id)}>
                                            <Icon name="close" size={30} color="#444" />
                                        </TouchableOpacity>
                                    </View>
                                    <Text style={styles.cartSize}>Weight: {item.size}</Text>
                                    <View style={styles.cartBottom}>
                                        <View style={styles.quantityContainer}>
                                            <TouchableOpacity onPress={() => handleDecrement(item._id)}>
                                                <Icon name="minus-circle-outline" size={30} />
                                            </TouchableOpacity>
                                            <Text style={styles.quantityText}>{item.quantity}</Text>
                                            <TouchableOpacity onPress={() => handleIncrement(item._id)}>
                                                <Icon name="plus-circle-outline" size={30} />
                                            </TouchableOpacity>
                                        </View>
                                        <Text style={styles.cartPrice}>₹{(item.price * item.quantity).toFixed(2)}</Text>
                                    </View>
                                </View>
                            </LinearGradient>
                        )}
                        ListFooterComponent={
                            <>
                                <Text style={{color:'black',bottom:5}}>Add your Pincode</Text>
                                <View style={styles.voucherInputContainer}>
                                    <Icon name="map-marker-radius-outline" size={20} color="#ccc" />
                                    <TextInput
                                        value={areaCode}
                                        onChangeText={setAreaCode}
                                        style={styles.voucherInput}
                                        keyboardType="numeric"
                                    />
                                </View>

                                <View style={styles.summary}>
                                    <SummaryRow label="Items" value={`${cartItems.length}`} />
                                    <SummaryRow label="Subtotal" value={`₹ ${subtotal.toFixed(2)}`} />
                                    <SummaryRow label="Discount" value={`-₹ ${discount.toFixed(2)}`} />
                                    <SummaryRow label="Delivery Charge" value={`₹ ${deliveryCharge}`} />
                                    <SummaryRow label="Total Payment" value={`₹ ${total.toFixed(2)}`} bold />
                                </View>

                                <TouchableOpacity onPress={handleCheckout}>
                                    <LinearGradient colors={['#fcb0f7', '#a18cd1']} style={styles.checkoutButton}>
                                        <Text style={styles.checkoutText}>Checkout</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </>
                        }
                    />
                )}
            </SafeAreaView>
        </LinearGradient>
    );
};


export default StaticCartScreen;

// export default CartScreen;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eaf4ff',
        padding: 16,
    },
    heading: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 12,
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        alignItems: 'center',
    },
    cartImage: {
        width: 80,
        height: 80,
        borderRadius: 30,
    },
    cartInfo: {
        flex: 1,
        marginLeft: 12,
    },
    cartHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cartTitle: {
        fontWeight: 'bold',
        fontSize: 20,
    },
    cartSize: {
        color: '#555',
        fontSize: 16,
        marginTop: 4,
    },
    cartBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    quantityText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    cartPrice: {
        color: '#d35bbf',
        fontWeight: 'bold',
        fontSize: 18,
    },
    voucherInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 10,
        marginBottom: 12,
    },
    voucherInput: {
        marginLeft: 10,
        flex: 1,
    },
    summary: {
        backgroundColor: '#fff',
        borderRadius: 14,
        padding: 14,
        marginBottom: 12,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    summaryLabel: {
        fontSize: 14,
        color: '#444',
    },
    summaryValue: {
        fontSize: 14,
        fontWeight: '600',
    },
    checkoutButton: {
        padding: 14,
        borderRadius: 30,
        alignItems: 'center',
        marginBottom: 100,
    },
    checkoutText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        height: 60,
        backgroundColor: '#fdf0fb',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    cartBadge: {
        backgroundColor: '#f77dd2',
        padding: 10,
        borderRadius: 30,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginTop: 20,
    },
    title: {
        alignItems: 'center',
        fontSize: 18,
        fontWeight: 'bold',
    },
    errorText: {
        color: 'red',
        fontSize: 14,
        marginBottom: 8,
        marginLeft: 12,
    },
    emptyCartContainer: {
        alignItems: 'center',
        marginTop: 200,
        marginBottom: 20,
        justifyContent: 'center'
    },
    emptyCartImage: {
        width: 200,
        height: 200,
        marginBottom: 20,
    },
    emptyCartText: {
        fontSize: 18,
        fontWeight: '600',
        color: 'orange',
        bottom: 30
    },
});
