import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '../config';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFocusEffect } from '@react-navigation/native';

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false); // ✅ Inside the component
  const navigation = useNavigation();

useFocusEffect(
  React.useCallback(() => {
    fetchInvoices();
  }, [])
);


  const fetchInvoices = async () => {
    try {
      const response = await fetch(`${API_URL}/getInvoices.php`);
      const data = await response.json();
      if (Array.isArray(data)) {
        setInvoices(data);
      } else {
        console.error('Unexpected response:', data);
      }
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchInvoices();
    setRefreshing(false);
  };

  const downloadPDF = async (invoiceId) => {
    const pdfURL = `${API_URL}/generateInvoicePDF.php?invoice_id=${invoiceId}`;

    try {
      const supported = await Linking.canOpenURL(pdfURL);
      if (supported) {
        Linking.openURL(pdfURL);
      } else {
        Alert.alert('Error', 'PDF URL is not supported on this device.');
      }
    } catch (error) {
      console.error('Error opening PDF:', error);
      Alert.alert('Error', 'Failed to open PDF.');
    }
  };

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  if (isNaN(date)) return '';

  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};


  const renderItem = ({ item }) => (
    <View style={styles.invoiceCard}>
      <TouchableOpacity
        style={styles.invoiceLeft}
        onPress={() => navigation.navigate('InvoiceDetail', { invoiceId: item.id })}
      >
        <Text style={styles.invoiceNo}>{item.invoice_no}</Text>
        <Text style={styles.invoiceDate}>{formatDate(item.invoice_date)}</Text>
      </TouchableOpacity>

      <View style={styles.invoiceCenter}>
        <Text style={styles.projectName}>{item.project_name}</Text>
        <Text style={styles.companyName}>{item.from_company}</Text>
      </View>

      <TouchableOpacity onPress={() => downloadPDF(item.id)}>
        <Ionicons name="download-outline" size={24} color="#2d2d85" />
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2d2d85" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {invoices.length === 0 ? (
        <Text style={styles.noData}>No invoices found.</Text>
      ) : (
        <FlatList
          data={invoices}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          refreshing={refreshing}
          onRefresh={onRefresh} // ✅ Pull-to-refresh
        />
      )}

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddInvoice')}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default Invoices;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContainer: {
    padding: 12,
    paddingBottom: 80,
  },
  invoiceCard: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  invoiceLeft: {
    flex: 1,
  },
  invoiceNo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d2d85',
  },
  invoiceDate: {
    fontSize: 14,
    color: '#555',
  },
  invoiceCenter: {
    flex: 2,
    paddingLeft: 10,
  },
  projectName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  companyName: {
    fontSize: 14,
    color: '#666',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noData: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#888',
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#2d2d85',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
});
