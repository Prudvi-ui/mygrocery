// import React, { useState, useEffect, useContext } from 'react';
// import {
//     View,
//     Text,
//     TextInput,
//     FlatList,
//     Image,
//     StyleSheet,
//     TouchableOpacity,
//     Alert,
//     StatusBar,
//     ActivityIndicator
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import LinearGradient from 'react-native-linear-gradient';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { CartContext } from '../context';
// import { useRoute } from '@react-navigation/native';

// const STORAGE_KEY = '@search_history';

// const SearchScreen = ({ navigation }) => {
//     const [searchText, setSearchText] = useState('');
//     const [searchHistory, setSearchHistory] = useState([]);
//     const [product, setProduct] = useState([]);
//     const [allProducts, setAllProducts] = useState([]);
//     const [loading, setLoading] = useState(false);

//     const { cartCount, setCartCount } = useContext(CartContext);
//     const route = useRoute();
//     const filters = route.params?.filters;
//     const selectedCategory = route.params?.selectedCategory;
//     const productId = route?.params?.productId ?? null; console.log("===>", filters)
//     console.log("selectedCategory===>", selectedCategory)

//     const [likedItems, setLikedItems] = useState({});
//     const toggleLike = (productId) => {
//         setLikedItems((prev) => ({
//             ...prev,
//             [productId]: !prev[productId],
//         }));
//     };


//     const getProduct = async () => {
//         setLoading(true);
//         try {
//             const response = await fetch('http://10.0.2.2:3001/App/products/all-products');
//             const data = await response.json();
//             // console.log('✅ Response Data:', data);

//             if (Array.isArray(data)) {
//                 setAllProducts(data);
//                 applyFilters(data);
//             } else {
//                 console.warn('❗ "products" is not an array:', data);
//             }
//         } catch (error) {
//             console.error('❌ Error fetching products:', error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const createwishlist = async (item) => {
//         try {
//             const userId = await AsyncStorage.getItem('id');
//             const username = await AsyncStorage.getItem('Name');

//             if (!userId || !username) {
//                 Alert.alert('Error', 'User not logged in.');
//                 return;
//             }

//             // 🛡️ Safe destructuring with defaults
//             const {
//                 _id = '',
//                 productName = '',
//                 description = '',
//                 price = 0,
//                 category = '',
//                 brand = '',
//                 unit = '',
//                 size = '',
//                 discount = 0,
//                 material = '',
//                 color = '',
//                 age = '',
//                 images = [],
//             } = item || {};

//             const wishlistData = {
//                 customerid: userId,
//                 customerName: username,
//                 productid: _id,
//                 productName,
//                 description,
//                 price,
//                 category,
//                 quantity: 1,
//                 brand,
//                 unit,
//                 size,
//                 discount,
//                 material,
//                 color,
//                 age,
//                 images: Array.isArray(images) ? images[0] : null,
//             };

//             console.log("🟢 Sending wishlistData =>", wishlistData);

//             const response = await fetch('http://10.0.2.2:3001/App/wishlist/create-wishlist', {
//                 method: 'POST',
//                 headers: {
//                     Accept: 'application/json',
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(wishlistData),
//             });

//             const contentType = response.headers.get('content-type');

//             if (contentType && contentType.includes('application/json')) {
//                 const data = await response.json();
//                 console.log('✅ Server response:', data);

//                 Alert.alert('Success', data.message || 'Product added to wishlist.');
//             } else {
//                 const errorText = await response.text();
//                 console.warn('❌ Server did not return JSON:', errorText);
//                 Alert.alert('Error', 'Invalid server response.');
//             }
//         } catch (error) {
//             console.error('❌ Exception adding to wishlist:', error);
//             Alert.alert('Error', 'Something went wrong. Please try again.');
//         }
//     };

//     const applyFilters = (data) => {
//         if (!Array.isArray(data)) {
//             console.warn("❗Product data is not an array");
//             return;
//         }

//         let filtered = data;

//         // 🔍 Filter by productId only if it's a non-empty string
//         if (typeof productId === 'string' && productId.trim() !== '') {
//             filtered = data.filter(item => item._id === productId);
//             setProduct(filtered);
//             return;
//         }

//         // 🏷️ Category-based filter
//         if (selectedCategory?.categoryName) {
//             filtered = filtered.filter(item =>
//                 item.category?.toLowerCase().trim() === selectedCategory.categoryName.toLowerCase().trim()
//             );
//         }

