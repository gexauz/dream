import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { API_URL } from '../config';
import { Linking } from 'react-native';

const InvoiceDetail = ({ route }) => {
  const navigation = useNavigation(); // ✅ fix

  const { invoiceId } = route.params;
  const [invoice, setInvoice] = useState(null);
  const [items, setItems] = useState([]);
  const [payments, setPayments] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [remarks, setRemarks] = useState('');
  const [paymentDate, setPaymentDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const formatDate = (rawDate) => {
    const date = new Date(rawDate);
    if (isNaN(date)) return rawDate; // fallback if invalid
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options); // e.g., 02 Aug 2025
  };


  const downloadPDF = async (invoiceId) => {
    const pdfURL = `${API_URL}/generateInvoiceAndPaymentsPDF.php?invoice_id=${invoiceId}`;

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
  const totalPaid = payments.reduce((sum, p) => sum + parseFloat(p.amount), 0);
  const balanceDue = invoice ? (parseFloat(invoice.total) - totalPaid) : 0;
  useFocusEffect(
    useCallback(() => {
      loadInvoiceDetails();
    }, [invoiceId])
  );
  const loadInvoiceDetails = async () => {
    try {
      const response = await fetch(`${API_URL}/getInvoiceDetail.php?id=${invoiceId}`);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        setInvoice(data.invoice);
        setItems(data.items || []);
        setPayments(data.payments || []);
      } else {
        Alert.alert('Error', data.message || 'Unable to load invoice details');
      }

    } catch (error) {
      console.error('Load Invoice Error:', error);
      Alert.alert('Error', 'An error occurred while loading invoice');
    }
  };
  const handleAddPayment = async () => {
    if (!amount || !paymentMode || !paymentDate) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const numericAmount = parseFloat(amount);
    if (numericAmount > balanceDue) {
      Alert.alert('Error', 'Amount cannot be greater than balance due');
      return;
    }
    const formData = new FormData();
    formData.append('invoice_id', invoiceId);
    formData.append('amount', amount);
    formData.append('payment_mode', paymentMode);
    formData.append('transaction_id', transactionId);
    formData.append('remarks', remarks);
    formData.append('payment_date', paymentDate.toISOString().split('T')[0]);

    try {
      const response = await fetch(`${API_URL}/addPayment.php`, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      console.log(data);

      if (data.success) {
        Alert.alert('Success', 'Payment added successfully');
        setModalVisible(false);
        setAmount('');
        setPaymentMode('');
        setTransactionId('');
        setRemarks('');
        setPaymentDate(new Date());
        loadInvoiceDetails(); // Refresh after payment
      } else {
        Alert.alert('Error', 'Failed to add payment');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'An error occurred while saving payment');
    }
  };

  return (
    <ScrollView style={styles.container}>
      {invoice && (
        <View>
          <Text style={styles.heading}>Invoice Detail</Text>

          <View style={styles.rowGroup}>
            <Text style={styles.labelFlex}> {invoice.invoice_no}</Text>


          </View>

          <View style={styles.rowGroup}>
            <Text style={styles.labelFlex}>Invoice Date: {formatDate(invoice.invoice_date)}</Text>
            <Text style={styles.labelFlex}>Due Date: {formatDate(invoice.due_date)}</Text>
          </View>

          <View style={styles.fourColumnRow}>
            <Text style={styles.labelFlex}>Subtotal: ₹{invoice.sub_total}</Text>
            <Text style={styles.labelFlex}>Tax: ₹{invoice.tax}</Text>
            <Text style={styles.labelFlex}>Total: ₹{invoice.total}</Text>
            <Text style={styles.labelFlex}>Balance Due: ₹{balanceDue.toFixed(2)}</Text>
          </View>


          <View style={styles.rowGroup}>
            <View style={styles.halfBox}>
              <Text style={styles.label}>Created At:</Text>
              <Text style={styles.value}>{formatDate(invoice.created_at)}</Text>
            </View>
            <View style={styles.halfBox}>
              <Text style={styles.label}>Updated At:</Text>
              <Text style={styles.value}>{formatDate(invoice.updated_at)}</Text>
            </View>
          </View>


          {invoice.notes ? (
            <View style={styles.notesBox}>
              <Text style={styles.label}>Notes:</Text>
              <Text style={styles.notesText}>{invoice.notes}</Text>
            </View>
          ) : null}

          <Text style={styles.subHeading}>Companies & Project</Text>

          <View style={styles.rowGroup}>
            <View style={styles.colHalf}>
              <TouchableOpacity onPress={() => navigation.navigate('CompanyDetail', { id: invoice.to_company?.id })}>
                <Text style={styles.linkLabel}>
                  To Company: {invoice.to_company?.company_name || 'N/A'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.colHalf}>
              <Text style={styles.label}>
                From Company: {invoice.from_company?.company_name || 'N/A'}
              </Text>
            </View>
          </View>

          <View style={styles.rowGroup}>
            <View style={styles.colHalf}>
              <TouchableOpacity onPress={() => navigation.navigate('ClientDetails', { id: invoice.client_id })}>
                <Text style={styles.linkLabel}>
                  Client: {invoice.client_name || 'N/A'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.colHalf}>
              <TouchableOpacity onPress={() => navigation.navigate('ProjectDetail', { projectId: invoice.project_id })}>
                <Text style={styles.linkLabel}>
                  Project: {invoice.project_name || 'Untitled'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>



          {items.map((item, index) => (
            <View key={index} style={styles.itemBox}>
              {/* Single row with item name, qty, total */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 5 }}>
                <Text style={{ flex: 2 }}>{item.item_name}</Text>
                <Text style={{ flex: 1 }}>Qty: {item.quantity}</Text>
                <Text style={{ flex: 1, textAlign: 'right' }}>Total: ₹{item.total_price}</Text>
              </View>

              {/* Optional description below row */}
              {item.description ? (
                <Text style={styles.itemDesc}>{item.description}</Text>
              ) : null}
            </View>
          ))}


  
          ))}
          <View style={styles.tableContainer}>
            <View style={styles.tableHeader}>
              <Text style={styles.headerCell}>Date</Text>
              <Text style={styles.headerCell}>Amount</Text>
              <Text style={styles.headerCell}>Mode</Text>
            </View>


            {payments.map((pay, idx) => {
              const formattedDate = new Date(pay.payment_date).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              });

              return (
                <View key={idx} style={styles.tableRow}>
                  <Text style={styles.cell}>{formattedDate}</Text>
                  <Text style={styles.cell}>₹{pay.amount}</Text>
                  <Text style={styles.cell}>{pay.payment_mode}</Text>
                </View>
              );
            })}
          </View>

          <View style={styles.summaryBox}>
            <View style={styles.halfBox}>
              <Text style={styles.amountText}>₹{totalPaid.toFixed(2)}</Text>
              <Text style={styles.labelText}>Total Paid</Text>
            </View>
            <View style={styles.halfBox}>
              <Text style={styles.amountText}>₹{balanceDue.toFixed(2)}</Text>
              <Text style={styles.labelText}>Balance Due</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => downloadPDF(invoice.id)}>

            <Ionicons name="download-outline" size={24} color="#2d2d85" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addButton}>
            <Text style={styles.addButtonText}>+ Add Payment</Text>
          </TouchableOpacity>


        </View>
      )}

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Payment</Text>

            <TextInput
              placeholder="Amount"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
              style={styles.input}
            />

            <View style={styles.inputContainer}>
              <Picker
                selectedValue={paymentMode}
                onValueChange={(itemValue) => setPaymentMode(itemValue)}
                style={styles.picker}
              >
                <Picker.Item label="Select Payment Mode" value="" />
                <Picker.Item label="Cash" value="Cash" />
                <Picker.Item label="Bank Transfer" value="Bank" />
                <Picker.Item label="UPI" value="UPI" />
                <Picker.Item label="Cheque" value="Cheque" />
                <Picker.Item label="Other" value="Other" />
              </Picker>
            </View>



            <TextInput
              placeholder="Transaction ID (optional)"
              value={transactionId}
              onChangeText={setTransactionId}
              style={styles.input}
            />

            <TextInput
              placeholder="Remarks (optional)"
              value={remarks}
              onChangeText={setRemarks}
              style={styles.input}
            />

            <TouchableOpacity
              style={styles.input}
              onPress={() => setShowDatePicker(true)}
            >
              <Text>
                {paymentDate.toISOString().split('T')[0]}
              </Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={paymentDate}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false); // hide after selection
                  if (selectedDate) setPaymentDate(selectedDate);
                }}
              />
            )}


            <TouchableOpacity onPress={handleAddPayment} style={styles.saveButton}>
              <Text style={styles.saveButtonText}>Save Payment</Text>
            </TouchableOpacity>


          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  labelFlex: {
    flex: 1,
    fontSize: 14,
    fontWeight: 'bold',
  },
  rowGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },

  halfBox: {
    flex: 1,
  },

  label: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#555',
  },

  value: {
    fontSize: 14,
    color: '#000',
  }
  ,
  summaryBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#eef3f8',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginTop: 12,
  },
  fourColumnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginVertical: 10,
    gap: 8, // optional spacing between items (React Native 0.71+)
  },

  labelFlex: {
    flex: 1,
    fontSize: 14,
    color: '#2d2d85',
    fontWeight: 'bold',
  },

  halfBox: {
    width: '48%',
    alignItems: 'center',
  },

  amountText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d2d85',
  },

  labelText: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
  },

  tableContainer: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    overflow: 'hidden',
  },

  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#2d2d85',
    paddingVertical: 8,
  },

  headerCell: {
    flex: 1,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  tableRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#eee',
    paddingVertical: 8,
    backgroundColor: '#2d2d85',
  },

  cell: {
    flex: 1,
    textAlign: 'center',
    color: '#333',
  },

  rowGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  colHalf: {
    width: '48%',
  },

  labelFlex: {
    fontSize: 15,
    color: '#333',
    flex: 1,
  },

  notesBox: {
    marginTop: 8,
    backgroundColor: '#f7f7f7',
    padding: 10,
    borderRadius: 5,
  },

  notesText: {
    fontSize: 14,
    color: '#555',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  itemBox: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginVertical: 6,
  },
  itemName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  itemDesc: {
    fontStyle: 'italic',
    color: '#555',
  },
  paymentBox: {
    backgroundColor: '#f1f5f9',
    padding: 10,
    borderRadius: 8,
    marginVertical: 6,
  },
  addButton: {
    marginTop: 20,
    backgroundColor: '#2d2d85',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 16,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  saveButton: {
    backgroundColor: '#22c55e',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  cancelButton: {
    marginTop: 10,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#ccc',
  },
  cancelButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },

  tableHeader: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#2d2d85',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
  },
  colDate: {
    flex: 1.3,
    fontSize: 13,
    color: '#444',
  },
  colCustomer: {
    flex: 2,
    fontSize: 13,
    color: '#444',
  },
  colMode: {
    flex: 1.5,
    fontSize: 13,
    color: '#444',
  },
  colAmount: {
    flex: 1.2,
    fontSize: 13,
    color: '#444',
  },
  colStatus: {
    flex: 1,
  },
  statusBox: {
    backgroundColor: '#22c55e', // Tailwind's green-500
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});


export default InvoiceDetail;