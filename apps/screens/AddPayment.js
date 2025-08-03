// screens/AddPayment.js
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const AddPayment = () => {
  const [form, setForm] = useState({
    invoice_id: '',
    amount_paid: '',
    payment_date: '',
    payment_mode: '',
    remarks: ''
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = () => {
    console.log('Payment History Submitted:', form);
    Alert.alert('Submitted', 'Payment added successfully');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Payment History</Text>

      <TextInput style={styles.input} placeholder="Invoice ID" keyboardType="numeric" onChangeText={text => handleChange('invoice_id', text)} />
      <TextInput style={styles.input} placeholder="Amount Paid" keyboardType="numeric" onChangeText={text => handleChange('amount_paid', text)} />
      <TextInput style={styles.input} placeholder="Payment Date (YYYY-MM-DD)" onChangeText={text => handleChange('payment_date', text)} />
      <TextInput style={styles.input} placeholder="Payment Mode (e.g. UPI, Cash)" onChangeText={text => handleChange('payment_mode', text)} />
      <TextInput style={styles.input} placeholder="Remarks" onChangeText={text => handleChange('remarks', text)} />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2d2d85',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#8ab81b',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddPayment;
