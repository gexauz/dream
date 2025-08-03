// [Add missing imports if not already included]
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { API_URL } from '../config';

const AddInvoice = () => {
  const [fromCompanyOpen, setFromCompanyOpen] = useState(false);
  const [toCompanyOpen, setToCompanyOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(false);

  const [fromCompany, setFromCompany] = useState(null);
  const [toCompany, setToCompany] = useState(null);
  const [projectId, setProjectId] = useState(null);

  const [fromCompanyOptions, setFromCompanyOptions] = useState([]);
  const [toCompanyOptions, setToCompanyOptions] = useState([]);
  const [projectOptions, setProjectOptions] = useState([]);

  const [invoiceDate, setInvoiceDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dueDate, setDueDate] = useState(new Date());
  const [showDueDatePicker, setShowDueDatePicker] = useState(false);

  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState('');
  const [description, setDescription] = useState('');
  const [itemQty, setItemQty] = useState('');
  const [itemPrice, setItemPrice] = useState('');

 
  useEffect(() => {
    fetch(`${API_URL}/getCompaniesInvoice.php`)
      .then(res => res.json())
      .then(data => {
        if (data.users_company_list) {
          setFromCompanyOptions(data.users_company_list);
        }
        if (data.company_list) {
          setToCompanyOptions(data.company_list);
        }
      })
      .catch(err => console.error('Fetch error:', err));
  }, []);

  useEffect(() => {
    if (toCompany) {
      fetch(`${API_URL}/getProjectsByCompany.php?to_company_id=${toCompany}`)
        .then(res => res.json())
        .then(data => setProjectOptions(data))
        .catch(err => console.error('Project fetch error:', err));
    }
  }, [toCompany]);

  const addItem = () => {
    if (!itemName || !itemQty || !itemPrice) {
      Alert.alert('Error', 'Please enter all item fields');
      return;
    }
    const newItem = {
      item_name: itemName,
      description,
      quantity: parseInt(itemQty),
      unit_price: parseFloat(itemPrice),
      total_price: parseInt(itemQty) * parseFloat(itemPrice),
    };
    setItems([...items, newItem]);
    setItemName('');
    setDescription('');
    setItemQty('');
    setItemPrice('');
  };

  const handleSubmit = () => {
    if (!fromCompany || !toCompany || !invoiceDate || items.length === 0) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const subTotal = items.reduce((sum, item) => sum + item.total_price, 0);
    const tax = subTotal * 0.18;
    const totalAmount = subTotal + tax;

    const formData = {
      from_company: fromCompany,
      to_company: toCompany,
      project_id: projectId,
      invoice_date: invoiceDate.toISOString().split('T')[0],
      due_date: dueDate.toISOString().split('T')[0],
      sub_total: subTotal,
      tax: tax,
      total_amount: totalAmount,
      items: items,
    };

    fetch(`${API_URL}/addInvoice.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
      .then(res => res.json())
      .then(result => {
        if (result.success) {
          Alert.alert('Success', 'Invoice created');
          setItems([]);
        } else {
          Alert.alert('Error', result.message || 'Failed to create invoice');
        }
      })
      .catch(err => {
        console.error(err);
        Alert.alert('Error', 'Something went wrong');
      });
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
    <FlatList
  data={items}
  keyExtractor={(item, index) => index.toString()}
  ListHeaderComponent={
    <>
       <Text style={styles.label}>From Company</Text>
        <DropDownPicker
          open={fromCompanyOpen}
          value={fromCompany}
          items={fromCompanyOptions}
          setOpen={setFromCompanyOpen}
          setValue={setFromCompany}
          setItems={setFromCompanyOptions}
          placeholder="Select From Company"
          style={styles.dropdown}
          zIndex={3000}
          zIndexInverse={1000}
        />

       <DropDownPicker
  open={toCompanyOpen}
  value={toCompany}
  items={toCompanyOptions}
  setOpen={setToCompanyOpen}
  setValue={setToCompany}
  setItems={setToCompanyOptions}
  placeholder="Select To Company"
  style={styles.dropdown}
  dropDownContainerStyle={{ maxHeight: 200 }}  // Increase height
  listMode="SCROLLVIEW"                        // Enables scrolling
  zIndex={2000}
  zIndexInverse={1000}
/>


        <Text style={styles.label}>Project</Text>
        <DropDownPicker
          open={projectOpen}
          value={projectId}
          items={projectOptions}
          setOpen={setProjectOpen}
          setValue={setProjectId}
          setItems={setProjectOptions}
          placeholder="Select Project"
          style={styles.dropdown}
          zIndex={1000}
          zIndexInverse={3000}
        />

      <Text style={styles.label}>Invoice Date</Text>
      <TouchableOpacity onPress={() => setShowDatePicker(true)}>
        <TextInput
          style={styles.input}
          value={invoiceDate.toISOString().split('T')[0]}
          editable={false}
        />
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={invoiceDate}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setInvoiceDate(selectedDate);
          }}
        />
      )}

      <Text style={styles.label}>Due Date</Text>
      <TouchableOpacity onPress={() => setShowDueDatePicker(true)}>
        <TextInput
          style={styles.input}
          value={dueDate.toISOString().split('T')[0]}
          editable={false}
        />
      </TouchableOpacity>

      {showDueDatePicker && (
        <DateTimePicker
          value={dueDate}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDueDatePicker(false);
            if (selectedDate) setDueDate(selectedDate);
          }}
        />
      )}

      <Text style={styles.label}>Add Item</Text>
      <TextInput
          style={styles.input}
          placeholder="Item Name"
          value={itemName}
          onChangeText={setItemName}
        />
        <TextInput
          style={styles.input}
          placeholder="Description (optional)"
          value={description}
          onChangeText={setDescription}
        />
        <TextInput
          style={styles.input}
          placeholder="Quantity"
          keyboardType="numeric"
          value={itemQty}
          onChangeText={setItemQty}
        />
        <TextInput
          style={styles.input}
          placeholder="Unit Price"
          keyboardType="numeric"
          value={itemPrice}
          onChangeText={setItemPrice}
        />
      <TouchableOpacity onPress={addItem} style={styles.addButton}>
        <Text style={styles.addButtonText}>
          <Ionicons name="add" size={18} /> Add Item
        </Text>
      </TouchableOpacity>

      <Text style={styles.label}>Invoice Items</Text>
    </>
  }
  renderItem={({ item, index }) => (
    <View key={index} style={styles.itemRow}>
      <View style={{ flex: 1 }}>
        <Text>
          {item.item_name} - {item.quantity} x ₹{item.unit_price} = ₹{item.total_price}
        </Text>
        {item.description ? (
          <Text style={{ fontStyle: 'italic' }}>{item.description}</Text>
        ) : null}
      </View>
      <TouchableOpacity onPress={() => {
        const updatedItems = items.filter((_, i) => i !== index);
        setItems(updatedItems);
      }}>
        <Ionicons name="trash-outline" size={22} color="red" />
      </TouchableOpacity>
    </View>
  )}
  ListFooterComponent={
    <TouchableOpacity onPress={handleSubmit} style={styles.submitButton}>
      <Text style={styles.submitButtonText}>Submit Invoice</Text>
    </TouchableOpacity>
  }
/>

    </KeyboardAvoidingView>
  );
};

export default AddInvoice;

const styles = StyleSheet.create({
  container: { padding: 15 , margin:10},
  label: { fontWeight: 'bold', marginTop: 15 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    padding: 10,
    marginTop: 5,
  },
  dropdown: { marginTop: 5 },
  addButton: {
    backgroundColor: '#8ab81b',
    padding: 10,
    marginVertical: 10,
    alignItems: 'center',
    borderRadius: 5,
  },
  addButtonText: { color: '#fff', fontWeight: 'bold' },
  itemBox: {
    padding: 10,
    backgroundColor: '#eee',
    borderRadius: 5,
    marginVertical: 5,
  },
  itemRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: 10,
  backgroundColor: '#eee',
  borderRadius: 5,
  marginVertical: 5,
}
,
  submitButton: {
    backgroundColor: '#2d2d85',
    padding: 15,
    marginBottom: 100,
    alignItems: 'center',
    borderRadius: 5,
  },
  submitButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
