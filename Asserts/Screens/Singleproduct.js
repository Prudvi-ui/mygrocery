// import React, { useState, useContext, useEffect } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   FlatList,
//   Alert,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import { useRoute } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { CartContext } from '../context';

// export default function ProductDetailScreen({ navigation }) {
//   const [quantity, setQuantity] = useState(1);
//   const route = useRoute();
//   const { product } = route.params;
//   const unitPrice = product.price;
//   const totalPrice = unitPrice * quantity;
//   const [loading, setLoading] = useState(false);
//   const { cartCount, setCartCount } = useContext(CartContext);
//   const [products, setProducts] = useState([]);

//   const getProduct = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch('http://10.0.2.2:3001/App/products/all-products');

//       const contentType = response.headers.get("content-type");

//       if (contentType && contentType.includes("application/json")) {
//         const data = await response.json();

//         if (Array.isArray(data)) {
//           const filterData = data.filter(item => item.category === product.category);
//           console.log("✅ Filtered Products:", filterData);
//           setProducts(filterData);
//         } else {
//           console.warn("❗ Response JSON is not an array:", data);
//         }
//       } else {
//         const text = await response.text();
//         console.warn("❗ Server did not return JSON:", text);
//       }
//     } catch (error) {
//       console.error('❌ Error fetching products:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const addCart = async () => {
//     try {
//       const userId = await AsyncStorage.getItem('id');
//       const username = await AsyncStorage.getItem('Name');
//       if (!userId || !username) {
//         Alert.alert('Error', 'User not logged in.');
//         return;
//       }

//       setLoading(true);

//       const response = await fetch('http://10.0.2.2:3001/App/Cart/create-cart', {
//         method: 'POST',
//         headers: {
//           Accept: 'application/json',
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           customerid: userId,
//           customerName: username,
//           productid: product._id,
//           productName: product.productName,
//           description: product.description,
//           price: product.price,
//           category: product.category,
//           quantity: quantity,
//           brand: product.brand,
//           unit: product.unit,
//           size: product.size,
//           discount: product.discount,
//           material: product.material,
//           color: product.color,
//           age: product.age,
//           total:totalPrice,
//           images: product.images[0],
//         }),
//       });

//       const contentType = response.headers.get('content-type');
//       if (contentType && contentType.includes('application/json')) {
//         const data = await response.json();
//         const message = (data.message || '').toLowerCase();
//         const isSuccess =
//           message.includes('cart item created successfully') ||
//           message.includes('cart item updated successfully') ||
//           message.includes('added product successfully');

//         if (isSuccess) {
//           Alert.alert('Success', data.message || 'Product added to cart!');
//           const newCount = cartCount + 1;
//           setCartCount(newCount);
//           await AsyncStorage.setItem('Count', newCount.toString());
//           navigation.navigate('CartScreen');
//         } else {
//           Alert.alert('Error', data.message || 'Failed to add to cart.');
//         }
//       } else {
//         const errorText = await response.text();
//         Alert.alert('Error', 'Unexpected server response.');
//       }
//     } catch (error) {
//       console.error('❌ Exception adding to cart:', error);
//       Alert.alert('Error', 'Something went wrong.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const createwishlist = async (item) => {
//     try {
//       const userId = await AsyncStorage.getItem('id');
//       const username = await AsyncStorage.getItem('Name');

//       if (!userId || !username) {
//         Alert.alert('Error', 'User not logged in.');
//         return;
//       }

//       // 🛡️ Safe destructuring with defaults
//       const {
//         _id = '',
//         productName = '',
//         description = '',
//         price = 0,
//         category = '',
//         brand = '',
//         unit = '',
//         size = '',
//         discount = 0,
//         material = '',
//         color = '',
//         age = '',
//         images = [],
//       } = item || {};

//       const wishlistData = {
//         customerid: userId,
//         customerName: username,
//         productid: _id,
//         productName,
//         description,
//         price,
//         category,
//         quantity: 1,
//         brand,
//         unit,
//         size,
//         discount,
//         material,
//         color,
//         age,
//         images: Array.isArray(images) ? images[0] : null,
//       };

