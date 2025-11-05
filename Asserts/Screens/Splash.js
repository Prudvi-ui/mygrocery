import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Image, Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LinearGradient from 'react-native-linear-gradient'; // ✅ Import this

const Splash = ({ navigation }) => {
  const scaleValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const checkLoginStatus = async () => {
      const login = await AsyncStorage.getItem('RELOGIN');
      const parsedLogin = login ? JSON.parse(login) : null;

      // Animate the logo
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();

      // Navigate after 2 seconds based on login status
      setTimeout(() => {
        if (parsedLogin) {
          navigation.navigate('Main');
        } else {
          navigation.navigate('Add1');
        }
      }, 2000);
    };

    checkLoginStatus();
  }, [navigation]);

  return (
    <LinearGradient colors={['#f9f6ff', '#d6e8ff']} style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            transform: [{ scale: scaleValue }],
          },
        ]}>
        <Image
          source={require('../Images/Freelogo.png')}
          style={styles.logo}
        />
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    width: '90%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 350,
    height: 350,
    borderRadius: 250,
  },
});

export default Splash;