//         // 🧮 Filter by other options
//         if (filters?.category) {
//             filtered = filtered.filter(item =>
//                 item.category?.toLowerCase().trim() === filters.category.toLowerCase().trim()
//             );
//         }

//         if (filters?.ageGroup) {
//             const [minAge, maxAge] = filters.ageGroup
//                 .replace(/[^\d\-]/g, '')
//                 .split('-')
//                 .map(Number);

//             filtered = filtered.filter(item => {
//                 const itemAge = parseInt(item.age);
//                 return itemAge >= minAge && itemAge <= maxAge;
//             });
//         }

//         if (filters?.priceRange) {
//             if (filters.priceRange === '< ₹500') {
//                 filtered = filtered.filter(item => item.price < 500);
//             } else if (filters.priceRange === '₹500-₹1000') {
//                 filtered = filtered.filter(item => item.price >= 500 && item.price <= 1000);
//             } else if (filters.priceRange === '> ₹1000') {
//                 filtered = filtered.filter(item => item.price > 1000);
//             }
//         }

//         if (filters?.brand) {
//             filtered = filtered.filter(item =>
//                 item.brand?.toLowerCase().trim() === filters.brand.toLowerCase().trim()
//             );
//         }

//         if (filters?.size) {
//             filtered = filtered.filter(item =>
//                 item.size?.toLowerCase().trim() === filters.size.toLowerCase().trim()
//             );
//         }

//         console.log("✅ Final filtered products:", filtered.length);
//         setProduct(filtered);
//     };


//     useEffect(() => {
//         const loadHistory = async () => {
//             const history = await AsyncStorage.getItem(STORAGE_KEY);
//             if (history) setSearchHistory(JSON.parse(history));
//         };
//         loadHistory();
//         getProduct();
//     }, []);

//     useEffect(() => {
//         if (allProducts.length > 0) {
//             applyFilters(allProducts);
//         }
//     }, [filters, selectedCategory]);

//     const saveHistory = async (newHistory) => {
//         setSearchHistory(newHistory);
//         await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
//     };

//     const handleSearch = () => {
//         if (!searchText.trim()) return;
//         const newHistory = [searchText, ...searchHistory.filter(item => item !== searchText)];
//         saveHistory(newHistory);
//         Alert.alert('Searched for', searchText);
//         setSearchText('');
//     };

//     const handleHistoryPress = (item) => {
//         setSearchText(item);
//         Alert.alert('Selected', item);
//     };

//     const handleRemoveItem = async (item) => {
//         const filtered = searchHistory.filter(h => h !== item);
//         saveHistory(filtered);
//     };

//     const handleClearAll = async () => {
//         await AsyncStorage.removeItem(STORAGE_KEY);
//         setSearchHistory([]);
//     };

//     const filteredProducts = product.filter(product =>
//         product.productName.toLowerCase().includes(searchText.toLowerCase())
//     );

//     const addCart = async (item) => {
//         try {
//             const userId = await AsyncStorage.getItem('id');
//             const username = await AsyncStorage.getItem('Name');

//             if (!userId || !username) {
//                 Alert.alert('Error', 'User not logged in.');
//                 return;
//             }

//             setLoading(true);

//             const response = await fetch('http://10.0.2.2:3001/App/Cart/create-cart', {
//                 method: 'POST',
//                 headers: {
//                     Accept: 'application/json',
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     customerid: userId,
//                     customerName: username,
//                     productid: item._id,
//                     productName: item.productName,
//                     description: item.description,
//                     price: item.price,
//                     category: item.category,
//                     quantity: 1,
//                     brand: item.brand,
//                     unit: item.unit,
//                     size: item.size,
//                     discount: item.discount,
//                     material: item.material,
//                     color: item.color,
//                     age: item.age,
//                     images: item.images[0],
//                 }),
//             });

//             const contentType = response.headers.get('content-type');

//             if (contentType && contentType.includes('application/json')) {
//                 const data = await response.json();
//                 console.log('🚀 Server response:', data);

//                 const message = (data.message || '').toLowerCase();

//                 const isSuccess =
//                     message.includes('cart item created successfully') ||
//                     message.includes('cart item updated successfully') ||
//                     message.includes('added product successfully');

