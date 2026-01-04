import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { API_URL } from '../config'; // adjust path as needed

export default function DescriptionsTab() {
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState('');
  const [value, setValue] = useState('');
  const [label, setLabel] = useState('');
  const [descriptions, setDescriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterCategoryId, setFilterCategoryId] = useState('');

  const fetchDescriptions = () => {
    setLoading(true);
    fetch(`${API_URL}getAllDescriptions.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success) setDescriptions(json.descriptions);
      })
      .finally(() => setLoading(false));
  };

  const fetchCategories = () => {
    fetch(`${API_URL}getCategories.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success) setCategories(json.categories);
      });
  };

  useEffect(() => {
    fetchCategories();
    fetchDescriptions();
  }, []);

  const addDescription = () => {
    if (!categoryId || !value.trim() || !label.trim())
      return Alert.alert('Validation', 'Fill all fields');
    setLoading(true);
    fetch(`${API_URL}addDescription.php`, {
      method: 'POST',
      body: JSON.stringify({ category_id: categoryId, value, label }),
      headers: { 'Content-Type': 'application/json' },
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setValue('');
          setLabel('');
          Alert.alert('Success', 'Description added');
          fetchDescriptions();
        } else {
          Alert.alert('Error', json.message);
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.tabContainer}>
      <Text style={styles.label}>Category</Text>
      <View style={styles.dropdown}>
        <Picker selectedValue={categoryId} onValueChange={setCategoryId}>
          <Picker.Item label="Select" value="" />
          {categories.map(c => (
            <Picker.Item key={c.id} label={c.name} value={c.id} />
          ))}
        </Picker>
      </View>

      <TextInput
        placeholder="Value"
        value={value}
        onChangeText={setValue}
        style={styles.input}
        placeholderTextColor="#382111"
      />
      <TextInput
        placeholder="Label"
        value={label}
        onChangeText={setLabel}
        style={styles.input}
        placeholderTextColor="#382111"
      />

      <TouchableOpacity style={styles.addButton} onPress={addDescription} disabled={loading}>
        {loading ? <ActivityIndicator color="#382111" /> : <Text style={styles.addButtonText}>Add Description</Text>}
      </TouchableOpacity>

      <Text style={[styles.label, { marginTop: 20 }]}>Filter by Category</Text>
      <View style={styles.dropdown}>
        <Picker selectedValue={filterCategoryId} onValueChange={setFilterCategoryId}>
          <Picker.Item label="All" value="" />
          {categories.map(c => (
            <Picker.Item key={c.id} label={c.name} value={c.id} />
          ))}
        </Picker>
      </View>

      <FlatList
        data={
          filterCategoryId
            ? descriptions.filter(d => d.category_id === filterCategoryId)
            : descriptions
        }
        keyExtractor={(item, i) => (item.id ? item.id.toString() : `${item.category_id}_${i}`)}
        ListHeaderComponent={() => (
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderText, { flex: 1 }]}>Category</Text>
            <Text style={[styles.tableHeaderText, { flex: 1 }]}>Value</Text>
          </View>
        )}
        renderItem={({ item }) => {
          const categoryName = categories.find(c => c.id === item.category_id)?.name || '';
          return (
            <View style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 1 }]}>{categoryName}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{item.value}</Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    padding: 10,
    backgroundColor: '#382111', // DreamBuilderz dark background
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#f8cb55',
    borderRadius: 8,
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#fff',
    color: '#382111',
  },
  addButton: {
    backgroundColor: '#f8cb55',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  addButtonText: {
    color: '#382111',
    fontWeight: 'bold',
    fontSize: 16,
  },
  label: {
    fontWeight: '600',
    fontSize: 12,
    color: '#f8cb55',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#f8cb55',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f8cb55',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  tableHeaderText: {
    fontWeight: '700',
    fontSize: 13,
    color: '#382111',
  },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f8cb55',
  },
  tableCell: {
    fontSize: 12,
    color: '#382111',
  },
});
