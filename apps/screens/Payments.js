import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { API_URL } from '../config';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const formatDisplayDate = (dateStr) => {
  const date = new Date(dateStr);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

const Payments = () => {
  const navigation = useNavigation();

  const [payments, setPayments] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  useEffect(() => {
    fetchPayments();
  }, []);

  useEffect(() => {
    if (fromDate && toDate) {
      const from = new Date(fromDate).setHours(0, 0, 0, 0);
      const to = new Date(toDate).setHours(23, 59, 59, 999);
      const result = payments.filter(p => {
        const paymentTime = new Date(p.payment_date).getTime();
        return paymentTime >= from && paymentTime <= to;
      });
      setFiltered(result);
    } else {
      setFiltered(payments);
    }
  }, [fromDate, toDate, payments]);

  const fetchPayments = async () => {
    try {
      const res = await fetch(`${API_URL}/getPayments.php`);
      const json = await res.json();
      if (json.status === 'success') {
        setPayments(json.payments || []);
        setFiltered(json.payments || []);
      }
    } catch (error) {
      console.error('Error fetching payments:', error);
    }
  };

  return (
    <View style={styles.container}>
      {/* From and To Date Pickers */}
      <View style={styles.dateFilterRow}>
        <TouchableOpacity style={styles.dateBtn} onPress={() => setShowFromPicker(true)}>
          <Ionicons name="calendar-outline" size={18} color="#2d2d85" />
          <Text style={styles.dateText}>{fromDate ? formatDisplayDate(fromDate) : 'From'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.dateBtn} onPress={() => setShowToPicker(true)}>
          <Ionicons name="calendar-outline" size={18} color="#2d2d85" />
          <Text style={styles.dateText}>{toDate ? formatDisplayDate(toDate) : 'To'}</Text>
        </TouchableOpacity>
      </View>

      {showFromPicker && (
        <DateTimePicker
          value={fromDate ? new Date(fromDate) : new Date()}
          mode="date"
          display="default"
          onChange={(e, selectedDate) => {
            setShowFromPicker(false);
            if (selectedDate) setFromDate(selectedDate.toISOString());
          }}
        />
      )}
      {showToPicker && (
        <DateTimePicker
          value={toDate ? new Date(toDate) : new Date()}
          mode="date"
          display="default"
          onChange={(e, selectedDate) => {
            setShowToPicker(false);
            if (selectedDate) setToDate(selectedDate.toISOString());
          }}
        />
      )}

      <ScrollView horizontal>
        <View style={{ minWidth: 360, width: '100%' }}>
          {/* Header Row */}
          <View style={styles.headerRow}>
            <Text style={styles.cellSmall}>#</Text>
            <Text style={styles.cell}>Invoice</Text>
            <Text style={styles.cell}>Amount</Text>
            <Text style={styles.cell}>Date</Text>
          </View>

          {/* Data Rows */}
          {filtered.length === 0 ? (
            <Text style={styles.emptyText}>No payments found.</Text>
          ) : (
            filtered.map((payment, index) => (
              <TouchableOpacity
                key={payment.id || index}
                style={styles.dataRow}
                onPress={() => navigation.navigate('PaymentDetail', { payment })}
              >
                <Text style={styles.cellSmall}>{index + 1}</Text>
                <Text style={styles.cell}>{payment.invoice_no}</Text>
                <Text style={styles.cell}>₹{parseFloat(payment.amount_paid).toFixed(2)}</Text>
                <Text style={styles.cell}>{formatDisplayDate(payment.payment_date)}</Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default Payments;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f4f8',
    padding: 12,
  },

  dateFilterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 5,
    marginBottom: 8,
  },

  dateBtn: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#2d2d85',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },

  dateText: {
    fontSize: 14,
    color: '#2d2d85',
    fontWeight: 'bold',
  },

  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#f2f2f2ff',
   
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 6,
  },

  cell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    color: '#fff',
  },

  cellSmall: {
    flex: 0.6,
    textAlign: 'center',
    fontSize: 13,
    color: '#fff',
  },

  dataRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginVertical: 6,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },

  cell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 13,
    color: '#333',
  },

  cellSmall: {
    flex: 0.6,
    textAlign: 'center',
    fontSize: 13,
    color: '#333',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#aaa',
    fontSize: 15,
    fontStyle: 'italic',
  },
});