//                 if (isSuccess) {
//                     Alert.alert('Success', data.message || 'Product added/updated in cart!');
//                     const newCount = cartCount + 1;
//                     setCartCount(newCount);
//                     await AsyncStorage.setItem('Count', newCount.toString());
//                 } else {
//                     Alert.alert('Error', data.message || 'Failed to add to cart.');
//                 }
//             } else {
//                 const errorText = await response.text();
//                 console.error('❌ Unexpected response:', errorText);
//                 Alert.alert('Error', 'Unexpected server response.');
//             }
//         } catch (error) {
//             console.error('❌ Exception adding to cart:', error);
//             Alert.alert('Error', 'Something went wrong. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <LinearGradient colors={['#E8F6FF', '#F7E8FF']} style={styles.container}>
//             <StatusBar backgroundColor="#E8F6FF" barStyle="dark-content" />

//             <View style={styles.header}>
//                 <TouchableOpacity onPress={() => navigation.goBack()}>
//                     <Icon name="menu-left" size={30} color="#333" />
//                 </TouchableOpacity>
//                 <Text style={styles.title}>Products</Text>
//                 <TouchableOpacity onPress={() => navigation.navigate("CartScreen")}>
//                     <Icon name="cart-outline" size={30} color="#333" />
//                     {cartCount > 0 && (
//                         <View style={{
//                             position: 'absolute',
//                             top: -4,
//                             right: -6,
//                             backgroundColor: 'red',
//                             borderRadius: 10,
//                             minWidth: 18,
//                             paddingHorizontal: 4,
//                             paddingVertical: 1,
//                             justifyContent: 'center',
//                             alignItems: 'center',
//                         }}>
//                             <Text style={{ color: 'white', fontSize: 10 }}>{cartCount}</Text>
//                         </View>
//                     )}
//                 </TouchableOpacity>
//             </View>

//             <View style={styles.searchContainer}>
//                 <Icon name="magnify" size={22} color="#666" />
//                 <TextInput
//                     placeholder="Search"
//                     style={styles.searchInput}
//                     value={searchText}
//                     onChangeText={setSearchText}
//                     onSubmitEditing={handleSearch}
//                 />
//             </View>

//             {searchHistory.length > 0 && (
//                 <>
//                     <View style={styles.historyHeader}>
//                         <Text style={styles.historyTitle}>Search History</Text>
//                         <TouchableOpacity onPress={handleClearAll}>
//                             <Text style={styles.clearText}>Clear all</Text>
//                         </TouchableOpacity>
//                     </View>

//                     {searchHistory.map((item, index) => (
//                         <View key={index} style={styles.historyItem}>
//                             <Icon name="clock-time-four-outline" size={16} color="#555" />
//                             <TouchableOpacity style={{ flex: 1 }} onPress={() => handleHistoryPress(item)}>
//                                 <Text style={styles.historyText}>{item}</Text>
//                             </TouchableOpacity>
//                             <TouchableOpacity onPress={() => handleRemoveItem(item)}>
//                                 <Icon name="close" size={16} color="#555" />
//                             </TouchableOpacity>
//                         </View>
//                     ))}
//                 </>
//             )}

//             <FlatList
//                 data={filteredProducts}
//                 numColumns={2}
//                 keyExtractor={(item) => item._id.toString()}
//                 contentContainerStyle={[
//                     styles.productsContainer,
//                     {
//                         flexGrow: 1,
//                         justifyContent: filteredProducts.length === 0 ? 'center' : 'flex-start',
//                     },
//                 ]}
//                 renderItem={({ item }) => (
//                     <TouchableOpacity onPress={() => navigation.navigate("ProductDetailScreen", { product: item })}>
//                         <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.card}>

//                             {/* ❤️ Heart icon */}
//                             <TouchableOpacity
//                                 style={styles.favoriteIcon}
//                                 onPress={() => {
//                                     createwishlist(item); // Save to wishlist
//                                     toggleLike(item._id); // Toggle UI
//                                 }}
//                             >
//                                 <Icon
//                                     name={likedItems[item._id] ? 'heart' : 'heart-outline'}
//                                     size={20}
//                                     color={likedItems[item._id] ? '#e91e63' : '#e67aa1'}
//                                 />
//                             </TouchableOpacity>

//                             {/* 🖼️ Product Image */}
//                             <Image
//                                 source={{ uri: `http://10.0.2.2:3001/storage/productimages/${item.images}` }}
//                                 style={styles.cardImage}
//                             />

