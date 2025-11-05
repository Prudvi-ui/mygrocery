// import React, { useState, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   Image,
//   TouchableOpacity,
//   Alert,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import LinearGradient from 'react-native-linear-gradient';
// import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
// import { useFocusEffect, useNavigation } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const EditProfileScreen = () => {
//   const navigation = useNavigation();
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [imageUri, setImageUri] = useState(null);

//   const handleImagePick = () => {
//     Alert.alert(
//       'Select Image',
//       'Choose an option',
//       [
//         {
//           text: 'Camera',
//           onPress: () => {
//             launchCamera({ mediaType: 'photo' }, (response) => {
//               if (!response.didCancel && !response.errorCode) {
//                 const uri = response.assets?.[0]?.uri;
//                 if (uri) setImageUri(uri);
//               }
//             });
//           },
//         },
//         {
//           text: 'Gallery',
//           onPress: () => {
//             launchImageLibrary({ mediaType: 'photo' }, (response) => {
//               if (!response.didCancel && !response.errorCode) {
//                 const uri = response.assets?.[0]?.uri;
//                 if (uri) setImageUri(uri);
//               }
//             });
//           },
//         },
//         { text: 'Cancel', style: 'cancel' },
//       ],
//       { cancelable: true }
//     );
//   };

//   const handleSave = async () => {
//     try {
//       const customerId = await AsyncStorage.getItem('id');
//       if (!customerId) {
//         Alert.alert('Error', 'Customer ID not found');
//         return;
//       }

//       const formData = new FormData();
//       formData.append('_id', customerId);
//       formData.append('firstName', name);
//       formData.append('email', email);
//       formData.append('mobileNumber', phone);

//       if (imageUri && !imageUri.includes('http')) {
//         const fileName = imageUri.split('/').pop();
//         const fileType = fileName.split('.').pop() || 'jpg';
//         formData.append('profilePicture', {
//           uri: imageUri,
//           name: fileName,
//           type: `image/${fileType}`,
//         });
//       }

//       const response = await fetch('http://10.0.2.2:3001/App/customers/customer-update', {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//         body: formData,
//       });

//       const result = await response.json();
//       console.log('✅ Server Response:', result);

//       if (response.ok) {
//         // Store updated values
//         await AsyncStorage.setItem('Name', name);
//         await AsyncStorage.setItem('Email', email);
//         await AsyncStorage.setItem('MobileNumber', phone);

//         if (imageUri && !imageUri.includes('http')) {
//           const uploadedFileName = result.updatedCustomer?.profilePicture;
//           if (uploadedFileName) {
//             await AsyncStorage.setItem('Image', uploadedFileName);
//           }
//         }

