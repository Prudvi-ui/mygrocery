import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginSignupScreen({ navigation }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phno, setPhno] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSelectImage = () => {
    Alert.alert('Select Image', 'Choose an option', [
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
    ]);
  };

  const getServerUrl = () => {
    return Platform.OS === 'android' ? 'http://10.0.2.2:3001' : 'http://localhost:3001';
  };

  const handleSignup = async () => {
    if (!name || !email || !phno || !password || !confirmPassword || !imageUri) {
      Alert.alert('Validation Error', 'Please fill all fields and upload an image');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('firstName', name);
      formData.append('email', email);
      formData.append('mobileNumber', phno);
      formData.append('password', password);
      formData.append('pinCode', pinCode);

      const filename = imageUri.split('/').pop();
      const match = /\.(\w+)$/.exec(filename ?? '');
      const type = match ? `image/${match[1]}` : `image/jpeg`;

      formData.append('profilePicture', {
        uri: imageUri,
        name: filename,
        type,
      });

      const response = await fetch(`${getServerUrl()}/App/customers/register`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const responseText = await response.text();
      console.log('Register response:', responseText);
      const data = JSON.parse(responseText);

      if (data.message === 'customer added successfully') {
        Alert.alert('Success', 'Registration Successful!');
        setIsLogin(true);
      } else {
        Alert.alert('Error', data?.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'Something went wrong during registration');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Validation Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${getServerUrl()}/App/customers/login`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const responseText = await response.text();
      console.log('Login response:', responseText);
      const data = JSON.parse(responseText);

      if (data.message === 'Login successful') {
        await AsyncStorage.setItem('RELOGIN', JSON.stringify(true));
        await AsyncStorage.setItem("id", data.customer._id)
        await AsyncStorage.setItem("Name", data.customer.firstName)
        await AsyncStorage.setItem("Email", data.customer.email)
        await AsyncStorage.setItem("MobileNumber", data.customer.mobileNumber)
        await AsyncStorage.setItem("Image", data.customer.profilePicture)
        await AsyncStorage.setItem("postalcode", data.customer.pinCode)


        navigation.navigate('Main');
      } else {
        Alert.alert('Error', data?.message || 'Login failed');
      }
    } catch (error) {
      console.error('Login Error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
          <Image source={require('../Images/Freelogo.png')} style={styles.logo} resizeMode="contain" />

          <View style={styles.tabContainer}>
            <TouchableOpacity onPress={() => setIsLogin(true)}>
              <Text style={[styles.tabText, isLogin && styles.activeTab]}>Log in</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsLogin(false)}>
              <Text style={[styles.tabText, !isLogin && styles.activeTab]}>Sign up</Text>
            </TouchableOpacity>
          </View>

          {!isLogin && (
            <TouchableOpacity onPress={handleSelectImage}>
              <View style={styles.imageContainer}>
                <Image
                  style={styles.image}
                  source={imageUri ? { uri: imageUri } : require('../Images/account.png')}
                />
                <TouchableOpacity style={styles.editIconContainer} onPress={handleSelectImage}>
                  <Icon name="lead-pencil" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}

          {!isLogin && (
            <TextInput
              placeholder="Name"
              placeholderTextColor="#999"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
          )}
          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
          {!isLogin && (
            <TextInput
              placeholder="Phone Number"
              placeholderTextColor="#999"
              style={styles.input}
              keyboardType="phone-pad"
              value={phno}
              onChangeText={setPhno}
            />
          )}
          {!isLogin && (
            <TextInput
              placeholder="Postal Code"
              placeholderTextColor="#999"
              style={styles.input}
              value={pinCode}
              onChangeText={setPinCode}
            />
          )}
          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Password"
              placeholderTextColor="#999"
              secureTextEntry={!showPassword}
              style={styles.passwordInput}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Icon name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color="#888" />
            </TouchableOpacity>
          </View>

          {!isLogin && (
            <View style={styles.passwordContainer}>
              <TextInput
                placeholder="Confirm Password"
                placeholderTextColor="#999"
                secureTextEntry={!showConfirmPassword}
                style={styles.passwordInput}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                <Icon
                  name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#888"
                />
              </TouchableOpacity>
            </View>
          )}

          {isLogin && (
            <TouchableOpacity
              style={styles.forgotPassword}
              onPress={() => navigation.navigate('ResetPasswordScreen')}
            >
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          )}
          {/* onPress={isLogin ? handleLogin : handleSignup} */}
          <TouchableOpacity onPress={() => navigation.navigate("Main")}>
            <LinearGradient
              colors={['#fcb0f2', '#a18cd1']}
              style={styles.button}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.buttonText}>{isLogin ? 'Log in' : 'Sign up'}</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* ✅ Loading Modal */}
          {loading && (
            <Modal transparent={true} animationType="fade">
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color="#a18cd1" />
                <Text style={styles.loadingText}>Please wait...</Text>
              </View>
            </Modal>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    backgroundColor: '#e5d4ff',
  },
  logo: {
    width: 240,
    height: 240,
    alignSelf: 'center',
    marginBottom: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 40,
  },
  tabText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '600',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#c86dd7',
    color: '#000',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    height: 50,
    width: '100%',
    marginBottom: 15,
  },
  passwordContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    width: '100%',
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
  },
  forgotPassword: {
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  forgotText: {
    color: '#4b4b4b',
    textDecorationLine: 'underline',
  },
  button: {
    marginTop: 25,
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  editIconContainer: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#00000088',
    borderRadius: 20,
    padding: 5,
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  image: {
    width: 200,
    height: 150,
    resizeMode: 'contain',
    borderRadius: 10,
  },
  loadingOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
});