//                             {/* 📝 Product Info */}
//                             <Text style={styles.cardTitle}>{item.productName}</Text>
//                             <View style={styles.cardBottom}>
//                                 <Text style={styles.cardPrice}>₹ {item.price}</Text>
//                                 <LinearGradient colors={['#DB9FFF', '#FFA6A6']} style={styles.cartIcon}>
//                                     <TouchableOpacity onPress={() => addCart(item)}>
//                                         <Icon name="shopping-outline" size={18} color="#fff" />
//                                     </TouchableOpacity>
//                                 </LinearGradient>
//                             </View>
//                         </LinearGradient>
//                     </TouchableOpacity>
//                 )}
//                 ListEmptyComponent={
//                     <View style={styles.emptyContainer}>
//                         <Image
//                             source={require('../Images/noproductsav.png')}
//                             style={styles.emptyImage}
//                         />
//                     </View>
//                 }
//             />
//         </LinearGradient>
//     );
// };

import React, { useState, useEffect, useContext } from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    Image,
    StyleSheet,
    TouchableOpacity,
    Alert,
    StatusBar
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartContext } from '../context';
import { useRoute } from '@react-navigation/native';

const STORAGE_KEY = '@search_history';

const SearchScreen = ({ navigation }) => {
    const [searchText, setSearchText] = useState('');
    const [searchHistory, setSearchHistory] = useState([]);
    const [likedItems, setLikedItems] = useState({});
    const [product, setProduct] = useState([]);

    const { cartCount, setCartCount } = useContext(CartContext);
    const route = useRoute();
    const filters = route.params?.filters;
    const selectedCategory = route.params?.selectedCategory;

    const toggleLike = (productId) => {
        setLikedItems((prev) => ({
            ...prev,
            [productId]: !prev[productId],
        }));
    };

    const staticProducts = [
        {
            _id: '1',
            productName: 'Basmati Rice',
            description: 'Long grain aromatic rice',
            price: 899,
            category: 'Grocery',
            brand: 'India Gate',
            unit: 'kg',
            size: '5kg',
            discount: 5,
            images: require('../Images/BasmatiRice.png'),
        },
        {
            _id: '2',
            productName: 'Sunflower Oil',
            description: 'Refined sunflower oil',
            price: 199,
            category: 'Grocery',
            brand: 'Saffola',
            unit: 'litre',
            size: '1L',
            discount: 10,
            images: require('../Images/sunfloweroil.png'),
        },
        {
            _id: '3',
            productName: 'Honey',
            description: 'Pure natural honey',
            price: 275,
            category: 'Grocery',
            brand: 'Dabur',
            unit: 'gm',
            size: '500g',
            discount: 5,
            images: require('../Images/Honey.png'),
        },
        {
            _id: '4',
            productName: 'Ghee',
            description: 'Desi cow ghee',
            price: 499,
            category: 'Grocery',
            brand: 'Amul',
            unit: 'ml',
            size: '500ml',
            discount: 8,
            images: require('../Images/Ghee.png'),
        },
        {
            _id: '5',
            productName: 'Banana',
            description: 'Fresh ripe bananas',
            price: 60,
            category: 'Fruits',
            brand: 'Organic Farm',
            unit: 'dozen',
            size: '1 dozen',
            discount: 0,
            images: require('../Images/Banana.png'),
        },
        {
            _id: '6',
            productName: 'Tomato',
            description: 'Fresh tomatoes',
            price: 40,
            category: 'Vegetables',
            brand: 'Fresh Cart',
            unit: 'kg',
            size: '1kg',
            discount: 3,
            images: require('../Images/Tomato.png'),
        }
    ];

    useEffect(() => {
        setProduct(staticProducts);
        loadHistory();
    }, []);

    const loadHistory = async () => {
        const history = await AsyncStorage.getItem(STORAGE_KEY);
        if (history) {
            setSearchHistory(JSON.parse(history));
        }
    };

    const handleSearch = () => {
        if (!searchText.trim()) return;
        const newHistory = [searchText, ...searchHistory.filter(item => item !== searchText)];
        saveHistory(newHistory);
        Alert.alert('Searched for', searchText);
        setSearchText('');
    };

    const saveHistory = async (newHistory) => {
        setSearchHistory(newHistory);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
    };

    const handleHistoryPress = (item) => {
        setSearchText(item);
    };

    const handleRemoveItem = async (item) => {
        const filtered = searchHistory.filter(h => h !== item);
        saveHistory(filtered);
    };

    const handleClearAll = async () => {
        await AsyncStorage.removeItem(STORAGE_KEY);
        setSearchHistory([]);
    };

    const filteredProducts = product.filter(p =>
        p.productName.toLowerCase().includes(searchText.toLowerCase())

    );

    return (
        <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
            <StatusBar backgroundColor="#E8F6FF" barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Icon name="menu-left" size={30} color="#333" />
                </TouchableOpacity>
                <Text style={styles.title}>Products</Text>
                <TouchableOpacity onPress={() => navigation.navigate("CartScreen")}>
                    <Icon name="cart-outline" size={30} color="#333" />
                    {cartCount > 0 && (
                        <View style={styles.cartBadge}>
                            <Text style={styles.cartBadgeText}>{cartCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <Icon name="magnify" size={22} color="#666" />
                <TextInput
                    placeholder="Search"
                    style={styles.searchInput}
                    value={searchText}
                    onChangeText={setSearchText}
                    onSubmitEditing={handleSearch}
                />
            </View>

            {searchHistory.length > 0 && (
                <>
                    <View style={styles.historyHeader}>
                        <Text style={styles.historyTitle}>Search History</Text>
                        <TouchableOpacity onPress={handleClearAll}>
                            <Text style={styles.clearText}>Clear all</Text>
                        </TouchableOpacity>
                    </View>

                    {searchHistory.map((item, index) => (
                        <View key={index} style={styles.historyItem}>
                            <Icon name="clock-time-four-outline" size={16} color="#555" />
                            <TouchableOpacity style={{ flex: 1 }} onPress={() => handleHistoryPress(item)}>
                                <Text style={styles.historyText}>{item}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleRemoveItem(item)}>
                                <Icon name="close" size={16} color="#555" />
                            </TouchableOpacity>
                        </View>
                    ))}
                </>
            )}

            <FlatList
                data={filteredProducts}
                numColumns={2}
                keyExtractor={(item) => item._id.toString()}
                contentContainerStyle={styles.productsContainer}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={()=>navigation.navigate("ProductDetailScreen")}>
                        <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.card}>
                            <TouchableOpacity
                                style={styles.favoriteIcon}
                                onPress={() => toggleLike(item._id)}>
                                <Icon
                                    name={likedItems[item._id] ? 'heart' : 'heart-outline'}
                                    size={20}
                                    color={likedItems[item._id] ? '#e91e63' : '#e67aa1'}
                                />
                            </TouchableOpacity>

                            <Image source={item.images} style={styles.cardImage} />
                            <Text style={styles.cardTitle}>{item.productName}</Text>

                            <View style={styles.cardBottom}>
                                <Text style={styles.cardPrice}>₹ {item.price}</Text>
                                <LinearGradient colors={['#DB9FFF', '#FFA6A6']} style={styles.cartIcon}>
                                    <TouchableOpacity>
                                        <Icon name="shopping-outline" size={18} color="#fff" />
                                    </TouchableOpacity>
                                </LinearGradient>
                            </View>
                        </LinearGradient>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Image
                            source={require('../Images/noproductsav.png')}
                            style={styles.emptyImage}
                        />
                    </View>
                }
            />
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginTop: 20,
        justifyContent: 'space-between'
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        margin: 16,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: '#fff',
        elevation: 3,
    },
    searchInput: {
        marginLeft: 10,
        fontSize: 16,
        flex: 1,
    },
    historyHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginBottom: 10,
    },
    historyTitle: {
        fontWeight: 'bold',
        color: '#E379F0',
    },
    clearText: {
        color: '#B14CFC',
        fontSize: 13,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 16,
        marginBottom: 8,
        gap: 8,
    },
    historyText: {
        flex: 1,
        color: '#333',
    },
    productsContainer: {
        paddingHorizontal: 10,
        paddingBottom: 40,
    },
    card: {
        borderRadius: 18,
        flex: 1,
        margin: 8,
        padding: 12,
        alignItems: 'center',
    },
    favoriteIcon: {
        alignSelf: 'flex-start',
        backgroundColor: '#fff',
        padding: 6,
        borderRadius: 10,
        position: 'absolute',
        top: 16,
        left: 16,
        zIndex: 1,
    },
    cardImage: {
        width: 190,
        height: 190,
        resizeMode: 'contain',
        marginBottom: 10,
    },
    cardTitle: {
        fontWeight: '600',
        marginBottom: 6,
    },
    cardBottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },
    cardPrice: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    cartIcon: {
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        // marginTop: 20,
    },
    emptyImage: {
        width: 250,
        height: 250,
        resizeMode: 'contain',
        marginBottom: 90,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
    },
    logo: {
        width: 300,
        height: 300,
        borderRadius: 250,
    },
});

export default SearchScreen;
