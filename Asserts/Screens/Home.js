// import React, { useCallback, useEffect, useState, useContext } from 'react';
// import {
//     View,
//     Text,
//     Image,
//     FlatList,
//     TouchableOpacity,
//     TextInput,
//     StyleSheet,
//     Dimensions,
//     ScrollView,
//     BackHandler,
//     Alert,
//     ActivityIndicator,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Swiper from 'react-native-swiper';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { useFocusEffect } from '@react-navigation/native';
// import { CartContext } from '../context';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// const bannerImages = [
//     require('../Images/banners.png'),
//     require('../Images/banners1.png'),
//     require('../Images/banners2.png'),
// ];

// const screenWidth = Dimensions.get('window').width;

// const featuresItems = [
//     { id: '1', title: 'Birds Toy', price: '15.25', image: require('../Images/parrot.png') },
//     { id: '2', title: 'Superhero', price: '105.55', image: require('../Images/still.png') },
// ];

// const popularItems = [
//     { id: '3', title: 'Teddy Bear', price: '40.35', image: require('../Images/teddy.png') },
//     { id: '4', title: 'Hulk', price: '40.35', image: require('../Images/hulk.png') },
//     { id: '5', title: 'Ironman', price: '40.35', image: require('../Images/still.png') },
// ];

// const App = ({ navigation }) => {
//     const [loading, setLoading] = useState("")
//     const [banner, setBanner] = useState("")
//     const [product, setProduct] = useState([]);
//     const [Comingsoon, setComingsoon] = useState([]);
//     const { cartCount, setCartCount } = useContext(CartContext);


//     useFocusEffect(
//         useCallback(() => {
//             const onBackPress = () => {
//                 // Alert.alert('Exit App', 'Are you sure you want to exit?', [
//                 //     { text: 'Cancel', style: 'cancel' },
//                 //     { text: 'Yes', onPress: () => BackHandler.exitApp() },
//                 // ]);
//                 BackHandler.exitApp()
//                 return true;
//             };

//             const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);
//             return () => backHandler.remove();
//         }, [])
//     );

//     console.log('➡️ Fetching banners...');

//     const getbanners = async () => {
//         setLoading(true);
//         try {
//             const response = await fetch('http://10.0.2.2:3001/App/banners/banners', {
//                 method: 'GET',
//                 headers: {
//                     Accept: 'application/json',
//                     'Content-Type': 'application/json',
//                 },
//             });

//             const responseText = await response.text();
//             console.log('Response Text:', responseText);

//             if (!response.ok) {
//                 throw new Error(`HTTP error! Status: ${response.status}`);
//             }

//             const data = JSON.parse(responseText);
//             console.log('Parsed Response Data:', data);

//             if (Array.isArray(data)) {
//                 setBanner(data);
//                 console.log('✅ Direct array received');
//             } else if (Array.isArray(data.banners)) {
//                 setBanner(data.banners);
//                 console.log('✅ Banners fetched from data.banners');
//             } else {
//                 console.warn('❗ Response does not contain an array:', data);
//             }

//         } catch (error) {
//             console.error('❌ Error fetching banners:', error.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const getproducts = async () => {
//         setLoading(true);
//         try {
//             const response = await fetch('http://10.0.2.2:3001/App/products/all-products');
//             const data = await response.json();
//             console.log('✅ Response Data:', data);

//             if (Array.isArray(data)) {
//                 // Shuffle array
//                 const shuffled = data.sort(() => 0.5 - Math.random());

//                 // Pick first 8 random products (change the number as needed)
//                 const randomProducts = shuffled.slice(5, 10);

//                 setProduct(randomProducts);
//             } else {
//                 console.warn('❗ "data" is not an array:', data);
//             }
//         } catch (error) {
//             console.error('❌ Error fetching products:', error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const getComingsoon = async () => {
//         setLoading(true);
//         try {
//             const response = await fetch('http://10.0.2.2:3001/App/products/all-products');
//             const data = await response.json();
//             console.log('✅ Response Data:', data);

//             if (Array.isArray(data)) {
//                 // Shuffle array
//                 // const shuffled = data.sort(() => 0.5 - Math.random());

//                 // // Pick first 8 random products (change the number as needed)
//                 // const randomProducts = shuffled.slice(5, 10);

