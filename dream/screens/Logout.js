import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions, useNavigation } from '@react-navigation/native';

const Logout = () => {
  const navigation = useNavigation();

 useEffect(() => {
  const performLogout = async () => {
    try {
      await AsyncStorage.removeItem('user'); // clear user session
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        })
      );
    } catch (error) {
      console.error('Logout error:', error);
    }
  };
  performLogout();
}, []);


  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#8ab81b" />
      <Text style={styles.text}>Logging out...</Text>
    </View>
  );
};

export default Logout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    marginTop: 10,
    fontSize: 16,
    color: '#2d2d85',
    fontWeight: '500',
  },
});
