// screens/AddCompany.js
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { API_URL } from '../config';

const AddCompany = ({ route, navigation }) => {
  const { client_id } = route.params;

  const [form, setForm] = useState({
    company_name: '',
    company_mobile: '',
    company_whatsapp: '',
    company_email: '',
    company_address: '',
    gst_number: '',
    website: '',
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch(`${API_URL}/AddCompany.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, client_id }),
      });

      const result = await response.json();

      if (result.success) {
        Alert.alert('Success', 'Company added successfully');
        navigation.goBack();
      } else {
        Alert.alert('Error', result.message || 'Failed to add company');
      }
    } catch (err) {
      console.error('AddCompany Error:', err);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add New Company</Text>

      <TextInput style={styles.input} placeholder="Company Name" onChangeText={text => handleChange('company_name', text)} />
      <TextInput style={styles.input} placeholder="Mobile" keyboardType="phone-pad" onChangeText={text => handleChange('company_mobile', text)} />
      <TextInput style={styles.input} placeholder="WhatsApp" keyboardType="phone-pad" onChangeText={text => handleChange('company_whatsapp', text)} />
      <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" onChangeText={text => handleChange('company_email', text)} />
      <TextInput style={styles.input} placeholder="Address" onChangeText={text => handleChange('company_address', text)} />
      <TextInput style={styles.input} placeholder="GST Number" onChangeText={text => handleChange('gst_number', text)} />
      <TextInput style={styles.input} placeholder="Website" onChangeText={text => handleChange('website', text)} />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddCompany;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: '700', color: '#2d2d85', marginBottom: 16 },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 12,
    borderRadius: 8, marginBottom: 12,
  },
  button: {
    backgroundColor: '#8ab81b', padding: 16,
    borderRadius: 8, alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