//       console.log("🟢 Sending wishlistData =>", wishlistData);

//       const response = await fetch('http://10.0.2.2:3001/App/wishlist/create-wishlist', {
//         method: 'POST',
//         headers: {
//           Accept: 'application/json',
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(wishlistData),
//       });

//       const contentType = response.headers.get('content-type');

//       if (contentType && contentType.includes('application/json')) {
//         const data = await response.json();
//         console.log('✅ Server response:', data);

//         Alert.alert('Success', data.message || 'Product added to wishlist.');
//       } else {
//         const errorText = await response.text();
//         console.warn('❌ Server did not return JSON:', errorText);
//         Alert.alert('Error', 'Invalid server response.');
//       }
//     } catch (error) {
//       console.error('❌ Exception adding to wishlist:', error);
//       Alert.alert('Error', 'Something went wrong. Please try again.');
//     }
//   };


//   useEffect(() => {
//     getProduct();
//   }, []);

//   return (
//     <ScrollView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Icon name="menu-left" size={34} color="#333" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Product Detail</Text>
//         <View style={{ width: 30 }} />
//       </View>

//       <LinearGradient style={styles.imageCard} colors={['#d5f3ff', '#ffe9ff']}>
//         <TouchableOpacity
//           style={styles.favoriteIcon}
//           onPress={() => createwishlist(product)} // ✅ Correct item
//         >
//           <Icon name="heart-outline" size={20} color="#e67aa1" />
//         </TouchableOpacity>

//         <Image
//           source={{ uri: `http://10.0.2.2:3001/storage/productimages/${product.images}` }}
//           style={styles.productImage}
//         />

//         <View style={styles.quantityRow}>
//           <TouchableOpacity
//             onPress={() => quantity > 1 && setQuantity(quantity - 1)}
//             disabled={quantity === 1}
//           >
//             <Icon
//               name="minus-circle"
//               size={24}
//               color={quantity === 1 ? '#ccc' : '#000'}
//             />
//           </TouchableOpacity>
//           <Text style={styles.quantityText}>{quantity}</Text>
//           <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
//             <Icon name="plus-circle" size={24} />
//           </TouchableOpacity>
//         </View>
//       </LinearGradient>

//       <View style={styles.productDetails}>
//         <View style={styles.titleRow}>
//           <Text style={styles.productTitle}>{product.productName}</Text>
//           <Text style={styles.priceText}>₹ {totalPrice}</Text>
//         </View>

//         <View style={styles.reviewsRow}>
//           {[1, 2, 3, 4].map((_, index) => (
//             <Icon key={index} name="star" size={16} color="#f1c40f" />
//           ))}
//           <Icon name="star-outline" size={16} color="#f1c40f" />
//           <Text style={styles.reviewText}>8 Reviews</Text>
//         </View>

//         <Text style={styles.description}>{product.description}</Text>

//         <TouchableOpacity
//           onPress={() => {
//             console.log("🛒 Sending cart item:", {
//               price: unitPrice,
//               quantity,
//               total: unitPrice * quantity,
//             });
//             addCart(); // ✅ call your function here
//           }}
//         >
//           <LinearGradient colors={['#a18cd1', '#fcb0f7']} style={styles.cartButton}>
//             <Text style={styles.cartButtonText}>
//               {loading ? 'Adding...' : 'Add to Cart'}
//             </Text>
//           </LinearGradient>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.specCard}>
//         <View style={styles.specs}>
//           <Text style={styles.sizeLabel}>Size {product.size}</Text>
//           <Spec label="Size" value={product.size} />
//           <Spec label="Material" value={product.material} />
//           <Spec label="Color" value={product.color} />
//           <Spec label="Item Weight" value={product.unit} />
//           <Spec label="Age Suitability" value={`${product.age} Years`} />
//         </View>
//       </View>

//       <View style={styles.relatedHeader}>
//         <Text style={styles.relatedTitle}>Related Product</Text>
//         <TouchableOpacity  onPress={()=>navigation.navigate("Products")}>
//           <Text style={styles.viewAll}>View all</Text>
//         </TouchableOpacity>
//       </View>

