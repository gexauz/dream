import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as DocumentPicker from 'expo-document-picker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { API_URL } from '../config';

const AddProject = ({ navigation, route }) => {
  const { clientId } = route.params;

  const [form, setForm] = useState({
    project_name: '',
    project_description: '',
    project_location: '',
    project_start_date: new Date(),
    project_end_date: new Date(),
    project_manager: '',
    additional_notes: '',
    youtube_link: '',

    plan_approval_file: null,
    diagram_2d_file: null,
    structural_file: null,
    elevational_file: null,
    interior_file: null,
    electrical_file: null,
    plumbing_file: null,
    windows_file: null,
    custom_pdf: null,
  });

  const [showPicker, setShowPicker] = useState({ field: '', visible: false });

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const showDatePicker = (field) => {
    setShowPicker({ field, visible: true });
  };

  const onDateChange = (event, selectedDate) => {
    setShowPicker({ field: '', visible: false });
    if (selectedDate) {
      handleChange(showPicker.field, selectedDate);
    }
  };

const pickPDF = async (field) => {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      type: 'application/pdf',
      copyToCacheDirectory: true,
      multiple: false,
    });

    if (result?.assets?.length) {
      const picked = result.assets[0];

      const file = {
        uri: picked.uri,
        name: picked.name || picked.uri.split('/').pop() || 'document.pdf',
        type: 'application/pdf',
      };

      setForm(prev => ({ ...prev, [field]: file }));
    } else if (result.type === 'success') {
      // For compatibility with older expo versions
      const file = {
        uri: result.uri,
        name: result.name || result.uri.split('/').pop() || 'document.pdf',
        type: 'application/pdf',
      };

      setForm(prev => ({ ...prev, [field]: file }));
    }
  } catch (error) {
    Alert.alert('Error', 'Failed to pick PDF file.');
    console.error(error);
  }
};



  const handleSubmit = async () => {
    const formData = new FormData();

    formData.append('client_id', clientId);
    formData.append('project_name', form.project_name);
    formData.append('project_description', form.project_description);
    formData.append('project_location', form.project_location);
    formData.append(
      'project_start_date',
      form.project_start_date.toISOString().split('T')[0]
    );
    formData.append(
      'project_end_date',
      form.project_end_date.toISOString().split('T')[0]
    );
    formData.append('project_manager', form.project_manager);
    formData.append('additional_notes', form.additional_notes);
    formData.append('youtube_link', form.youtube_link);

    const fileFields = [
      'plan_approval_file',
      'diagram_2d_file',
      'structural_file',
      'elevational_file',
      'interior_file',
      'electrical_file',
      'plumbing_file',
      'windows_file',
      'custom_pdf',
    ];

    fileFields.forEach(field => {
      if (form[field]) {
        formData.append(field, {
          uri: form[field].uri,
          type: 'application/pdf',
          name: form[field].name,
        });
      }
    });

    try {
      const response = await fetch(`${API_URL}/ProjectSave.php`, {
        method: 'POST',
        body: formData,
      });

      const text = await response.text();
      console.log('Server returned:', text);

      const json = JSON.parse(text);

      if (json.status === 'success') {
        Alert.alert('Success', 'Project submitted successfully!');
        navigation.goBack();
      } else {
        Alert.alert('Error', json.message || 'Submission failed.');
      }
    } catch (err) {
      console.error('Network error:', err);
      Alert.alert('Error', err.message || 'Failed to connect to server');
    }
  };

  const selectedFiles = [
    { label: 'Plan Approval', field: 'plan_approval_file' },
    { label: 'Diagram 2D', field: 'diagram_2d_file' },
    { label: 'Structural', field: 'structural_file' },
    { label: 'Elevational', field: 'elevational_file' },
    { label: 'Interior', field: 'interior_file' },
    { label: 'Electrical', field: 'electrical_file' },
    { label: 'Plumbing', field: 'plumbing_file' },
    { label: 'Windows', field: 'windows_file' },
    { label: 'Custom PDF', field: 'custom_pdf' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Project</Text>

      <TextInput
        placeholder="Project Name"
        style={styles.input}
        value={form.project_name}
        onChangeText={text => handleChange('project_name', text)}
      />
      <TextInput
        placeholder="Project Description"
        style={[styles.input, { height: 80 }]}
        value={form.project_description}
        onChangeText={text => handleChange('project_description', text)}
        multiline
      />
      <TextInput
        placeholder="Project Location"
        style={styles.input}
        value={form.project_location}
        onChangeText={text => handleChange('project_location', text)}
      />

      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => showDatePicker('project_start_date')}
      >
        <Text>Start Date: {form.project_start_date.toISOString().split('T')[0]}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => showDatePicker('project_end_date')}
      >
        <Text>End Date: {form.project_end_date.toISOString().split('T')[0]}</Text>
      </TouchableOpacity>
      {showPicker.visible && (
        <DateTimePicker
          mode="date"
          value={form[showPicker.field]}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onDateChange}
        />
      )}

      <TextInput
        placeholder="Project Manager"
        style={styles.input}
        value={form.project_manager}
        onChangeText={text => handleChange('project_manager', text)}
      />
      <TextInput
        placeholder="Additional Notes"
        style={[styles.input, { height: 80 }]}
        value={form.additional_notes}
        onChangeText={text => handleChange('additional_notes', text)}
        multiline
      />
      <TextInput
        placeholder="YouTube Link"
        style={styles.input}
        value={form.youtube_link}
        onChangeText={text => handleChange('youtube_link', text)}
      />

      <Text style={styles.sectionTitle}>Upload PDF Files</Text>
      <View style={styles.gridContainer}>
        {selectedFiles.map(({ label, field }) => (
          <TouchableOpacity
            key={field}
            style={styles.gridItem}
            onPress={() => pickPDF(field)}
          >
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons
                name="file-pdf-box"
                size={40}
                color={form[field] ? '#e63946' : '#ccc'}
              />
            </View>
            <Text style={styles.labelText}>{label}</Text>
            {form[field]?.name ? (
              <Text style={styles.fileName} numberOfLines={1}>
                {form[field].name}
              </Text>
            ) : (
              <Text style={styles.noFile}>No file</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Submit Project</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 5,
    padding: 10,
    marginBottom: 12,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 5,
    padding: 12,
    marginBottom: 12,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
  },
  iconContainer: {
    marginBottom: 5,
  },
  labelText: {
    fontWeight: 'bold',
    marginBottom: 5,
    fontSize: 14,
    textAlign: 'center',
  },
  fileName: {
    fontSize: 12,
    color: '#2a2a2a',
    textAlign: 'center',
  },
  noFile: {
    fontSize: 12,
    color: '#aaa',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});

export default AddProject;
