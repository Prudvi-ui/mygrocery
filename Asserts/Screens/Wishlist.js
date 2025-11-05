// import React, { useState, useCallback } from 'react';
// import {
//     View,
//     Text,
//     StyleSheet,
//     FlatList,
//     Image,
//     Dimensions,
//     TouchableOpacity,
//     SafeAreaView,
//     StatusBar,
//     ActivityIndicator,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import LinearGradient from 'react-native-linear-gradient';
// import { useFocusEffect } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const { width } = Dimensions.get('window');
// const CARD_WIDTH = (width - 48) / 2;

// const WishlistScreen = ({ navigation }) => {
//     const [product, setProduct] = useState([]);
//     const [loading, setLoading] = useState(false);

//     const getWishlist = async () => {
//         setLoading(true);
//         try {
//             const customerid = await AsyncStorage.getItem('id');
//             console.log("📦 Retrieved customer ID:", customerid);

//             if (!customerid) {
//                 console.warn("⚠️ Customer ID is missing");
//                 return;
//             }

//             const response = await fetch('http://10.0.2.2:3001/App/wishlist/wishlist-data', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ customerid }),
//             });

//             const contentType = response.headers.get("content-type");

//             if (!response.ok) {
//                 const text = await response.text();
//                 console.error("❌ Server returned error:", response.status, text);
//                 return;
//             }

//             if (contentType && contentType.includes("application/json")) {
//                 const data = await response.json();
//                 console.log("✅ Received wishlist:", data);

//                 if (data.success && Array.isArray(data.response)) {
//                     setProduct(data.response);
//                 } else {
//                     console.warn("⚠️ Invalid response structure", data);
//                 }
//             } else {
//                 const text = await response.text();
//                 console.error("❌ Server did not return JSON:", text);
//             }
//         } catch (error) {
//             console.error("❌ Error fetching wishlist:", error.message || error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDelete = async (productName) => {
//         try {
//             const customerid = await AsyncStorage.getItem('id');

//             const response = await fetch('http://10.0.2.2:3001/App/wishlist/delete-wishlist', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ customerid, productName }),
//             });

//             const data = await response.json();
//             if (data.success) {
//                 console.log("🗑️ Deleted product from wishlist:", productName);
//                 setProduct(prev => prev.filter(item => item.productName !== productName));
//             } else {
//                 console.warn("❌ Failed to delete:", data.message || "Unknown error");
//             }
//         } catch (error) {
//             console.error("❌ Error deleting wishlist item:", error.message || error);
//         }
//     };


//     const renderItem = ({ item }) => (
//         <View style={styles.cardWrapper}>
//             <LinearGradient
//                 colors={['#d5f3ff', '#ffe9fd']}
//                 start={{ x: 0, y: 0 }}
//                 end={{ x: 1, y: 1 }}
//                 style={styles.card}
//             >
//                 <TouchableOpacity
//                     onPress={() => navigation.navigate("ProductDetailScreen", { product: item })}
//                     style={{ flex: 1 }}
//                 >
//                     <Image
//                         source={{ uri: `http://10.0.2.2:3001/storage/productimages/${item.images}` }}
//                         style={styles.image}
//                         resizeMode="contain"
//                     />
//                     <Text style={styles.title}>{item.productName}</Text>
//                     <View style={styles.cardFooter}>
//                         <Text style={styles.price}>₹ {item.price}</Text>
//                         <TouchableOpacity>
//                             <Icon name="heart" size={24} color="#f380e1" />
//                         </TouchableOpacity>
//                     </View>
//                 </TouchableOpacity>

//                 {/* 🗑️ Delete icon */}
//                 <TouchableOpacity
//                     onPress={() => handleDelete(item.productName)}
//                     style={styles.deleteIcon}
//                 >
//                     <Icon name="delete-empty" size={22} color="#ff3b3b" />
//                 </TouchableOpacity>F
//             </LinearGradient>
//         </View>
//     );

//     useFocusEffect(
//         useCallback(() => {
//             getWishlist();
//         }, [])
//     );

//     return (
//         <SafeAreaView style={styles.container}>
//             <StatusBar barStyle="dark-content" backgroundColor="#fdf7ff" />
//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => navigation.goBack()}>
//                     <Icon name="menu-left" size={34} />
//                 </TouchableOpacity>
//                 <Text style={styles.headerTitle}>Wishlist</Text>
//                 <Text style={styles.headerTitle}></Text>
//             </View>

