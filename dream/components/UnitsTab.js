import React, { useState, useEffect } from 'react';
import { 
  View, TextInput, Button, Alert, FlatList, TouchableOpacity, 
  ActivityIndicator, StyleSheet, Text 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { API_URL } from '../config';

export default function UnitsTab() {
  const [unit, setUnit] = useState('');
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUnits = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}getUnits.php`);
      const json = await res.json();
      if (json.success) setUnits(json.units);
      else Alert.alert('Error', json.message || 'Failed to load units');
    } catch (err) {
      Alert.alert('Error', err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnits();
  }, []);

  const addUnit = async () => {
    if (!unit.trim()) return Alert.alert('Validation', 'Enter unit name');
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}addUnit.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ unit_description: unit }),
      });
      const json = await res.json();
      if (json.success) {
        setUnit('');
        Alert.alert('Success', 'Unit added');
        fetchUnits();
      } else Alert.alert('Error', json.message || 'Failed to add unit');
    } catch (err) {
      Alert.alert('Error', err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  const deleteUnit = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}deleteUnit.php?id=${id}`);
      const json = await res.json();
      if (json.success) {
        Alert.alert('Deleted', 'Unit removed');
        fetchUnits();
      } else Alert.alert('Error', json.message || 'Failed to delete unit');
    } catch (err) {
      Alert.alert('Error', err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Unit Description"
        value={unit}
        onChangeText={setUnit}
        style={styles.input}
        placeholderTextColor="#f8cb55"
        editable={!loading}
      />
      <TouchableOpacity 
        style={[styles.addButton, loading && { opacity: 0.6 }]} 
        onPress={addUnit} 
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.addButtonText}>Add Unit</Text>
        )}
      </TouchableOpacity>
      
      <FlatList
        data={units}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.description}</Text>
            <TouchableOpacity disabled={loading} onPress={() => deleteUnit(item.id)}>
              <Ionicons name="trash-outline" size={22} color="#f8cb55" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, backgroundColor: '#382111', flex: 1 },
  
  input: {
    borderWidth: 1,
    borderColor: '#f8cb55',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    backgroundColor: '#fff',
    color: '#333',
    marginBottom: 12,
  },
  
  addButton: {
    backgroundColor: '#f8cb55',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },

  addButtonText: { color: '#333', fontWeight: 'bold', fontSize: 16 },

  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
    backgroundColor: '#fff',
  },

  itemText: { fontSize: 14, color: '#333', flex: 1 },
});
