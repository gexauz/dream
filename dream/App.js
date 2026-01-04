import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Platform, StatusBar, Text } from 'react-native';
import Constants from 'expo-constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import LoginScreen from './screens/LoginScreen';
import RootNavigator from './navigation/RootNavigator';
import { AuthContext } from './contexts/AuthContext';
import AnimatedLottie from './components/AnimatedLottie';

export default function App() {
  const [user, setUser] = useState(null);
  const [checkingLogin, setCheckingLogin] = useState(true);
  const [storageError, setStorageError] = useState(null);

  // Load user from AsyncStorage on app start
  useEffect(() => {
    const loadUser = async () => {
      try {
        const stored = await AsyncStorage.getItem('user');
        if (stored) {
          try {
            const parsed = JSON.parse(stored); // Safe parse
            setUser(parsed);
          } catch (parseError) {
            console.warn('Invalid user in AsyncStorage, clearing...', parseError);
            await AsyncStorage.removeItem('user');
            setUser(null);
          }
        }
      } catch (e) {
        console.error('Error loading user from storage:', e);
        setStorageError(e);
      } finally {
        setCheckingLogin(false);
      }
    };
    loadUser();
  }, []);

  // Centralized logout
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('user');
    } catch (e) {
      console.warn('Error clearing storage on logout:', e);
    }
    setUser(null);
  };

  // Show loading screen
  if (checkingLogin) {
    return (
      <View style={styles.loader}>
        <AnimatedLottie width={200} height={200} loop />
      </View>
    );
  }

  // Show error if storage failed
  if (storageError) {
    return (
      <View style={styles.loader}>
        <Text style={{ color: 'red', fontSize: 16 }}>
          Failed to load user data. Restart the app.
        </Text>
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout: handleLogout }}>
  {user ? (
    <SafeAreaProvider>
      <NavigationContainer>
        <SafeAreaView style={{ flex: 1, backgroundColor: '#ecbf4c' }} edges={['top']}>
          <StatusBar barStyle="dark-content" backgroundColor="#ecbf4c" translucent={false} />
          <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <RootNavigator />
          </View>
        </SafeAreaView>
      </NavigationContainer>
    </SafeAreaProvider>
  ) : (
    <LoginScreen />
  )}
</AuthContext.Provider>

  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ecbf4c' },
  content: { flex: 1, backgroundColor: '#fff' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ecbf4c' },
});

