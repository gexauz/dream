import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { API_URL } from '../config';

const today = new Date().toISOString().slice(0, 10);

const AddProject = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { client_id = '', company_id = '' } = route.params || {};

 const [form, setForm] = useState({
  client_id: client_id.toString(),
  company_id: company_id.toString(),
  name: '',
  description: '',
  type: '',
  priority: 'Normal', // ✅ New
  start_date: today,
  closing_date: '',
  status: 'Planned',
  created_at: today,
});


  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showClosePicker, setShowClosePicker] = useState(false);
  const [selection, setSelection] = useState({ start: 0, end: 0 });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const applyFormat = (type) => {
    const { start, end } = selection;
    const text = form.description;
    const selected = text.substring(start, end);
    let formatted = '';

    switch (type) {
      case 'bold':
        formatted = `**${selected}**`;
        break;
      case 'h1':
        formatted = `# ${selected}`;
        break;
      case 'para':
        formatted = `${selected}\n`;
        break;
      default:
        formatted = selected;
    }

    const newText = text.slice(0, start) + formatted + text.slice(end);
    handleChange('description', newText);
  };

  const handleSubmit = async () => {
    const { name, client_id, company_id } = form;

    if (!name || !client_id || !company_id) {
      Alert.alert('Error', 'Client ID, Company ID, and Project Name are required');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/AddProject.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const text = await response.text();
      const data = JSON.parse(text);

      if (data.status === 'success') {
        Alert.alert('Success', 'Project added successfully');
        navigation.goBack(); // or redirect to project list
      } else {
        Alert.alert('Error', data.message || 'Failed to add project');
      }
    } catch (error) {
      console.error('Submit Error:', error);
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Add New Project</Text>

      {/* Hidden fields */}
      <TextInput style={styles.hiddenInput} value={form.client_id} editable={false} />
      <TextInput style={styles.hiddenInput} value={form.company_id} editable={false} />

      <TextInput
        style={styles.input}
        placeholder="Project Name"
        value={form.name}
        onChangeText={(text) => handleChange('name', text)}
      />

      <Text style={styles.label}>Description</Text>

      {/* Toolbar */}
      <View style={styles.toolbar}>
        <TouchableOpacity onPress={() => applyFormat('bold')} style={styles.toolButton}>
          <Text style={styles.toolText}>B</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => applyFormat('h1')} style={styles.toolButton}>
          <Text style={styles.toolText}>H1</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => applyFormat('para')} style={styles.toolButton}>
          <Text style={styles.toolText}>¶</Text>
        </TouchableOpacity>
      </View>

      {/* Textarea */}
      <TextInput
        style={styles.textarea}
        multiline
        placeholder="Type description here..."
        value={form.description}
        onChangeText={(text) => handleChange('description', text)}
        onSelectionChange={(e) => setSelection(e.nativeEvent.selection)}
      />

      <Text style={styles.label}>Project Type</Text>
      <View style={styles.statusContainer}>
        {[ 'Website', 'Branding', 'Other'].map((type) => (
          <TouchableOpacity
            key={type}
            onPress={() => handleChange('type', type)}
            style={[
              styles.statusOption,
              form.type === type && styles.statusSelected,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                form.type === type && styles.statusTextSelected,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Priority</Text>
<View style={styles.statusContainer}>
  {['Low', 'Normal', 'High', 'Urgent'].map((priority) => (
    <TouchableOpacity
      key={priority}
      onPress={() => handleChange('priority', priority)}
      style={[
        styles.statusOption,
        form.priority === priority && styles.statusSelected,
      ]}
    >
      <Text
        style={[
          styles.statusText,
          form.priority === priority && styles.statusTextSelected,
        ]}
      >
        {priority}
      </Text>
    </TouchableOpacity>
  ))}
</View>


      {/* Start Date Picker */}
      <TouchableOpacity onPress={() => setShowStartPicker(true)}>
        <TextInput
          style={styles.input}
          placeholder="Start Date (YYYY-MM-DD)"
          value={form.start_date}
          editable={false}
          pointerEvents="none"
        />
      </TouchableOpacity>
      {showStartPicker && (
        <DateTimePicker
          mode="date"
          value={new Date(form.start_date)}
          onChange={(event, date) => {
            setShowStartPicker(false);
            if (date) handleChange('start_date', date.toISOString().slice(0, 10));
          }}
        />
      )}

      {/* Closing Date Picker */}
      <TouchableOpacity onPress={() => setShowClosePicker(true)}>
        <TextInput
          style={styles.input}
          placeholder="Closing Date (YYYY-MM-DD)"
          value={form.closing_date}
          editable={false}
          pointerEvents="none"
        />
      </TouchableOpacity>
      {showClosePicker && (
        <DateTimePicker
          mode="date"
          value={form.closing_date ? new Date(form.closing_date) : new Date()}
          onChange={(event, date) => {
            setShowClosePicker(false);
            if (date) handleChange('closing_date', date.toISOString().slice(0, 10));
          }}
        />
      )}

      {/* Status Options */}
      <Text style={styles.label}>Status</Text>
      <View style={styles.statusContainer}>
        {['Planned', 'In Progress', 'Completed'].map((status) => (
          <TouchableOpacity
            key={status}
            onPress={() => handleChange('status', status)}
            style={[
              styles.statusOption,
              form.status === status && styles.statusSelected,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                form.status === status && styles.statusTextSelected,
              ]}
            >
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AddProject;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2d2d85',
    marginBottom: 16,
    textAlign: 'center',
  },
  hiddenInput: {
    height: 0,
    width: 0,
    padding: 0,
    margin: 0,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  textarea: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    height: 120,
    textAlignVertical: 'top',
    marginBottom: 12,
  },
  label: {
    fontWeight: '600',
    marginBottom: 6,
    color: '#444',
  },
  toolbar: {
    flexDirection: 'row',
    marginBottom: 8,
    gap: 8,
  },
  toolButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#2d2d85',
    borderRadius: 4,
  },
  toolText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  statusContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
    flexWrap: 'wrap',
  },
  statusOption: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#eee',
  },
  statusSelected: {
    backgroundColor: '#8ab81b',
  },
  statusText: {
    color: '#444',
  },
  statusTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#8ab81b',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
