import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, FlatList, TouchableOpacity, 
  ActivityIndicator, StyleSheet, Alert 
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { API_URL } from '../config';

export default function DesignationsTab() {
  const [designationName, setDesignationName] = useState('');
  const [accountTypes, setAccountTypes] = useState([]);
  const [accountTypeId, setAccountTypeId] = useState('');
  const [designations, setDesignations] = useState([]);
  const [filteredDesignations, setFilteredDesignations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetchAccountTypes();
    fetchDesignations();
  }, []);

  useEffect(() => {
    if (!searchText.trim()) setFilteredDesignations(designations);
    else {
      const lowerSearch = searchText.toLowerCase();
      const filtered = designations.filter(item => {
        const accountTypeName = accountTypes.find(a => a.id === item.account_type_id)?.type_name || '';
        return (
          item.designation_name.toLowerCase().includes(lowerSearch) ||
          accountTypeName.toLowerCase().includes(lowerSearch)
        );
      });
      setFilteredDesignations(filtered);
    }
  }, [searchText, designations, accountTypes]);

  const fetchAccountTypes = () => {
    fetch(`${API_URL}getAccountTypes.php`)
      .then(res => res.json())
      .then(json => json.success && setAccountTypes(json.account_types))
      .catch(() => Alert.alert("Error", "Failed to load account types"));
  };

  const fetchDesignations = () => {
    setLoading(true);
    fetch(`${API_URL}manageDesignation.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setDesignations(json.designations);
          setFilteredDesignations(json.designations);
        } else Alert.alert('API Error', json.message);
      })
      .catch(() => Alert.alert('Network Error'))
      .finally(() => setLoading(false));
  };

  const addDesignation = () => {
    if (!designationName.trim() || !accountTypeId) return Alert.alert('Validation', 'Fill all fields');
    setLoading(true);
    fetch(`${API_URL}manageDesignation.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ designation_name: designationName, account_type_id: accountTypeId }),
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setDesignationName('');
          setAccountTypeId('');
          Alert.alert('Success', 'Designation added');
          fetchDesignations();
        } else Alert.alert('Error', json.message);
      })
      .catch(() => Alert.alert('Network Error'))
      .finally(() => setLoading(false));
  };

  const deleteDesignation = (id) => {
    setLoading(true);
    fetch(`${API_URL}manageDesignation.php?id=${id}`, { method: 'DELETE' })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Deleted', 'Designation removed');
          fetchDesignations();
        } else Alert.alert('Error', json.message);
      })
      .catch(() => Alert.alert('Network Error'))
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Account Type</Text>
      <View style={styles.dropdown}>
        <Picker selectedValue={accountTypeId} onValueChange={setAccountTypeId}>
          <Picker.Item label="Select" value="" />
          {accountTypes.map(a => (
            <Picker.Item key={a.id} label={a.type_name} value={a.id} />
          ))}
        </Picker>
      </View>

      <TextInput
        placeholder="Designation Name"
        value={designationName}
        onChangeText={setDesignationName}
        style={styles.input}
        placeholderTextColor="#f8cb55"
      />

      <TouchableOpacity style={styles.addButton} onPress={addDesignation} disabled={loading}>
        {loading ? <ActivityIndicator color="#3d1e00" /> : <Text style={styles.addButtonText}>Add Designation</Text>}
      </TouchableOpacity>

      <TextInput
        placeholder="Search designation or account type..."
        value={searchText}
        onChangeText={setSearchText}
        style={[styles.input, { marginTop: 12 }]}
        placeholderTextColor="#f8cb55"
      />

      {loading && <ActivityIndicator style={{ marginVertical: 10 }} />}

      <View style={styles.tableHeader}>
        <Text style={[styles.tableCell, styles.headerCell]}>Designation</Text>
        <Text style={[styles.tableCell, styles.headerCell]}>Account Type</Text>
        <Text style={[styles.tableCell, styles.headerCell]}>Action</Text>
      </View>

      <FlatList
        data={filteredDesignations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const accountTypeName = accountTypes.find(a => a.id === item.account_type_id)?.type_name || '';
          return (
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>{item.designation_name}</Text>
              <Text style={styles.tableCell}>{accountTypeName}</Text>
              <TouchableOpacity style={styles.tableCell} onPress={() => deleteDesignation(item.id)}>
                <Ionicons name="trash-outline" size={22} color="#f8cb55" />
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, backgroundColor: '#3d1e00', flex: 1 },

  label: { fontWeight: '600', fontSize: 12, color: '#f8cb55', marginTop: 8 },

  input: {
    borderWidth: 1,
    borderColor: '#f8cb55',
    borderRadius: 8,
    marginVertical: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#fff',
    color: '#3d1e00',
  },

  dropdown: {
    borderWidth: 1,
    borderColor: '#f8cb55',
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
  },

  addButton: {
    backgroundColor: '#f8cb55',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },

  addButtonText: { color: '#3d1e00', fontWeight: 'bold', fontSize: 16 },

  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f8cb55',
    paddingVertical: 8,
    borderRadius: 6,
    marginBottom: 4,
  },

  tableRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderRadius: 6,
    marginVertical: 2,
  },

  tableCell: { flex: 1, fontSize: 14, color: '#3d1e00', paddingHorizontal: 8, textAlignVertical: 'center' },

  headerCell: { fontWeight: '700', color: '#3d1e00' },
});