//         Alert.alert('Success', 'Profile updated successfully', [
//           { text: 'OK', onPress: () => navigation.goBack() },
//         ]);
//       }
//     } catch (error) {
//       console.error('❌ Update error:', error);
//       Alert.alert('Error', 'Something went wrong while updating profile');
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       const fetchData = async () => {
//         try {
//           const img = await AsyncStorage.getItem('Image');
//           const mail = await AsyncStorage.getItem('Email');
//           const na = await AsyncStorage.getItem('Name');
//           const ph = await AsyncStorage.getItem('MobileNumber');

//           if (img) {
//             setImageUri(`http://10.0.2.2:3001/storage/userdp/${img}`);
//           }
//           setName(na || '');
//           setEmail(mail || '');
//           setPhone(ph || '');
//         } catch (error) {
//           console.error('❌ Error loading profile data:', error);
//         }
//       };

//       fetchData();
//     }, [])
//   );

//   return (
//     <LinearGradient colors={['#d1f3ff', '#f0e3ff']} style={styles.gradient}>
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
//       >
//         <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
//           {/* Header */}
//           <View style={styles.header}>
//             <TouchableOpacity onPress={() => navigation.goBack()}>
//               <Icon name="menu-left" size={34} color="#000" />
//             </TouchableOpacity>
//             <Text style={styles.title}>Edit Profile</Text>
//             <Text style={styles.saveText}></Text>
//           </View>

//           {/* Profile Image */}
//           <View style={styles.profileContainer}>
//             <TouchableOpacity onPress={handleImagePick}>
//               <Image
//                 source={
//                   imageUri
//                     ? { uri: imageUri }
//                     : require('../Images/account.png')
//                 }
//                 style={styles.avatar}
//               />
//               <View style={styles.editIcon}>
//                 <Icon name="pencil" size={16} color="#fff" />
//               </View>
//             </TouchableOpacity>
//           </View>

//           {/* Input Fields */}
//           <View style={styles.inputContainer}>
//             <TextInput
//               placeholder="Name"
//               value={name}
//               onChangeText={setName}
//               style={styles.input}
//             />
//             <TextInput
//               placeholder="Email"
//               value={email}
//               onChangeText={setEmail}
//               style={styles.input}
//               keyboardType="email-address"
//             />
//             <TextInput
//               placeholder="Phone No."
//               value={phone}
//               onChangeText={setPhone}
//               style={styles.input}
//               keyboardType="phone-pad"
//             />
//           </View>

//           {/* Delete Account */}
//           <TouchableOpacity style={styles.deleteBtn} onPress={handleSave}>
//             <LinearGradient
//               colors={['#D16BA5', '#86A8E7', '#5FFBF1']}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//               style={styles.deleteGradient}
//             >
//               <Text style={styles.deleteText}>Save</Text>
//             </LinearGradient>
//           </TouchableOpacity>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </LinearGradient>
//   );
// };
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';

const EditProfileScreen = () => {
  const navigation = useNavigation();

  // Static default values
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [phone, setPhone] = useState('9876543210');
  const [imageUri, setImageUri] = useState(null);

  const handleImagePick = () => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        {
          text: 'Camera',
          onPress: () => {
            launchCamera({ mediaType: 'photo' }, (response) => {
              if (!response.didCancel && !response.errorCode) {
                const uri = response.assets?.[0]?.uri;
                if (uri) setImageUri(uri);
              }
            });
          },
        },
        {
          text: 'Gallery',
          onPress: () => {
            launchImageLibrary({ mediaType: 'photo' }, (response) => {
              if (!response.didCancel && !response.errorCode) {
                const uri = response.assets?.[0]?.uri;
                if (uri) setImageUri(uri);
              }
            });
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const handleSave = () => {
    Alert.alert('Success', 'Profile saved (static)', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.gradient}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon name="menu-left" size={34} color="#000" />
            </TouchableOpacity>
            <Text style={styles.title}>Edit Profile</Text>
            <Text style={styles.saveText}></Text>
          </View>

          {/* Profile Image */}
          <View style={styles.profileContainer}>
            <TouchableOpacity onPress={handleImagePick}>
              <Image
                source={
                  imageUri
                    ? { uri: imageUri }
                    : require('../Images/account.png')
                }
                style={styles.avatar}
              />
              <View style={styles.editIcon}>
                <Icon name="pencil" size={16} color="#fff" />
              </View>
            </TouchableOpacity>
          </View>

          {/* Input Fields */}
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Name"
              value={name}
              onChangeText={setName}
              style={styles.input}
            />
            <TextInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              keyboardType="email-address"
            />
            <TextInput
              placeholder="Phone No."
              value={phone}
              onChangeText={setPhone}
              style={styles.input}
              keyboardType="phone-pad"
            />
          </View>

          {/* Save Button */}
          <TouchableOpacity style={styles.deleteBtn} onPress={handleSave}>
            <LinearGradient
              colors={['#D16BA5', '#86A8E7', '#5FFBF1']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.deleteGradient}
            >
              <Text style={styles.deleteText}>Save</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { padding: 20, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
    marginTop: 10,
  },
  title: { fontSize: 18, fontWeight: 'bold' },
  saveText: { fontSize: 16, color: '#8A2BE2', fontWeight: 'bold' },
  profileContainer: { alignItems: 'center', marginBottom: 30 },
  avatar: { width: 90, height: 90, borderRadius: 45 },
  editIcon: {
    position: 'absolute',
    bottom: 5,
    right: -5,
    backgroundColor: '#F06E9C',
    borderRadius: 20,
    padding: 5,
  },
  inputContainer: { gap: 15 },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  deleteBtn: {
    marginTop: 40,
    alignSelf: 'center',
    width: '60%',
    borderRadius: 30,
  },
  deleteGradient: {
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  deleteText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default EditProfileScreen;
