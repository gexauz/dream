import React, { useState, useEffect } from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Text,
  StyleSheet
} from 'react-native';
import { API_URL } from '../config'; // adjust path as needed

export default function AccountTypesTab() {
  const [typeName, setTypeName] = useState('');
  const [accountTypes, setAccountTypes] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAccountTypes = () => {
    setLoading(true);
   fetch(`${API_URL}manageAccountType.php`)
  .then(res => res.json())
  .then(json => {
    if (json.success) setAccountTypes(json.account_types);
    else Alert.alert('API Error', json.message);
  })
  .catch(err => Alert.alert('Network Error', err.message))
  .finally(() => setLoading(false));
  };

  useEffect(fetchAccountTypes, []);

const addAccountType = () => {
  if (!typeName.trim()) {
    return Alert.alert('Validation', 'Enter account type name');
  }
  setLoading(true);
fetch(`${API_URL}manageAccountType.php`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ type_name: typeName }),
})
    .then(res => res.json())
    .then(json => {
      if (json.success) {
        setTypeName('');
        Alert.alert('Success', 'Account Type added');
        fetchAccountTypes(); // Refresh list
      } else {
        Alert.alert('Error', json.message);
      }
    })
    .catch(err => Alert.alert('Network Error', err.message))
    .finally(() => setLoading(false));
};


  const deleteAccountType = (id) => {
    setLoading(true);
   fetch(`${API_URL}manageAccountType.php?id=${id}`, { method: 'DELETE' })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Deleted', 'Account Type removed');
          fetchAccountTypes();
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.tabContainer}>
      <TextInput
        placeholder="Account Type Name"
        value={typeName}
        onChangeText={setTypeName}
        style={styles.input}
      />
      <Button title="Add Account Type" onPress={addAccountType} />
      {loading && <ActivityIndicator style={{ marginVertical: 10 }} />}
      <FlatList
        data={accountTypes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.type_name}</Text>
            <TouchableOpacity onPress={() => deleteAccountType(item.id)}>
              <Text style={styles.delete}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    padding: 8,
    backgroundColor: '#f5f2ed',
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#bcaAA4',
    borderRadius: 8,
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontSize: 14,
    backgroundColor: '#fffaf0',
    color: '#3e2723',
  },
  itemText: {
    flex: 1,
    fontSize: 12,
    color: '#3e2723',
  },
  delete: {
    fontSize: 16,
    color: '#d9534f',
    marginLeft: 10,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#d7ccc8',
    paddingVertical: 10,
    justifyContent: 'space-between',
    backgroundColor: '#fffefc',
    paddingHorizontal: 10,
    borderRadius: 6,
    marginVertical: 4,
    shadowColor: '#bcaAA4',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
});