//                 setComingsoon(data);
//             } else {
//                 console.warn('❗ "data" is not an array:', data);
//             }
//         } catch (error) {
//             console.error('❌ Error fetching products:', error);
//         } finally {
//             setLoading(false);
//         }
//     };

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

//     const loadData = async () => {
//         setLoading(true);
//         setTimeout(() => {
//             setLoading(false);
//         }, 4000);
//     };

//     useEffect(() => {
//         loadData();
//         getbanners();
//         getproducts()
//         getComingsoon()
//     }, []);

//     if (loading) {
//         return (
//             <LinearGradient colors={['#f9f6ff', '#d6e8ff']} style={styles.loadingContainer} >
//                 <Image
//                     source={require('../Images/Android.png')}
//                     style={styles.logo}
//                 />
//                 <View style={{ transform: [{ scale: 2 }] }}>
//                     <ActivityIndicator size="large" color={['#f9f6ff', '#d6e8ff']} />
//                 </View>
//                 <Text style={styles.loadingText}>Loading...</Text>
//             </LinearGradient>
//         );
//     }



//     return (
//         <LinearGradient colors={['#f9f6ff', '#d6e8ff']} style={styles.container}>
//             <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}>
//                 {/* Header */}
//                 <View style={styles.header}>
//                     <TouchableOpacity onPress={() => navigation.navigate("Notifications")}>
//                         <Icon name="bell-circle" size={34} />
//                     </TouchableOpacity>
//                     <Text style={styles.sectionTitle}></Text>
//                     <TouchableOpacity onPress={() => navigation.navigate("CategoryScreen")}>
//                         <Icon name="apps" size={34} />
//                     </TouchableOpacity>
//                 </View>

//                 {/* Banner */}
//                 <View style={styles.bannerWrapper}>
//                     <Swiper
//                         autoplay
//                         autoplayTimeout={3}
//                         showsPagination={true}
//                         dotColor="#ccc"
//                         activeDotColor="#f08de0"
//                         height={160}
//                     >
//                         {Array.isArray(banner) && banner.length > 0 ? (
//                             banner.map((img, index) => (
//                                 <View style={styles.slide} key={index}>
//                                     <Image
//                                         source={{
//                                             uri: img.bannerImage
//                                                 ? `http://10.0.2.2:3001/storage/bannerimages/${img.bannerImage}`
//                                                 : "https://via.placeholder.com/45",
//                                         }}
//                                         style={styles.bannerImage}
//                                         resizeMode="cover"
//                                     />
//                                     {/* 👇 Button to navigate */}
//                                     <LinearGradient colors={['#fcb0f7', '#a18cd1']} style={styles.bannerButton}>
//                                         <TouchableOpacity
//                                             onPress={() => navigation.navigate("Products", { productId: img.productId },
//                                                 console.log('📦 Navigating with banner sotoed Productis :', img.productId)
//                                             )}
//                                         >
//                                             <Text style={styles.bannerButtonText}>𝖌𝖊𝖙 𝖙𝖍𝖊 𝖔𝖋𝖋𝖊𝖗</Text>
//                                         </TouchableOpacity>
//                                     </LinearGradient>
//                                 </View>
//                             ))
//                         ) : (
//                             <Text style={{ marginTop: 80, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
//                                 No banners found
//                             </Text>
//                         )}
//                     </Swiper>
//                 </View>


//                 {/* Features Section */}
//                 <View style={styles.sectionHeader}>
//                     <Text style={styles.sectionTitle}>Coming soon</Text>
//                     <TouchableOpacity onPress={() => navigation.navigate('Products')}>
//                         <Text style={styles.viewAll}>View all</Text>
//                     </TouchableOpacity>
//                 </View>

