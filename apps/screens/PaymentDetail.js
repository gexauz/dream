import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '../config';

const formatDisplayDate = (dateStr) => {
  const date = new Date(dateStr);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

const PaymentDetail = ({ route }) => {
  const navigation = useNavigation();
  const { payment } = route.params;
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    navigation.setOptions({ title: 'Payment Detail' });

    fetch(`${API_URL}/getPaymentDetail.php?id=${payment.id}`)
      .then(res => res.json())
      .then(json => {
        if (json.status === 'success') {
          setDetails(json.payment);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
  if (!details) return <Text style={styles.center}>Payment not found</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>💳 Payment Information</Text>

      <View style={styles.card}>
        <TouchableOpacity
          style={styles.invoiceTouch}
          onPress={() => navigation.navigate('InvoiceDetail', { invoiceId: details.invoice_id })}
        >
          <Text style={styles.label}>Invoice No</Text>
          <Text style={[styles.value, styles.link]}>{details.invoice_no}</Text>
        </TouchableOpacity>

        <Detail label="Amount" value={`₹${parseFloat(details.amount_paid).toFixed(2)}`} />
        <Detail label="Date" value={formatDisplayDate(details.payment_date)} />
        <Detail label="Payment Mode" value={details.payment_mode} />
        <Detail label="Transaction ID" value={details.transaction_id || '-'} />
        <Detail label="Remarks" value={details.remarks || '-'} />
      </View>
    </ScrollView>
  );
};

const Detail = ({ label, value }) => (
  <View style={styles.detailRow}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

export default PaymentDetail;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f1f4f8',
    flexGrow: 1,
  },
  center: {
    marginTop: 50,
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d2d85',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  invoiceTouch: {
    marginBottom: 16,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
    paddingBottom: 8,
  },
  detailRow: {
    marginBottom: 16,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
    paddingBottom: 8,
  },
  label: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
    marginBottom: 2,
  },
  value: {
    fontSize: 15,
    color: '#333',
    fontWeight: 'bold',
  },
  link: {
    color: '#2d2d85',
    textDecorationLine: 'underline',
  },
});