//             {loading ? (
//                 <View style={styles.loadingContainer}>
//                     <ActivityIndicator size="large" color="#f380e1" />
//                 </View>
//             ) : product.length === 0 ? (
//                 <View style={styles.emptyContainer}>
//                     <Image
//                         source={require('../Images/wishlist.png')}
//                         style={styles.emptyImage}
//                         resizeMode="contain"
//                     />
//                     <Text style={styles.emptyText}>Your wishlist is empty</Text>
//                 </View>
//             ) : (
//                 <FlatList
//                     data={product}
//                     renderItem={renderItem}
//                     keyExtractor={(item, index) => item._id?.toString() || index.toString()}
//                     numColumns={2}
//                     contentContainerStyle={styles.list}
//                     showsVerticalScrollIndicator={false}
//                 />
//             )}
//         </SafeAreaView>
//     );
// };


import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    Dimensions,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

// 🧾 Static product data
const staticWishlist = [
    {
        _id: '1',
        productName: 'Basmati Rice',
        price: 120,
        images: require('../Images/BasmatiRice.png'), // Use local image
    },
    {
        _id: '2',
        productName: 'Honey Bottle',
        price: 250,
        images: require('../Images/Honey.png'),
    },
    {
        _id: '3',
        productName: 'Fresh Banana',
        price: 60,
        images: require('../Images/Banana.png'),
    },
];

const WishlistScreen = ({ navigation }) => {
    const [product, setProduct] = useState(staticWishlist);

    const handleDelete = (productName) => {
        const updatedList = product.filter(item => item.productName !== productName);
        setProduct(updatedList);
    };

    const renderItem = ({ item }) => (
        <View style={styles.cardWrapper}>
            <LinearGradient
                colors={['#d5f3ff', '#ffe9fd']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
            >
                <TouchableOpacity
                    onPress={() => navigation.navigate("ProductDetailScreen", { product: item })}
                    style={{ flex: 1 }}
                >
                    <Image
                        source={item.images}
                        style={styles.image}
                        resizeMode="contain"
                    />
                    <Text style={styles.title}>{item.productName}</Text>
                    <View style={styles.cardFooter}>
                        <Text style={styles.price}>₹ {item.price}</Text>
                        <TouchableOpacity>
                            <Icon name="heart" size={24} color="#f380e1" />
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => handleDelete(item.productName)}
                    style={styles.deleteIcon}
                >
                    <Icon name="delete-empty" size={22} color="#ff3b3b" />
                </TouchableOpacity>
            </LinearGradient>
        </View>
    );

    return (
        <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
            <SafeAreaView >
                <StatusBar barStyle="dark-content" backgroundColor="#fdf7ff" />
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Icon name="menu-left" size={34} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Wishlist</Text>
                    <Text style={styles.headerTitle}></Text>
                </View>

                {product.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Image
                            source={require('../Images/wishlist.png')}
                            style={styles.emptyImage}
                            resizeMode="contain"
                        />
                        <Text style={styles.emptyText}>Your wishlist is empty</Text>
                    </View>
                ) : (
                    <FlatList
                        data={product}
                        renderItem={renderItem}
                        keyExtractor={(item, index) => item._id?.toString() || index.toString()}
                        numColumns={2}
                        contentContainerStyle={styles.list}
                        showsVerticalScrollIndicator={false}
                    />
                )}
            </SafeAreaView>
            </LinearGradient>
            );
};
            const styles = StyleSheet.create({
                container: {
                flex: 1,
            backgroundColor: '#dbf1ff',
            paddingHorizontal: 16,
    },
            header: {
                flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 16,
            marginBottom: 12,
            marginTop: 30
    },
            headerTitle: {
                fontSize: 20,
            fontWeight: 'bold',
    },
            listContainer: {
                paddingBottom: 16,
    },
            card: {
                width: CARD_WIDTH,
            borderRadius: 16,
            padding: 12,
            margin: 5,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOpacity: 0.05,
            shadowOffset: {width: 0, height: 2 },
            shadowRadius: 6,
            elevation: 4,
    },
            image: {
                width: 130,
            height: 130,
            marginBottom: 12,
            alignItems: 'center',
            marginLeft: 10
    },
            title: {
                fontSize: 14,
            fontWeight: '500',
            color: '#333',
            marginBottom: 8,
    },
            price: {
                fontSize: 16,
            fontWeight: 'bold',
            color: '#000',
    },
            cardFooter: {
                flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
            alignItems: 'center',
    },
            emptyContainer: {
                flex: 1,
            justifyContent: 'center',
            alignItems: 'center',

    },
            emptyImage: {
                width: 200,
            height: 200,
            marginBottom: 16,
    },
            emptyText: {
                fontSize: 18,
            color: '#555',
            fontWeight: '600',
    },
            cardWrapper: {
                position: 'relative',
            width: CARD_WIDTH,
            margin: 5,
    },
            deleteIcon: {
                position: 'absolute',
            top: 6,
            right: 6,
            backgroundColor: '#fff',
            borderRadius: 20,
            padding: 2,
            zIndex: 1,
    },

});

            export default WishlistScreen;
