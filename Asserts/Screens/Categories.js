// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   TextInput,
//   ActivityIndicator,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import LinearGradient from 'react-native-linear-gradient';

// const { width } = Dimensions.get('window');
// const numColumns = 2;
// const itemSize = width / numColumns - 24;

// const CategoryScreen = ({ navigation }) => {
//   const [searchText, setSearchText] = useState('');
//   const [categories, setCategories] = useState([]);
//   const [filteredCategories, setFilteredCategories] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const getCategories = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch('http://10.0.2.2:3001/App/categories/categories');
//       const data = await response.json();
//       console.log('✅ Response Data:', data);

//       if (Array.isArray(data.categories)) {
//         setCategories(data.categories);
//         setFilteredCategories(data.categories);
//       } else {
//         console.warn('❗ "categories" is not an array:', data);
//       }
//     } catch (error) {
//       console.error('❌ Error fetching categories:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (text) => {
//     setSearchText(text);
//     const filtered = categories.filter(item =>
//       item.categoryName?.toLowerCase().includes(text.toLowerCase())
//     );
//     setFilteredCategories(filtered);
//   };

//   const renderItem = ({ item }) => (
//     <TouchableOpacity
//       onPress={() => {
//         navigation.navigate('Products', { selectedCategory: item }, console.log('📦 Navigating with category:', item));
//       }}
//     >
//       <View style={styles.itemContainer}>
//         <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.iconBox}>
//           <Image
//             source={{ uri: `http://10.0.2.2:3001/storage/categoryimages/${item.categoryImage}` }}
//             style={styles.icon}
//           />
//         </LinearGradient>
//         <Text style={styles.label}>{item.categoryName}</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   useEffect(() => {
//     getCategories();
//   }, []);

//   return (
//     <LinearGradient colors={['#f9f6ff', '#d6e8ff']} style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Icon name="menu-left" size={34} />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Category</Text>
//         <TouchableOpacity onPress={() => navigation.navigate('FilterScreen')}>
//           <Icon name="filter-variant" size={34} />
//         </TouchableOpacity>
//       </View>

//       {/* Search Bar */}
//       <View style={styles.searchContainer}>
//         <Icon name="magnify" size={22} color="#888" />
//         <TextInput
//           style={styles.searchInput}
//           placeholder="Search category"
//           value={searchText}
//           onChangeText={handleSearch}
//           placeholderTextColor="#aaa"
//         />
//       </View>

//       {/* Loader */}
//       {loading ? (
//         <ActivityIndicator size="large" color="#999" style={{ marginTop: 40 }} />
//       ) : (
//         <FlatList
//           data={filteredCategories}
//           renderItem={renderItem}
//           keyExtractor={(item) => item._id}
//           numColumns={numColumns}
//           contentContainerStyle={styles.grid}
//           showsVerticalScrollIndicator={false}
//           ListEmptyComponent={
//             <Text style={styles.noResults}>No matching category found.</Text>
//           }
//         />
//       )}
//     </LinearGradient>
//   );
// };

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');
const numColumns = 2;
const itemSize = width / numColumns - 24;

const staticCategories = [
  {
    _id: '1',
    categoryName: "Fruit's",
    categoryImage: require('../Images/fruitsca.png'),
  },
  {
    _id: '2',
    categoryName: "Vegetable's",
    categoryImage: require('../Images/vegca.png'),
  },
  {
    _id: '3',
    categoryName: "Oil's",  // Use double quotes to safely include a single quote
    categoryImage: require('../Images/Oilca.png'),
  },
  {
    _id: '4',
    categoryName: "Pulses",
    categoryImage: require('../Images/dals.png'),
  },
  {
    _id: '5',
    categoryName: "Snack's",
    categoryImage: require('../Images/snacksca.png'),
  },
  {
    _id: '6',
    categoryName: 'Dairy',
    categoryImage: require('../Images/milk.png'),
  },
  {
    _id: '7',
    categoryName: 'Rice',
    categoryImage: require('../Images/riceca.png'),
  },
   {
    _id: '8',
    categoryName: "Pickle's",
    categoryImage: require('../Images/pickles.png'),
  },
   {
    _id: '9',
    categoryName: "Dry Fruit's",
    categoryImage: require('../Images/add4.png'),
  },
  {
    _id: '10',
    categoryName: "Beverages",
    categoryImage: require('../Images/drinks.png'),
  },
];

const CategoryScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [filteredCategories, setFilteredCategories] = useState(staticCategories);

  const handleSearch = (text) => {
    setSearchText(text);
    const filtered = staticCategories.filter(item =>
      item.categoryName.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredCategories(filtered);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => {
        navigation.navigate('Products', { selectedCategory: item });
      }}
    >
      <View style={styles.itemContainer}>
        <LinearGradient colors={['#d5f3ff', '#ffe9ff']} style={styles.iconBox}>
          <Image source={item.categoryImage} style={styles.icon} />
        </LinearGradient>
        <Text style={styles.label}>{item.categoryName}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="menu-left" size={34} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Category</Text>
        <TouchableOpacity onPress={() => navigation.navigate('FilterScreen')}>
          <Icon name="filter-variant" size={34} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="magnify" size={22} color="#888" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search category"
          value={searchText}
          onChangeText={handleSearch}
          placeholderTextColor="#aaa"
        />
      </View>

      {/* Category Grid */}
      <FlatList
        data={filteredCategories}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        numColumns={numColumns}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.noResults}>No matching category found.</Text>
        }
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 48,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    height: 42,
    elevation: 3,
    shadowColor: '#aaa',
    shadowOpacity: 0.2,
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 2,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  grid: {
    paddingHorizontal: 12,
    paddingBottom: 24,
  },
  itemContainer: {
    width: itemSize,
    alignItems: 'center',
    margin: 10,
  },
  iconBox: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 16,
    elevation: 3,
    shadowColor: '#aaa',
    shadowOpacity: 0.3,
    shadowOffset: { width: 1, height: 2 },
    shadowRadius: 3,
  },
  icon: {
    width: 135,
    height: 120,
    resizeMode: 'contain',
  },
  label: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  noResults: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
    color: '#888',
  },
});

export default CategoryScreen;
