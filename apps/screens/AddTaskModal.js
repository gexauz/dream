import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, Platform, Pressable, ScrollView
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { API_URL } from '../config';

const AddTaskModal = ({ projectId, onClose }) => {
  const [form, setForm] = useState({
    project_id: projectId,
    name: '',
    description: '',
    hours: '',
    assigned_to: '',
    duration_days: '',
    task_date: '',
    status: 'In Progress',
    priority: 'No Priority',
  });

  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const formatted = selectedDate.toISOString().split('T')[0];
      handleChange('task_date', formatted);
    }
  };

  const handleSubmit = () => {
    const formData = new FormData();
    for (let key in form) {
      formData.append(key, form[key]);
    }

    fetch(`${API_URL}/addTask.php`, {
      method: 'POST',
      body: formData,
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          Alert.alert('Success', 'Task added successfully');
          onClose();
        } else {
          Alert.alert('Error', data.message || 'Something went wrong');
        }
      })
      .catch(err => {
        console.error(err);
        Alert.alert('Error', 'Failed to submit task');
      });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Add New Task</Text>
      <TextInput style={styles.input} placeholder="Task Name" onChangeText={t => handleChange('name', t)} />
      <TextInput style={styles.input} placeholder="Description" onChangeText={t => handleChange('description', t)} />
      <TextInput style={styles.input} placeholder="Hours" keyboardType="numeric" onChangeText={t => handleChange('hours', t)} />
      <TextInput style={styles.input} placeholder="Assigned To" onChangeText={t => handleChange('assigned_to', t)} />
      <TextInput style={styles.input} placeholder="Duration (days)" keyboardType="numeric" onChangeText={t => handleChange('duration_days', t)} />

      <Text style={styles.label}>Task Date</Text>
      <Pressable onPress={() => setShowDatePicker(true)}>
        <TextInput
          style={styles.input}
          value={form.task_date}
          placeholder="Select Task Date"
          editable={false}
        />
      </Pressable>
      {showDatePicker && (
        <DateTimePicker
          value={form.task_date ? new Date(form.task_date) : new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={onDateChange}
        />
      )}

      <Text style={styles.label}>Status</Text>
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={form.status} onValueChange={v => handleChange('status', v)}>
          <Picker.Item label="In Progress" value="In Progress" />
          <Picker.Item label="In Review" value="In Review" />
          <Picker.Item label="Completed" value="Completed" />
        </Picker>
      </View>

      <Text style={styles.label}>Priority</Text>
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={form.priority} onValueChange={v => handleChange('priority', v)}>
          <Picker.Item label="High" value="High" />
          <Picker.Item label="Medium" value="Medium" />
          <Picker.Item label="Low" value="Low" />
          <Picker.Item label="No Priority" value="No Priority" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Add Task</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: '#ccc', marginTop: 10 }]} onPress={onClose}>
        <Text style={[styles.buttonText, { color: '#333' }]}>Cancel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: '700', color: '#2d2d85', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 12, backgroundColor: '#f9f9f9' },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 4, color: '#2d2d85' },
  pickerWrapper: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginBottom: 12, overflow: 'hidden' },
  button: { backgroundColor: '#8ab81b', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 16 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default AddTaskModal;
