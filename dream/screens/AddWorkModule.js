import React, { useState, useEffect } from 'react';
import {
  ScrollView, Text, TextInput, View, Button, Alert, StyleSheet
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { API_URL } from '../config';

const AddWorkModule = ({ route, navigation }) => {
  const { projectId } = route.params;

  const [categories, setCategories] = useState([]);
  const [type, setType] = useState('');
  const [descriptions, setDescriptions] = useState([]);
  const [description, setDescription] = useState('');
  const [customDescription, setCustomDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const [units, setUnits] = useState([]);
  const [selectedUnit, setSelectedUnit] = useState('');

  // Fetch categories and units on load
  useEffect(() => {
    fetch(`${API_URL}getCategories.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success && Array.isArray(json.categories)) {
          setCategories(json.categories);
        } else {
          Alert.alert('Error', 'Failed to load categories');
        }
      });

    fetch(`${API_URL}getUnitOptions.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success && Array.isArray(json.units)) {
          setUnits(json.units);
        } else {
          Alert.alert('Error', 'Failed to load units');
        }
      });
  }, []);

  // Fetch descriptions based on category
  useEffect(() => {
    if (type) {
      fetch(`${API_URL}getDescriptionsByCategory.php?category_id=${type}`)
        .then(res => res.json())
        .then(json => {
          if (json.success && Array.isArray(json.descriptions)) {
            setDescriptions(json.descriptions);
          } else {
            setDescriptions([]);
          }
        });
    } else {
      setDescriptions([]);
    }
    setDescription('');
    setCustomDescription('');
  }, [type]);

  const handleSubmit = () => {
    if (!type) return Alert.alert('Validation Error', 'Please select a type');
    if (type === '8' && !customDescription.trim()) // Assuming "Others" has id = 3
      return Alert.alert('Validation Error', 'Enter custom description');
    if (type !== '8' && !description)
      return Alert.alert('Validation Error', 'Please select a description');
    if (!quantity.trim() || isNaN(quantity))
      return Alert.alert('Validation Error', 'Enter valid quantity');
    if (!selectedUnit) return Alert.alert('Validation Error', 'Please select a unit');

    const formData = new FormData();
    formData.append('project_id', projectId);
    formData.append('type', type);
    formData.append('description', type === '8' ? customDescription.trim() : description);
    formData.append('quantity', quantity);
    formData.append('units', selectedUnit);

    fetch(`${API_URL}addWorkModule.php`, {
      method: 'POST',
      body: formData
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Success', 'Work module added');
          navigation.goBack();
        } else {
          Alert.alert('Error', json.message || 'Add failed');
        }
      })
      .catch(err => {
        console.error(err);
        Alert.alert('Error', 'Something went wrong');
      });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Type / Category</Text>
      <Picker
        selectedValue={type}
        onValueChange={val => setType(val)}
        style={styles.picker}
      >
        <Picker.Item label="Select Type" value="" />
        {categories.map(cat => (
          <Picker.Item key={cat.id} label={cat.name} value={String(cat.id)} />
        ))}
      </Picker>

      {type === '8' ? ( // Assuming ID 3 is "Others"
        <>
          <Text style={styles.label}>Custom Description</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter custom description"
            value={customDescription}
            onChangeText={setCustomDescription}
          />
        </>
      ) : (
        <>
          <Text style={styles.label}>Description</Text>
          <Picker
            selectedValue={description}
            onValueChange={val => setDescription(val)}
            style={styles.picker}
          >
            <Picker.Item label="Select Description" value="" />
            {descriptions.map(d => (
              <Picker.Item key={d.id} label={d.label} value={d.value} />
            ))}
          </Picker>
        </>
      )}

      <Text style={styles.label}>Quantity</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter quantity"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      <Text style={styles.label}>Units</Text>
      <Picker
        selectedValue={selectedUnit}
        onValueChange={setSelectedUnit}
        style={styles.picker}
      >
        <Picker.Item label="Select Unit" value="" />
        {units.map(u => (
          <Picker.Item key={u.id} label={u.description} value={u.description} />
        ))}
      </Picker>

      <View style={{ marginTop: 20 }}>
        <Button title="Add Work Module" onPress={handleSubmit} color="#2196F3" />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff'
  },
  label: {
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    padding: 10,
    backgroundColor: '#fff'
  },
  picker: {
    borderWidth: 1,
    borderColor: '#999',
    backgroundColor: '#f8f8f8',
    marginBottom: 10
  }
});

export default AddWorkModule;
