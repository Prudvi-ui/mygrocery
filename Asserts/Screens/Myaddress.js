// import React, { useState, useEffect } from 'react';
// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     FlatList,
//     Modal,
//     StyleSheet,
//     SafeAreaView,
//     Alert,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
// import LinearGradient from 'react-native-linear-gradient';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const MyAddressScreen = ({ navigation }) => {
//     const [addresses, setAddresses] = useState([]);
//     const [modalVisible, setModalVisible] = useState(false);
//     const [selectedType, setSelectedType] = useState('Home');
//     const [loading, setLoading] = useState(false);

//     const [formData, setFormData] = useState({
//         apartment: '',
//         building: '',
//         street: '',
//         city: '',
//         pincode: '',
//         state: '',
//     });

//     useEffect(() => {
//         const loadAddresses = async () => {
//             try {
//                 const saved = await AsyncStorage.getItem('savedAddresses');
//                 if (saved) {
//                     setAddresses(JSON.parse(saved));
//                 }
//             } catch (e) {
//                 console.error('❌ Error loading addresses:', e);
//             }
//         };
//         loadAddresses();
//     }, []);

//     const AddressCard = ({ item, onDelete }) => (
//         <TouchableOpacity
//             style={styles.card}
//             onPress={async () => {
//                 await AsyncStorage.setItem('defaultAddress', JSON.stringify(item));
//                 navigation.navigate("PaymentScreen", { selectedAddress: item });
//             }}
//         >
//             <View style={styles.cardHeader}>
//                 <Text style={styles.cardTitle}>{item.type}</Text>
//                 <TouchableOpacity onPress={() => onDelete(item.id)}>
//                     <Icon name="close" size={18} color="#000" />
//                 </TouchableOpacity>
//             </View>
//             <View style={styles.cardBody}>
//                 <Icon name="map-marker-account" size={34} color="#ff4fd8" />
//                 <Text style={styles.cardText}>{item.address}</Text>
//             </View>
//         </TouchableOpacity>
//     );

//     const submitAddressToBackend = async () => {
//         try {
//             const userId = await AsyncStorage.getItem('id');
//             if (!userId) {
//                 Alert.alert('Error', 'User not logged in.');
//                 return;
//             }

//             setLoading(true);

//             const addressObj = {
//                 label: selectedType,
//                 line1: `${formData.apartment}, ${formData.building}`,
//                 line2: `${formData.street}`,
//                 city: formData.city,
//                 state: formData.state || "Unknown",
//                 pincode: formData.pincode,
//                 country: "India"
//             };

//             const response = await fetch('http://10.0.2.2:3001/App/customers/customer-update', {
//                 method: 'PUT',
//                 headers: {
//                     Accept: 'application/json',
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     _id: userId,
//                     address: addressObj
//                 }),
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 Alert.alert("Success", data.message || "Address saved!");
//                 await addNewAddress(); // local save too
//                 setModalVisible(false);
//             } else {
//                 Alert.alert("Error", data.error || "Something went wrong.");
//             }
//         } catch (error) {
//             console.error('❌ Exception while saving address:', error);
//             Alert.alert('Error', 'Something went wrong.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const addNewAddress = async () => {
//         const newAddress = {
//             id: Date.now().toString(),
//             type: selectedType,
//             address: `${formData.apartment}, ${formData.building}, ${formData.street}, ${formData.city} - ${formData.pincode}, ${formData.state}`,
//         };
//         const updatedAddresses = [...addresses, newAddress];
//         setAddresses(updatedAddresses);
//         await AsyncStorage.setItem('savedAddresses', JSON.stringify(updatedAddresses));

//         setFormData({
//             apartment: '',
//             building: '',
//             street: '',
//             city: '',
//             pincode: '',
//             state: ''
//         });
//     };

//     const deleteAddress = async (id) => {
//         const updated = addresses.filter((item) => item.id !== id);
//         setAddresses(updated);
//         await AsyncStorage.setItem('savedAddresses', JSON.stringify(updated));
//     };

//     return (
//         <LinearGradient colors={['#dff6fd', '#f8e3f9']} style={styles.container}>
//             <SafeAreaView style={{ flex: 1 }}>
//                 {/* Header */}
//                 <View style={styles.header}>
//                     <TouchableOpacity onPress={() => navigation.goBack()}>
//                         <Icon name="menu-left" size={34} color="#000" />
//                     </TouchableOpacity>
//                     <Text style={styles.headerText}>My Address</Text>
//                 </View>

//                 {/* Address List */}
//                 <FlatList
//                     data={addresses}
//                     keyExtractor={(item) => item.id}
//                     contentContainerStyle={{ paddingHorizontal: 20 }}
//                     renderItem={({ item }) => (
//                         <AddressCard item={item} onDelete={deleteAddress} />
//                     )}
//                 />

