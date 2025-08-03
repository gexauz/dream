import React, { useEffect, useState } from 'react';
import {
  Modal,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  Platform,
  Alert,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { API_URL } from '../config'; // Make sure your config.js exports API_URL

const AddTask = ({ visible, onClose, projectId }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [hours, setHours] = useState('1');
  const [days, setDays] = useState('1');
  const [person, setPerson] = useState('');
  const [status, setStatus] = useState('Pending');
  const [priority, setPriority] = useState('Normal');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (visible) {
      setName('');
      setDescription('');
      setHours('1');      // default to 1
      setDays('1');       // default to 1
      setPerson('');
      setStatus('Pending');
      setPriority('Normal');
      setDate(new Date());
    }
  }, [visible]);

  const handleSubmit = async () => {
    if (!name || !description || !hours || !days || !date) {
      Alert.alert('Validation', 'Please fill in all required fields');
      return;
    }

    const formData = new FormData();
    formData.append('project_id', projectId);
    formData.append('name', name);
    formData.append('description', description);
    formData.append('hours', hours);
    formData.append('days', days);
    formData.append('date', date.toISOString().split('T')[0]);

    try {
      const response = await fetch(`${API_URL}/addTask.php`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      if (result.success) {
        Alert.alert('Success', 'Task added successfully');
        onClose();
      } else {
        Alert.alert('Error', result.message || 'Failed to add task');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  const increment = (value, setValue) => {
    const newVal = Math.min(12, parseInt(value) + 1);
    setValue(String(newVal));
  };

  const decrement = (value, setValue) => {
    const newVal = Math.max(1, parseInt(value) - 1);
    setValue(String(newVal));
  };

  return (
    <Modal visible={visible} animationType="slide">
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          <Text style={styles.title}>Add Task</Text>

          <Text style={styles.label}>Task Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter task name"
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, { height: 100 }]}
            value={description}
            onChangeText={setDescription}
            placeholder="Enter description"
            multiline
          />

          <Text style={styles.label}>Hours</Text>
          <View style={styles.counterRow}>
            <TouchableOpacity onPress={() => decrement(hours, setHours)} style={styles.counterButton}>
              <Text style={styles.counterButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{hours}</Text>
            <TouchableOpacity onPress={() => increment(hours, setHours)} style={styles.counterButton}>
              <Text style={styles.counterButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Days</Text>
          <View style={styles.counterRow}>
            <TouchableOpacity onPress={() => decrement(days, setDays)} style={styles.counterButton}>
              <Text style={styles.counterButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{days}</Text>
            <TouchableOpacity onPress={() => increment(days, setDays)} style={styles.counterButton}>
              <Text style={styles.counterButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Date</Text>
          <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.input}>
            <Text>{date.toDateString()}</Text>
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(event, selectedDate) => {
                setShowDatePicker(false);
                if (selectedDate) setDate(selectedDate);
              }}
            />
          )}

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Add Task</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: '#999', marginTop: 10 }]}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

export default AddTask;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  label: {
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#2d2d85',
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  counterButton: {
    padding: 10,
    backgroundColor: '#ddd',
    borderRadius: 6,
    marginHorizontal: 10,
  },
  counterButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  counterValue: {
    fontSize: 18,
    minWidth: 40,
    textAlign: 'center',
  },
});
