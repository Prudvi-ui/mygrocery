import React, { useEffect, useState, useContext } from 'react';
import {
  View,
  Text,
  Keyboard,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  TextInput,
} from 'react-native';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { enableScreens } from 'react-native-screens';
import LinearGradient from 'react-native-linear-gradient';
import { CartContext, CartProvider } from './Asserts/context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Splash from './Asserts/Screens/Splash';
import Add1 from './Asserts/Screens/Add1';
import Add2 from './Asserts/Screens/Add2';
import Add3 from './Asserts/Screens/Add3';
import LoginSignupScreen from './Asserts/Screens/Loginsingup';
import OTPScreen from './Asserts/Screens/otp';
import ResetPasswordScreen from './Asserts/Screens/resetpassword';
import Home from './Asserts/Screens/Home';
import SearchScreen from './Asserts/Screens/Products';
import CategoryScreen from './Asserts/Screens/Categories';
import FilterScreen from './Asserts/Screens/filter';
import Products from './Asserts/Screens/Products';
import CartScreen from './Asserts/Screens/Cart';
import ProductDetailScreen from './Asserts/Screens/Singleproduct';
import Notifications from './Asserts/Screens/Notifications';
import WishlistScreen from './Asserts/Screens/Wishlist';
import ProfileScreen from './Asserts/Screens/Profile';
import EditProfileScreen from './Asserts/Screens/Editprofile';
import PaymentScreen from './Asserts/Screens/Payment';
import MyAddressScreen from './Asserts/Screens/Myaddress';
// import TrackOrderScreen from './Asserts/Screens/Trackingorder';
import MyOrdersScreen from './Asserts/Screens/Orders';
import ContactUsScreen from './Asserts/Screens/Contactus';
import TermsAndConditionsScreen from './Asserts/Screens/TermsAndConditions';


enableScreens(); // Optional but improves performance

const navigationRef = createNavigationContainerRef();
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const GradientIcon = ({ name }) => (
  <LinearGradient
    colors={['#A86FF7', '#FF87C4', '#FFD68D']}
    style={styles.gradientIcon}
  >
    <Icon name={name} size={40} color="#fff" />
  </LinearGradient>
);

const TabStackNav = () => {
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const { cartCount, setCartCount } = useContext(CartContext);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  useEffect(() => {
    const unsubscribe = navigationRef.addListener('state', async () => {
      const stored = await AsyncStorage.getItem('Count');
      if (stored !== null) {
        setCartCount(parseInt(stored));
      }
    });
    return unsubscribe;
  }, []);

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarShowLabel: false,
        tabBarStyle: isKeyboardVisible
          ? { display: 'none' }
          : {
            height: 70,
            backgroundColor: 'white',
            borderRadius: 25,
            position: 'absolute',
            left: 10,
            right: 10,
            bottom: 15,
            elevation: 5,
            borderWidth: 1,
            borderColor: '#eee',
            paddingBottom: 10,
            margin: 10,
            width: "75%",
            alignContent: 'center',
            alignSelf: 'center',
            justifyContent: 'center',
            marginLeft: 50,
          },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
          top: 15,
        },
      }}
    >
      <Tab.Screen name="Home" component={Home} options={{
        headerShown: false, tabBarIcon: ({ focused }) => (
          <View style={styles.iconWrapper}>{focused ? <GradientIcon name="home-variant-outline" /> : <Icon name="home-variant-outline" size={32} color="#aaa" />}</View>)
      }} />

      <Tab.Screen name="CartScreen" component={CartScreen} options={{
        headerShown: false, tabBarIcon: ({ focused }) => (
          <View style={styles.iconWrapper}>
            {focused ? <GradientIcon name="cart-arrow-right" /> : <Icon name="cart-arrow-right" size={32} color="#aaa" />}
            {cartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartCount}</Text>
              </View>
            )}
          </View>)
      }} />

      <Tab.Screen name="WishlistScreen" component={WishlistScreen} options={{
        headerShown: false, tabBarIcon: ({ focused }) => (
          <View style={styles.iconWrapper}>{focused ? <GradientIcon name="heart-outline" /> : <Icon name="heart-outline" size={32} color="#aaa" />}</View>)
      }} />

      <Tab.Screen name="ProfileScreen" component={ProfileScreen} options={{
        headerShown: false, tabBarIcon: ({ focused }) => (
          <View style={styles.iconWrapper}>{focused ? <GradientIcon name="account-outline" /> : <Icon name="account-outline" size={32} color="#aaa" />}</View>)
      }} />
    </Tab.Navigator>
  );
};

// ------------------------ Main App ------------------------

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <CartProvider>
        <NavigationContainer ref={navigationRef}>
          <Stack.Navigator
            initialRouteName="Splash"
            screenOptions={{
              headerStyle: {
                backgroundColor: '#0D0D0D',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen name="Splash" component={Splash} options={{ headerShown: false }} />
            <Stack.Screen name="Add1" component={Add1} options={{ headerShown: false }} />
            <Stack.Screen name="Add2" component={Add2} options={{ headerShown: false }} />
            <Stack.Screen name="Add3" component={Add3} options={{ headerShown: false }} />
            <Stack.Screen name="LoginSignupScreen" component={LoginSignupScreen} options={{ headerShown: false }} />
            {/* <Stack.Screen name="OTPScreen" component={OTPScreen} options={{ headerShown: false }} /> */}
            <Stack.Screen name="ResetPasswordScreen" component={ResetPasswordScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
            <Stack.Screen name="Products" component={Products} options={{ headerShown: false }} />
            <Stack.Screen name="CategoryScreen" component={CategoryScreen} options={{ headerShown: false }} />
            <Stack.Screen name="FilterScreen" component={FilterScreen} options={{ headerShown: false }} />
            <Stack.Screen name="CartScreen" component={CartScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ProductDetailScreen" component={ProductDetailScreen} options={{ headerShown: false }} />
            <Stack.Screen name="PaymentScreen" component={PaymentScreen} options={{ headerShown: false }} />
            <Stack.Screen name="MyAddressScreen" component={MyAddressScreen} options={{ headerShown: false }} />
            <Stack.Screen name="MyOrdersScreen" component={MyOrdersScreen} options={{ headerShown: false }} />

            
            <Stack.Screen name="Notifications" component={Notifications} options={{ headerShown: false }} />
            <Stack.Screen name="WishlistScreen" component={WishlistScreen} options={{ headerShown: false }} />
            <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} options={{ headerShown: false }} />
            {/* <Stack.Screen name="TrackOrderScreen" component={TrackOrderScreen} options={{ headerShown: false }} /> */}
            <Stack.Screen name="ContactUsScreen" component={ContactUsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="TermsAndConditionsScreen" component={TermsAndConditionsScreen} options={{ headerShown: false }} />


            <Stack.Screen name="Main" component={TabStackNav} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gradientIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tabBar: {
    height: 70,
    backgroundColor: 'white',
    borderRadius: 25,
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 15,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#eee',
    paddingBottom: 10,
    margin: 10,
    width: '75%',
    alignContent: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    marginLeft: 50,
  },
  tabItem: {
    justifyContent: 'center',
    alignItems: 'center',
    top: 15,
  },
});