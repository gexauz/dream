import React, { useState, useEffect } from 'react';
import { 
  View, TextInput, FlatList, TouchableOpacity, 
  ActivityIndicator, Text, StyleSheet, Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { API_URL } from '../config'; // adjust path as needed

export default function CategoriesTab() {
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = () => {
    setLoading(true);
    fetch(`${API_URL}getCategories.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success) setCategories(json.categories);
      })
      .finally(() => setLoading(false));
  };

  useEffect(fetchCategories, []);

  const addCategory = () => {
    if (!category.trim()) return Alert.alert('Validation', 'Enter category name');
    setLoading(true);
    fetch(`${API_URL}addCategory.php`, {
      method: 'POST',
      body: JSON.stringify({ name: category }),
      headers: { 'Content-Type': 'application/json' }
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setCategory('');
          Alert.alert('Success', 'Category added');
          fetchCategories();
        } else {
          Alert.alert('Error', json.message);
        }
      })
      .finally(() => setLoading(false));
  };

  const deleteCategory = (id) => {
    setLoading(true);
    fetch(`${API_URL}deleteCategory.php?id=${id}`)
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Deleted', 'Category removed');
          fetchCategories();
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.tabContainer}>
      <TextInput
        placeholder="Category Name"
        value={category}
        onChangeText={setCategory}
        style={styles.input}
        placeholderTextColor="#f8cb55"
      />
      <TouchableOpacity style={styles.addButton} onPress={addCategory} disabled={loading}>
        {loading ? <ActivityIndicator color="#382111" /> : <Text style={styles.addButtonText}>Add Category</Text>}
      </TouchableOpacity>

      {loading && <ActivityIndicator style={{ marginVertical: 10 }} />}

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.name}</Text>
            <TouchableOpacity onPress={() => deleteCategory(item.id)}>
              <Ionicons name="trash-outline" size={22} color="#f8cb55" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    padding: 10,
    backgroundColor: '#382111', // Dark theme background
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
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
    marginVertical: 4,
  },
  itemText: {
    flex: 1,
    fontSize: 14,
    color: '#382111',
  },
});