//                 <FlatList
//                     horizontal
//                     showsHorizontalScrollIndicator={false}
//                     data={Comingsoon}
//                     keyExtractor={item => item._id}
//                     contentContainerStyle={{ paddingHorizontal: 16 }}
//                     renderItem={({ item }) => (
//                         <TouchableOpacity activeOpacity={0.5}>
//                             {/* onPress={() => navigation.navigate("ProductDetailScreen", { product: item })} */}
//                             <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.card}>
//                                 <Image
//                                     source={{ uri: `http://10.0.2.2:3001/storage/productimages/${item.images}` }}
//                                     style={styles.itemImage}
//                                 />
//                                 <Text style={styles.itemTitle}>{item.productName}</Text>
//                                 {/* <View style={styles.cardBottomRow}> */}
//                                 {/* <View> */}
//                                 {/* <Text style={styles.itemPrice}>₹{item.price}</Text> */}
//                                 {/* </View> */}
//                                 {/* <TouchableOpacity style={styles.cartButton}>
//                                         <Icon name="cart-outline" size={20} color="#fff" />
//                                     </TouchableOpacity> */}
//                                 {/* </View> */}
//                             </LinearGradient>
//                         </TouchableOpacity>
//                     )}
//                     ListEmptyComponent={
//                         <View style={{ alignItems: 'center', justifyContent: 'center', width: '100%', alignSelf: 'center', marginLeft: 60 }}>
//                             <Image
//                                 source={require('../Images/commingsoon3.png')} // 👈 replace with your actual image path
//                                 style={{ width: 200, height: 200, resizeMode: 'contain' }}
//                             />
//                             <Text style={{ marginTop: 10, fontSize: 16, color: '#666' }}>Coming Soon...</Text>
//                         </View>
//                     }
//                 />

//                 {/* Popular Items */}
//                 <View style={styles.sectionHeader}>
//                     <Text style={styles.sectionTitle}>Popular Items</Text>
//                     <TouchableOpacity onPress={() => navigation.navigate('Products')}>
//                         <Text style={styles.viewAll}>View all</Text>
//                     </TouchableOpacity>
//                 </View>

//                 <FlatList
//                     horizontal
//                     showsHorizontalScrollIndicator={false}
//                     data={product}
//                     keyExtractor={item => item.id}
//                     contentContainerStyle={{ paddingHorizontal: 16 }}
//                     renderItem={({ item }) => (
//                         <TouchableOpacity onPress={() => navigation.navigate("ProductDetailScreen", { product: item })}>
//                             <LinearGradient
//                                 colors={['#d5f3ff', '#ffe9ff']}
//                                 style={styles.card1}
//                             >
//                                 <Image
//                                     source={{ uri: `http://10.0.2.2:3001/storage/productimages/${item.images}` }}
//                                     style={styles.image}
//                                     resizeMode="contain"
//                                 />
//                                 <View style={styles.cardBottomRowWide}>
//                                     <View>
//                                         <Text style={styles.itemTitle}>{item.productName}</Text>
//                                         <Text style={styles.itemPrice}>₹{item.price}</Text>
//                                     </View>
//                                     <TouchableOpacity style={styles.cartButton} onPress={() => addCart(item)}>
//                                         <Icon name="cart-outline" size={20} color="#fff" />
//                                     </TouchableOpacity>
//                                 </View>
//                             </LinearGradient>
//                         </TouchableOpacity>
//                     )}
//                     ListEmptyComponent={
//                         <View style={{ alignItems: 'center', justifyContent: 'center', width: '100%', alignSelf: 'center', marginLeft: -6 }}>
//                             <Image
//                                 source={require('../Images/Commingsoon2.jpg')} style={{ width: 400, height: 280, resizeMode: 'contain' }}
//                             />
//                             <Text style={{ marginTop: 10, fontSize: 16, color: '#666' }}>Coming Soon...</Text>
//                         </View>
//                     }
//                 />
//             </ScrollView>
//         </LinearGradient>
//     );
// };




