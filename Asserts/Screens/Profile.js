// import React, { useState,useEffect, useCallback } from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import LinearGradient from 'react-native-linear-gradient'; // for bare RN
// import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { LinearGradient } from 'expo-linear-gradient'; // for Expo
// import { useFocusEffect } from '@react-navigation/native';

// const ProfileScreen = ({ navigation }) => {
//   const [image, setImage] = useState(null);
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const menuItems = [
//     { label: 'Edit Profile', screen: 'EditProfileScreen' },
//     { label: 'Notification', screen: 'Notifications' },
//     // { label: 'Payment', screen: 'PaymentScreen' },
//     { label: 'My Address', screen: 'MyAddressScreen' },
//     // { label: 'Track Order', screen: 'TrackOrderScreen' },
//     { label: 'My Order', screen: 'MyOrdersScreen' },
//     { label: 'Contact Us', screen: 'ContactUsScreen' },
//     { label: 'Terms & Condition', screen: 'TermsAndConditionsScreen' },
//   ];

//   const handleLogout = () => {
//     Alert.alert(
//       'Confirm Logout',
//       'Are you sure you want to logout?',
//       [
//         {
//           text: 'No',
//           onPress: () => null, // do nothing
//           style: 'cancel',
//         },
//         {
//           text: 'Yes',
//           onPress: () => {
//             // Clear user data here if needed (e.g., AsyncStorage.clear())
//             navigation.reset({
//               index: 0,
//               routes: [{ name: 'LoginSignupScreen' }],
//             });
//           },
//         },
//       ],
//       { cancelable: false }
//     );
//   };

//   useFocusEffect(
//     useCallback(() => {
//       const fetchData = async () => {
//         try {
//           const img = await AsyncStorage.getItem("Image");
//           console.log("img==>", img)
//           const mail = await AsyncStorage.getItem("Email");
//           console.log("img==>", mail)
//           const na = await AsyncStorage.getItem("Name");
//           console.log("img==>", na)
//           setImage(img);
//           setName(na);
//           setEmail(mail);
//         } catch (error) {
//           console.error("❌ Error loading profile data:", error);
//         }
//       };

//       fetchData();
//     }, [])
//   );


//   return (
//     <LinearGradient
//       colors={['#d1f3ff', '#f0e3ff']} // soft gradient blue to light purple
//       style={styles.gradient}
//     >
//       <ScrollView contentContainerStyle={styles.container}>
//         {/* <Text style={styles.heading}>My Profile</Text> */}

//         <View style={styles.profileContainer}>
//           <Image
//           source={{ uri: `http://10.0.2.2:3001/storage/userdp/${image}` }}
//             style={styles.avatar}
//           />
//           <Text style={styles.name}>{name}</Text>
//           <Text style={styles.email}>{email}</Text>
//         </View>

//         <View style={styles.menuContainer}>
//           {menuItems.map((item, index) => (
//             <TouchableOpacity
//               key={index}
//               style={styles.menuItem}
//               onPress={() => navigation.navigate(item.screen)}
//             >
//               <Text style={styles.menuText}>{item.label}</Text>
//               <Icon name="keyboard-arrow-right" size={24} color="#777" />
//             </TouchableOpacity>
//           ))}

//           <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={handleLogout}>
//             <Text style={[styles.menuText, { color: 'red' }]}>Logout</Text>
//             <Icon name="logout" size={22} color="red" />
//           </TouchableOpacity>

//         </View>
//       </ScrollView>
//     </LinearGradient>
//   );
// };

import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

const ProfileScreen = ({ navigation }) => {
  // Static user info
  const image = require('../Images/account.png'); // Replace with a static image URL or local asset
  const name = 'John Doe';
  const email = 'johndoe@example.com';

  const menuItems = [
    { label: 'Edit Profile', screen: 'EditProfileScreen' },
    { label: 'Notification', screen: 'Notifications' },
    { label: 'My Address', screen: 'MyAddressScreen' },
    { label: 'My Order', screen: 'MyOrdersScreen' },
    { label: 'Contact Us', screen: 'ContactUsScreen' },
    { label: 'Terms & Condition', screen: 'TermsAndConditionsScreen' },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to logout?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'LoginSignupScreen' }],
            });
          },
        },
      ],
      { cancelable: false }
    );
  };

  return (
    <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.profileContainer}>
          <Image
            source={image}
            style={styles.avatar}
          />
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Text style={styles.menuText}>{item.label}</Text>
              <Icon name="keyboard-arrow-right" size={24} color="#777" />
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={handleLogout}>
            <Text style={[styles.menuText, { color: 'red' }]}>Logout</Text>
            <Icon name="logout" size={22} color="red" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};


const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    paddingVertical: 20,
    flexGrow: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 10,
    color: '#333',
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 30
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  email: {
    fontSize: 14,
    color: 'black',
  },
  menuContainer: {
    paddingHorizontal: 20,
  },
  menuItem: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  menuText: {
    fontSize: 16,
    color: '#333',
  },
});

export default ProfileScreen;
