import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert, // ✅ Added this
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage

  from '@react-native-async-storage/async-storage';
const ContactUsScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [name, setName] = useState('');

  const [loading, setLoading] = useState(false);


  const createsupport = async () => {
    if (!email || !message || !mobileNumber) {
      Alert.alert('Validation Error', 'Please fill out all fields');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`http://10.0.2.2:3001/App/contactus/create-Support`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ Name: name, email, mobileNumber, message }), // ✅ Fixed body
      });

      const responseText = await response.text();
      const data = JSON.parse(responseText);

      if (data.message === 'contactus Created successfully') {
        Alert.alert('Success', 'Your message has been sent.');
        navigation.goBack();
      } else {
        Alert.alert('Error', data?.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Submission Error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        try {
          const mail = await AsyncStorage.getItem("Email");
          console.log("img==>", mail)
          const na = await AsyncStorage.getItem("Name");
          const mm = await AsyncStorage.getItem("MobileNumber");

          console.log("img==>", na)
          setName(na);
          setEmail(mail);
          setMobileNumber(mm)
        } catch (error) {
          console.error("❌ Error loading profile data:", error);
        }
      };

      fetchData();
    }, [])
  );


  return (
    <LinearGradient colors={['#1c92d2', '#f2fcfe']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView contentContainerStyle={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Icon name="menu-left" size={35} />
              </TouchableOpacity>
              <Text style={styles.headerText}>Contact Us</Text>
            </View>

            <TextInput
              placeholder="Name"
              placeholderTextColor="#999"
              style={styles.input}
              value={name}
              onChangeText={setName}
              keyboardType="email-address"
            />
            {/* Email Input */}
            <TextInput
              placeholder="Email"
              placeholderTextColor="#999"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            {/* Phone Number Input */}
            <TextInput
              placeholder="Phone Number"
              placeholderTextColor="#999"
              style={styles.input}
              value={mobileNumber}
              onChangeText={setMobileNumber}
              keyboardType="number-pad"
            />

            {/* Message Box */}
            <TextInput
              placeholder="How can we help you?"
              placeholderTextColor="#999"
              style={[styles.input, styles.textArea]}
              value={message}
              onChangeText={setMessage}
              multiline={true}
              numberOfLines={4}
            />

            {/* Submit Button */}
            <LinearGradient
              colors={['#9b4fff', '#ff4fd8']}
              style={styles.submitButton}
            >
              <TouchableOpacity onPress={createsupport}>
                <Text style={styles.submitText}>Submit</Text>
              </TouchableOpacity>
            </LinearGradient>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    justifyContent: 'flex-start',
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  headerText: {
    fontSize: 18,
    marginLeft: 10,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    color: '#000',
    marginBottom: 20,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: 'auto',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default ContactUsScreen;