import React, { useCallback, useEffect, useState, useContext } from 'react';
import {
    View,
    Text,
    Image,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    ScrollView,
    BackHandler,
    Alert,
    ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Swiper from 'react-native-swiper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFocusEffect } from '@react-navigation/native';
import { CartContext } from '../context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const screenWidth = Dimensions.get('window').width;

const staticBanners = [
    { bannerImage: 'banner1.png', productId: '1' },
    { bannerImage: 'banner2.png', productId: '2' },
    { bannerImage: 'banner3.png', productId: '3' },
];

const staticComingSoon = [
    {
        _id: 'cs1',
        productName: 'Meat',
        images: 'chicken.png',
    },
    {
        _id: 'cs2',
        productName: 'Fish',
        images: 'fish.png',
    },
];

const staticPopular = [
    {
        id: 'p1',
        productName: 'Apple',
        price: '199.99',
        images: 'apple.png',
    },
    {
        id: 'p2',
        productName: 'Eggs',
        price: '299.99',
        images: 'Eggs.png',
    },
];

const App = ({ navigation }) => {
    const [loading, setLoading] = useState(true);
    const [banner, setBanner] = useState([]);
    const [product, setProduct] = useState([]);
    const [Comingsoon, setComingsoon] = useState([]);
    const { cartCount, setCartCount } = useContext(CartContext);

    useFocusEffect(
        useCallback(() => {
            const onBackPress = () => {
                BackHandler.exitApp();
                return true;
            };
            const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);
            return () => backHandler.remove();
        }, [])
    );

    useEffect(() => {
        setTimeout(() => {
            setBanner(staticBanners);
            setProduct(staticPopular);
            setComingsoon(staticComingSoon);
            setLoading(false);
        }, 1500);
    }, []);

    const addCart = async (item) => {
        try {
            const userId = await AsyncStorage.getItem('id');
            const username = await AsyncStorage.getItem('Name');

            if (!userId || !username) {
                Alert.alert('Error', 'User not logged in.');
                return;
            }

            const newCount = cartCount + 1;
            setCartCount(newCount);
            await AsyncStorage.setItem('Count', newCount.toString());
            Alert.alert('Success', 'Product added to cart.');
        } catch (error) {
            Alert.alert('Error', 'Something went wrong.');
        }
    };

    if (loading) {
        return (
            <LinearGradient colors={['#f9f6ff', '#d6e8ff']} style={styles.loadingContainer}>
                <Image source={require('../Images/Splashlogo.png')} style={styles.logo} />
                <View style={{ transform: [{ scale: 2 }] }}>
                    <ActivityIndicator size="large" color="#000" />
                </View>
                <Text style={styles.loadingText}>Loading...</Text>
            </LinearGradient>
        );
    }

    return (
        <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 140 }}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.navigate("Notifications")}>
                        <Icon name="bell-circle" size={34} />
                    </TouchableOpacity>
                    <Text style={styles.sectionTitle}></Text>
                    <TouchableOpacity onPress={() => navigation.navigate("CategoryScreen")}>
                        <Icon name="apps" size={34} />
                    </TouchableOpacity>
                </View>

                {/* Banner */}
                <View style={styles.bannerWrapper}>
                    <Swiper
                        autoplay
                        autoplayTimeout={3}
                        showsPagination={true}
                        dotColor="#ccc"
                        activeDotColor="#f08de0"
                        height={160}
                    >
                        {banner.map((img, index) => (
                            <View style={styles.slide} key={index}>
                                <Image
                                    source={
                                        img.bannerImage === 'banner1.png'
                                            ? require('../Images/banner2.png')
                                            : img.bannerImage === 'banner1.png'
                                            ? require('../Images/banner1.png')
                                            : require('../Images/banner2.png')
                                    }
                                    style={styles.bannerImage}
                                    resizeMode="cover"
                                />
                                <LinearGradient colors={['#fcb0f7', '#a18cd1']} style={styles.bannerButton}>
                                    <TouchableOpacity
                                        onPress={() =>
                                            navigation.navigate("Products", { productId: img.productId })
                                        }
                                    >
                                        <Text style={styles.bannerButtonText}>𝖌𝖊𝖙 𝖙𝖍𝖊 𝖔𝖋𝖋𝖊𝖗</Text>
                                    </TouchableOpacity>
                                </LinearGradient>
                            </View>
                        ))}
                    </Swiper>
                </View>

                {/* Coming Soon */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Coming soon</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Products')}>
                        <Text style={styles.viewAll}>View all</Text>
                    </TouchableOpacity>
                </View>

                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={Comingsoon}
                    keyExtractor={item => item._id}
                    contentContainerStyle={{ paddingHorizontal: 16 }}
                    renderItem={({ item }) => (
                        <TouchableOpacity activeOpacity={0.5}>
                            <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.card}>
                                <Image
                                    source={
                                        item.images === 'chicken.png'
                                            ? require('../Images/chicken.png')
                                            : require('../Images/fish.png')
                                    }
                                    style={styles.itemImage}
                                />
                                <Text style={styles.itemTitle}>{item.productName}</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    )}
                    ListEmptyComponent={
                        <View style={{ alignItems: 'center', justifyContent: 'center', width: '100%', alignSelf: 'center', marginLeft: 60 }}>
                            <Image
                                source={require('../Images/commingsoon3.png')}
                                style={{ width: 200, height: 200, resizeMode: 'contain' }}
                            />
                            <Text style={{ marginTop: 10, fontSize: 16, color: '#666' }}>Coming Soon...</Text>
                        </View>
                    }
                />

                {/* Popular Items */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Popular Items</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Products')}>
                        <Text style={styles.viewAll}>View all</Text>
                    </TouchableOpacity>
                </View>

                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={product}
                    keyExtractor={item => item.id}
                    contentContainerStyle={{ paddingHorizontal: 16 }}
                    renderItem={({ item }) => (
                        <TouchableOpacity onPress={() => navigation.navigate("ProductDetailScreen", { product: item })}>
                            <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.card1}>
                                <Image
                                    source={
                                        item.images === 'apple.png'
                                            ? require('../Images/apple.png')
                                            : require('../Images/Eggs.png')
                                    }
                                    style={styles.image}
                                    resizeMode="contain"
                                />
                                <View style={styles.cardBottomRowWide}>
                                    <View>
                                        <Text style={styles.itemTitle}>{item.productName}</Text>
                                        <Text style={styles.itemPrice}>₹{item.price}</Text>
                                    </View>
                                    <TouchableOpacity style={styles.cartButton} onPress={() => addCart(item)}>
                                        <Icon name="cart-outline" size={20} color="#fff" />
                                    </TouchableOpacity>
                                </View>
                            </LinearGradient>
                        </TouchableOpacity>
                    )}
                    ListEmptyComponent={
                        <View style={{ alignItems: 'center', justifyContent: 'center', width: '100%', alignSelf: 'center', marginLeft: -6 }}>
                            <Image
                                source={require('../Images/Commingsoon2.jpg')}
                                style={{ width: 400, height: 280, resizeMode: 'contain' }}
                            />
                            <Text style={{ marginTop: 10, fontSize: 16, color: '#666' }}>Coming Soon...</Text>
                        </View>
                    }
                />
            </ScrollView>
        </LinearGradient>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        marginTop: 50,
        marginHorizontal: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    searchInput: {
        flex: 1,
        marginHorizontal: 12,
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 36,
    },
    bannerWrapper: {
        height: 200,
        marginHorizontal: 16,
        borderRadius: 16,
        overflow: 'hidden',
        marginTop: 20,
    },
    slide: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bannerImage: {
        width: '100%',
        height: '100%',
        borderRadius: 25,
    },
    bannerButton: {
        position: 'absolute',
        bottom: 10,
        alignItems: "flex-end",
        backgroundColor: '#f08de0',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        justifyContent: 'flex-end'
    },
    bannerButtonText: {
        color: '#000000',
        fontWeight: 'bold',
        fontSize: 19,
    },
    sectionHeader: {
        marginHorizontal: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
        marginTop: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
    },
    viewAll: {
        color: '#777',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 12,
        marginRight: 16,
        width: 180,
        alignItems: 'center',
        shadowColor: '#ccc',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 3,
    },
    card1: {
        borderRadius: 16,
        padding: 12,
        marginRight: 16,
        width: 380,
        alignItems: 'center',
        // shadowColor: '#ccc',
        // shadowOffset: { width: 0, height: 2 },
        // shadowOpacity: 0.3,
        // shadowRadius: 6,
        // elevation: 3,
    },
    itemImage: {
        width: 80,
        height: 80,
        marginBottom: 10,
    },
    image: {
        width: 220,
        height: 200,
        borderRadius: 12,
        marginBottom: 10,
    },
    itemTitle: {
        fontSize: 14,
        fontWeight: '600',
    },
    itemPrice: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#444',
    },
    cartButton: {
        backgroundColor: '#f08de0',
        padding: 8,
        borderRadius: 20,
    },
    cardBottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    cardBottomRowWide: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: 280,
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

export default App;