//                 {/* Add Address Button */}
//                 <TouchableOpacity activeOpacity={0.5} onPress={() => setModalVisible(true)}>
//                     <LinearGradient
//                         colors={['#9b4fff', '#ff4fd8']}
//                         start={{ x: 0, y: 0 }}
//                         end={{ x: 1, y: 1 }}
//                         style={styles.addButton}
//                     >
//                         <Text style={styles.addButtonText}>Add Address</Text>
//                     </LinearGradient>
//                 </TouchableOpacity>

//                 {/* Modal */}
//                 <Modal visible={modalVisible} transparent animationType="slide">
//                     <View style={styles.modalContainer}>
//                         <LinearGradient colors={['#dff6fd', '#f8e3f9']} style={styles.modalContent}>
//                             <TouchableOpacity
//                                 onPress={() => setModalVisible(false)}
//                                 style={styles.closeButton}
//                             >
//                                 <Text style={styles.closeButtonText}>×</Text>
//                             </TouchableOpacity>

//                             <Text style={styles.sectionTitle}>Save this Address as</Text>
//                             <View style={styles.typeSelector}>
//                                 {['Home', 'Office', 'Other'].map((type) => (
//                                     <TouchableOpacity
//                                         key={type}
//                                         onPress={() => setSelectedType(type)}
//                                         style={[
//                                             styles.typeButton,
//                                             selectedType === type && styles.selectedTypeButton,
//                                         ]}
//                                     >
//                                         {selectedType === type ? (
//                                             <LinearGradient
//                                                 colors={['#9b4fff', '#ff4fd8']}
//                                                 style={styles.gradientButton}
//                                             >
//                                                 <Text style={styles.selectedText}>{type}</Text>
//                                             </LinearGradient>
//                                         ) : (
//                                             <Text style={styles.typeText}>{type}</Text>
//                                         )}
//                                     </TouchableOpacity>
//                                 ))}
//                             </View>

//                             <Text style={styles.sectionTitle}>Add Address</Text>

//                             <View style={styles.row}>
//                                 <TextInput
//                                     placeholder="Apartment No."
//                                     style={[styles.input, { flex: 1, marginRight: 5 }]}
//                                     value={formData.apartment}
//                                     onChangeText={(text) =>
//                                         setFormData((prev) => ({ ...prev, apartment: text }))
//                                     }
//                                 />
//                                 <TextInput
//                                     placeholder="Building Name"
//                                     style={[styles.input, { flex: 1, marginLeft: 5 }]}
//                                     value={formData.building}
//                                     onChangeText={(text) =>
//                                         setFormData((prev) => ({ ...prev, building: text }))
//                                     }
//                                 />
//                             </View>

//                             <TextInput
//                                 placeholder="Street Name/Area"
//                                 style={styles.input}
//                                 value={formData.street}
//                                 onChangeText={(text) =>
//                                     setFormData((prev) => ({ ...prev, street: text }))
//                                 }
//                             />

//                             <View style={styles.row}>
//                                 <TextInput
//                                     placeholder="City"
//                                     style={[styles.input, { flex: 1, marginRight: 5 }]}
//                                     value={formData.city}
//                                     onChangeText={(text) =>
//                                         setFormData((prev) => ({ ...prev, city: text }))
//                                     }
//                                 />
//                                 <TextInput
//                                     placeholder="Pin code"
//                                     style={[styles.input, { flex: 1, marginLeft: 5 }]}
//                                     value={formData.pincode}
//                                     onChangeText={(text) =>
//                                         setFormData((prev) => ({ ...prev, pincode: text }))
//                                     }
//                                 />
//                             </View>

//                             <TextInput
//                                 placeholder="State"
//                                 style={styles.input}
//                                 value={formData.state}
//                                 onChangeText={(text) =>
//                                     setFormData((prev) => ({ ...prev, state: text }))
//                                 }
//                             />

//                             <LinearGradient colors={['#9b4fff', '#ff4fd8']} style={styles.addButton}>
//                                 <TouchableOpacity onPress={submitAddressToBackend}>
//                                     <Text style={styles.addButtonText}>Save Address</Text>
//                                 </TouchableOpacity>
//                             </LinearGradient>
//                         </LinearGradient>
//                     </View>
//                 </Modal>
//             </SafeAreaView>
//         </LinearGradient>
//     );
// };



import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

