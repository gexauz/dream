import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { API_URL } from '../config';

const EditTask = ({ route, navigation }) => {
  const { task } = route.params;
  const [name, setName] = useState(task.name);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState(task.status);

  const handleSave = () => {
    fetch(`${API_URL}/editTask.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `id=${task.id}&name=${name}&description=${description}&status=${status}`,
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Success', 'Task updated');
          navigation.goBack();
        } else {
          Alert.alert('Error', 'Failed to update task');
        }
      })
      .catch(err => Alert.alert('Error', 'Network error'));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Task Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />
      <Text style={styles.label}>Description</Text>
      <TextInput style={styles.input} value={description} onChangeText={setDescription} />
      <Text style={styles.label}>Status</Text>
      <TextInput style={styles.input} value={status} onChangeText={setStatus} />
      <TouchableOpacity onPress={handleSave} style={styles.button}>
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EditTask;

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontWeight: 'bold', marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginTop: 5 },
  button: { backgroundColor: '#2d2d85', padding: 12, marginTop: 20, borderRadius: 5 },
  buttonText: { color: '#fff', textAlign: 'center' },
});