//       <FlatList
//         data={products}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         keyExtractor={(item) => item._id.toString()}
//         contentContainerStyle={styles.relatedList}
//         renderItem={({ item }) => (
//           <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.relatedCard}>
//             <TouchableOpacity
//               onPress={() =>
//                 navigation.navigate('ProductDetailScreen', { product: item })
//               }
//             >
//               <Image
//                 source={{ uri: `http://10.0.2.2:3001/storage/productimages/${item.images}` }}
//                 style={styles.relatedImage}
//               />
//               <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
//                 <View>
//                   <Text style={styles.relatedText}>{item.productName}</Text>
//                   <Text style={styles.relatedPrice}>₹ {item.price}</Text>
//                 </View>
//                 <TouchableOpacity style={styles.addButton}>
//                   <Icon name="shopping-outline" size={18} color="#fff" />
//                 </TouchableOpacity>
//               </View>
//             </TouchableOpacity>
//           </LinearGradient>
//         )}
//       />
//     </ScrollView>
//   );
// }

// const Spec = ({ label, value }) => (
//   <View style={styles.specRow}>
//     <Text style={styles.specLabel}>{label}</Text>
//     <Text style={styles.specValue}>{value}</Text>
//   </View>
// );

import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function ProductDetailScreen({ navigation }) {
  const [quantity, setQuantity] = useState(1);

  // ✅ Static single product
  const product = {
    productName: 'Basmati Rice',
    description: 'Premium long-grain rice for delicious meals.',
    price: 120,
    category: 'Grains',
    brand: 'India Gate',
    unit: '1 kg',
    size: '1 kg',
    discount: 10,
    material: 'Natural',
    color: 'White',
    age: '1',
    images: require('../Images/BasmatiRice.png'),
  };

  const totalPrice = product.price * quantity;

  // ✅ Static related products
  const relatedProducts = [
    {
      id: '201',
      productName: 'Organic Honey',
      price: 250,
      images: require('../Images/Honey.png'),
    },
    {
      id: '202',
      productName: 'Fresh Banana',
      price: 60,
      images: require('../Images/Banana.png'),
    },
  ];

  const addToCart = () => {
    console.log('🛒 Added to cart:', { ...product, quantity });
    Alert.alert('Cart', 'Product added to cart.');
  };

  const addToWishlist = () => {
    console.log('❤️ Added to wishlist:', product);
    Alert.alert('Wishlist', 'Product added to wishlist.');
  };

  return (
    <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
      <ScrollView >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={30} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Product Detail</Text>
          <View style={{ width: 30 }} />
        </View>

        {/* Product Image */}
        <LinearGradient style={styles.imageCard} colors={['#d5f3ff', '#ffe9ff']}>
          <TouchableOpacity style={styles.favoriteIcon} onPress={addToWishlist}>
            <Icon name="heart-outline" size={22} color="#e67aa1" />
          </TouchableOpacity>

          <Image
            source={product.images}
            style={styles.productImage}
          />

          <View style={styles.quantityRow}>
            <TouchableOpacity onPress={() => quantity > 1 && setQuantity(quantity - 1)}>
              <Icon name="minus-circle" size={24} color={quantity === 1 ? '#ccc' : '#000'} />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
              <Icon name="plus-circle" size={24} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Product Info */}
        <View style={styles.productDetails}>
          <View style={styles.titleRow}>
            <Text style={styles.productTitle}>{product.productName}</Text>
            <Text style={styles.priceText}>₹ {totalPrice}</Text>
          </View>
          <Text style={styles.description}>{product.description}</Text>

          <TouchableOpacity onPress={() => navigation.navigate("CartScreen")}>
            <LinearGradient colors={['#a18cd1', '#fcb0f7']} style={styles.cartButton}>
              <Text style={styles.cartButtonText}>Add to Cart</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Product Specs */}
        <View style={styles.specCard}>
          <View style={styles.specs}>
            {/* <Spec label="Weight" value={product.unit} /> */}
            <Spec label="Material" value={product.material} />
            {/* <Spec label="Color" value={product.color} /> */}
            <Spec label="Weight" value={product.unit} />
            {/* <Spec label="Age" value={`${product.age} Years`} /> */}
          </View>
        </View>

        {/* Related Products */}
        <View style={styles.relatedHeader}>
          <Text style={styles.relatedTitle}>Related Products</Text>
        </View>

        <FlatList
          data={relatedProducts}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.relatedList}
          renderItem={({ item }) => (
            <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.relatedCard}>
              <TouchableOpacity onPress={() => Alert.alert('View', `Selected: ${item.productName}`)}>
                <Image
                  source={item.images}
                  style={styles.relatedImage}
                />
                <View style={styles.relatedInfo}>
                  <Text style={styles.relatedText}>{item.productName}</Text>
                  <Text style={styles.relatedPrice}>₹ {item.price}</Text>
                </View>
              </TouchableOpacity>
            </LinearGradient>
          )}
        />
      </ScrollView>
      </LinearGradient>
      );
}

      const Spec = ({label, value}) => (
      <View style={styles.specRow}>
        <Text style={styles.specLabel}>{label}</Text>
        <Text style={styles.specValue}>{value}</Text>
      </View>
      );

      const styles = StyleSheet.create({
        container: {flex: 1, backgroundColor: '#e7f0ff' },
      header: {
        flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      margin: 16,
      marginTop: 30,
  },
      headerTitle: {fontSize: 18, fontWeight: 'bold' },
      imageCard: {
        marginHorizontal: 16,
      backgroundColor: '#fff',
      borderRadius: 20,
      alignItems: 'center',
      padding: 16,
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
      productImage: {width: 140, height: 140, resizeMode: 'contain' },
      quantityRow: {
        flexDirection: 'row',
      alignItems: 'center',
      marginTop: 10,
      gap: 12,
  },
      quantityText: {fontWeight: '700', fontSize: 16 },
      productDetails: {padding: 16 },
      titleRow: {
        flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
  },
      productTitle: {fontSize: 18, fontWeight: 'bold' },
      priceText: {fontSize: 16, color: '#0e080dff', fontWeight: 'bold' },
      reviewsRow: {
        flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 6,
      gap: 2,
  },
      reviewText: {marginLeft: 6, fontWeight: '600' },
      description: {fontSize: 14, color: '#555', marginVertical: 6 },
      cartButton: {
        marginTop: 10,
      padding: 12,
      borderRadius: 30,
      alignItems: 'center',
  },
      cartButtonText: {color: '#fff', fontWeight: 'bold', fontSize: 16 },
      specCard: {
        backgroundColor: '#fff',
      margin: 16,
      borderRadius: 16,
      padding: 16,
  },
      sizeLabel: {fontWeight: 'bold', marginBottom: 6 },
      sizeOptions: {flexDirection: 'row', gap: 10, marginVertical: 10 },
      sizeCircle: {
        width: 38,
      height: 38,
      borderRadius: 20,
      borderColor: '#aaa',
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
  },
      sizeSelected: {
        backgroundColor: '#d46cf0',
      borderColor: '#d46cf0',
  },
      sizeText: {fontWeight: '600' },
      specs: {marginTop: 10 },
      specRow: {
        flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: 2,
  },
      specLabel: {fontWeight: '600', color: '#444' },
      specValue: {color: '#888' },
      relatedHeader: {
        flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: 16,
      marginTop: 10,
  },
      relatedTitle: {fontWeight: 'bold', fontSize: 16 },
      viewAll: {color: '#888' },
      relatedList: {paddingHorizontal: 16, paddingBottom: 40 },
      relatedCard: {
        backgroundColor: '#fff',
      borderRadius: 20,
      padding: 10,
      alignItems: 'center',
      width: 140,
      marginRight: 14,
  },
      relatedImage: {width: 80, height: 80 },
      relatedText: {fontWeight: '600', marginTop: 6 },
      relatedPrice: {color: '#d36dcf', fontWeight: '700', marginTop: 2 },
      addButton: {
        marginTop: 8,
      backgroundColor: '#d46cf0',
      padding: 8,
      borderRadius: 20,
      width: 34
  },
});