const MyAddressScreen = ({ navigation }) => {
  const [addresses, setAddresses] = useState([
    {
      id: '1',
      type: 'Home',
      address: '101, Blue Sky Building, MG Road, Mumbai - 400001, Maharashtra',
    },
    {
      id: '2',
      type: 'Office',
      address: 'Tech Park Tower, Sector 22, Pune - 411045, Maharashtra',
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState('Home');
  const [formData, setFormData] = useState({
    apartment: '',
    building: '',
    street: '',
    city: '',
    pincode: '',
    state: '',
  });

  const addNewAddress = () => {
    const newAddress = {
      id: Date.now().toString(),
      type: selectedType,
      address: `${formData.apartment}, ${formData.building}, ${formData.street}, ${formData.city} - ${formData.pincode}, ${formData.state}`,
    };
    setAddresses([...addresses, newAddress]);
    setFormData({
      apartment: '',
      building: '',
      street: '',
      city: '',
      pincode: '',
      state: '',
    });
    setModalVisible(false);
  };

  const deleteAddress = (id) => {
    const updated = addresses.filter((item) => item.id !== id);
    setAddresses(updated);
  };

  const AddressCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        navigation.navigate('PaymentScreen', { selectedAddress: item });
      }}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.type}</Text>
        <TouchableOpacity onPress={() => deleteAddress(item.id)}>
          <Icon name="close" size={18} color="#000" />
        </TouchableOpacity>
      </View>
      <View style={styles.cardBody}>
        <Icon name="map-marker-account" size={34} color="#ff4fd8" />
        <Text style={styles.cardText}>{item.address}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="menu-left" size={34} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerText}>My Address</Text>
        </View>

        <FlatList
          data={addresses}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          renderItem={({ item }) => <AddressCard item={item} />}
        />

        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <LinearGradient
            colors={['#9b4fff', '#ff4fd8']}
            style={styles.addButton}
          >
            <Text style={styles.addButtonText}>Add Address</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.modalContent}>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>

              <Text style={styles.sectionTitle}>Save this Address as</Text>
              <View style={styles.typeSelector}>
                {['Home', 'Office', 'Other'].map((type) => (
                  <TouchableOpacity
                    key={type}
                    onPress={() => setSelectedType(type)}
                    style={[
                      styles.typeButton,
                      selectedType === type && styles.selectedTypeButton,
                    ]}
                  >
                    {selectedType === type ? (
                      <LinearGradient
                        colors={['#9b4fff', '#ff4fd8']}
                        style={styles.gradientButton}
                      >
                        <Text style={styles.selectedText}>{type}</Text>
                      </LinearGradient>
                    ) : (
                      <Text style={styles.typeText}>{type}</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.sectionTitle}>Add Address</Text>

              <View style={styles.row}>
                <TextInput
                  placeholder="Apartment No."
                  style={[styles.input, { flex: 1, marginRight: 5 }]}
                  value={formData.apartment}
                  onChangeText={(text) =>
                    setFormData((prev) => ({ ...prev, apartment: text }))
                  }
                />
                <TextInput
                  placeholder="Building Name"
                  style={[styles.input, { flex: 1, marginLeft: 5 }]}
                  value={formData.building}
                  onChangeText={(text) =>
                    setFormData((prev) => ({ ...prev, building: text }))
                  }
                />
              </View>

              <TextInput
                placeholder="Street Name/Area"
                style={styles.input}
                value={formData.street}
                onChangeText={(text) =>
                  setFormData((prev) => ({ ...prev, street: text }))
                }
              />

              <View style={styles.row}>
                <TextInput
                  placeholder="City"
                  style={[styles.input, { flex: 1, marginRight: 5 }]}
                  value={formData.city}
                  onChangeText={(text) =>
                    setFormData((prev) => ({ ...prev, city: text }))
                  }
                />
                <TextInput
                  placeholder="Pin code"
                  style={[styles.input, { flex: 1, marginLeft: 5 }]}
                  value={formData.pincode}
                  onChangeText={(text) =>
                    setFormData((prev) => ({ ...prev, pincode: text }))
                  }
                />
              </View>

              <TextInput
                placeholder="State"
                style={styles.input}
                value={formData.state}
                onChangeText={(text) =>
                  setFormData((prev) => ({ ...prev, state: text }))
                }
              />

              <TouchableOpacity onPress={addNewAddress}>
                <LinearGradient colors={['#9b4fff', '#ff4fd8']} style={styles.addButton}>
                  <Text style={styles.addButtonText}>Save Address</Text>
                </LinearGradient>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        padding: 20,
        alignItems: 'center',
        marginTop: 10
    },
    headerText: {
        fontSize: 18,
        marginLeft: 10,
        fontWeight: '600',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        elevation: 4,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    cardTitle: {
        color: '#ff4fd8',
        fontWeight: 'bold',
        fontSize: 16,
    },
    cardBody: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cardText: {
        marginLeft: 8,
        color: '#333',
        flex: 1,
    },
    addButton: {
        margin: 20,
        borderRadius: 30,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: '#00000070',
    },
    modalContent: {
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 20,
    },
    closeButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 1,
        backgroundColor: '#fff',
        borderRadius: 15,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
    },
    closeButtonText: {
        color: '#333',
        fontSize: 22,
        lineHeight: 22,
    },
    sectionTitle: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 10,
    },
    typeSelector: {
        flexDirection: 'row',
        marginBottom: 20,
        justifyContent: 'space-between',
    },
    typeButton: {
        flex: 1,
        marginHorizontal: 4,
    },
    gradientButton: {
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: 'center',
    },
    selectedTypeButton: {
        borderRadius: 10,
        overflow: 'hidden',
    },
    selectedText: {
        color: '#fff',
        fontWeight: '600',
    },
    typeText: {
        textAlign: 'center',
        paddingVertical: 10,
        borderRadius: 10,
        backgroundColor: '#fff',
        color: '#333',
        fontWeight: '600',
    },
    input: {
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 10,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 10,
    },
});

export default MyAddressScreen;
