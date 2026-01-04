import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../config';
import { AuthContext } from '../contexts/AuthContext';
import AppLogo from '../assets/icon.png';

const LoginScreen = ({ navigation }) => {
  const { setUser } = useContext(AuthContext);

  const [emailOrMobile, setEmailOrMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
const messages = ["DreamBuilderz", "Trust", "Quality", "Loyal"];

const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
  }, 5000); // 5000ms = 5 seconds

  return () => clearInterval(interval); // cleanup on unmount
}, []);

  const handleLogin = async () => {
    if (!emailOrMobile || !password) {
      setErrorMsg('Please enter email/mobile and password');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch(`${API_URL}login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailOrMobile, password }),
      });

      const data = await response.json();
      setLoading(false);

      if (data?.success && data?.user) {
        const safeUser = {
          id: data.user.id?.toString() || '',
          name: data.user.name || '',
          email: data.user.email || '',
          pic: data.user.pic || '',
          account_type_id: data.user.account_type_id?.toString() || '',
          designation_id: data.user.designation_id?.toString() || '',
        };

        await AsyncStorage.setItem('user', JSON.stringify(safeUser));
        setUser(safeUser);

        navigation.replace('Main', { screen: 'Dashboard' });
      } else {
        setErrorMsg(data.message || 'Login failed');
      }
    } catch (error) {
      setLoading(false);
      console.error('Login Error:', error);
      setErrorMsg('Unable to connect. Check server/network.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <View style={styles.card}>
        <Image source={AppLogo} style={styles.logo} resizeMode="contain" />

<Text style={styles.title}>{messages[currentMessageIndex]}</Text>

        <TextInput
          style={styles.input}
          placeholder="Email or Mobile"
          placeholderTextColor="#888"
          value={emailOrMobile}
          onChangeText={setEmailOrMobile}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Login</Text>}
        </TouchableOpacity>

        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecbf4c', // background color
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    alignItems: 'center',
  },

  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
    borderRadius: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#3d1e00',
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  button: {
    width: '100%',
    backgroundColor: '#3d1e00',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  errorText: {
    color: 'red',
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },
});

export default LoginScreen;
