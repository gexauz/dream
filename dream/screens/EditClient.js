import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Button, Alert, StyleSheet, ScrollView,
  TouchableOpacity, Image, Linking, Platform, KeyboardAvoidingView
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as DocumentPicker from 'expo-document-picker';
import { API_URL } from '../config';

function DateField({ label, value, onChange }) {
  const [open, setOpen] = useState(false);

  if (Platform.OS === 'web') {
    return (
      <TextInput
        placeholder={label}
        style={styles.input}
        value={value}
        onChangeText={onChange}
        type="date"
      />
    );
  }

  return (
    <>
      <Button
        title={`${label}: ${value || 'Pick'}`}
        onPress={() => setOpen(true)}
      />
      {open && (
        <DateTimePicker
          mode="date"
          display="default"
          value={value ? new Date(value) : new Date()}
          onChange={(_, d) => {
            setOpen(false);
            if (d) onChange(d.toISOString().substring(0, 10));
          }}
        />
      )}
    </>
  );
}

const EditClient = ({ route, navigation }) => {
  const { clientId } = route.params;

  const [client, setClient] = useState({
    name: '',
    gender: 'Male',
    dob: '',
    id_card_no: '',
    blood_group: '',
    bank_ac_no: '',
    ifsc: '',
    permanent_location: '',
    current_location: '',
    telephone: '',
    mobile: '',
    email: '',
    password: '',
    confirm_password: '',
    designation: '',
    account_type: 'Client',
    status: 'Active',
    join_date: '',
  });

  const [files, setFiles] = useState({
    photoUpload: null,
    aadhaar: null,
    pan: null,
    resume: null,
  });

  const [existingFiles, setExistingFiles] = useState({
    photoUpload: null,
    aadhaar: null,
    pan: null,
    resume: null,
  });

  useEffect(() => {
    fetch(`${API_URL}/getClientForEdit.php?id=${clientId}`)
      .then(res => res.json())
      .then(json => {
        if (json.status === 'success') {
          setClient(prev => ({
            ...prev,
            ...json.data,
            password: '',
            confirm_password: '',
          }));

          if (json.files) {
            setExistingFiles({
              photoUpload: json.files.photoUpload || null,
              aadhaar: json.files.aadhaar || null,
              pan: json.files.pan || null,
              resume: json.files.resume || null,
            });
          }
        } else {
          Alert.alert('Error', 'Failed to fetch client data');
        }
      })
      .catch(() => Alert.alert('Error', 'Server error'));
  }, [clientId]);

  const pickFile = async (field) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
      });
      if (result.type !== 'cancel') {
        const asset = result.assets ? result.assets[0] : result;
        setFiles(prev => ({
          ...prev,
          [field]: {
            uri: asset.uri,
            name: asset.name,
            mimeType: asset.mimeType || 'application/octet-stream',
          },
        }));
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to pick file');
    }
  };

  const handleUpdate = () => {
    if (client.password !== client.confirm_password) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    const formData = new FormData();
    formData.append('id', clientId);
    for (const key in client) {
      formData.append(key, client[key]);
    }

    for (const key in files) {
      if (files[key]) {
        formData.append(key, {
          uri: files[key].uri,
          name: files[key].name,
          type: files[key].mimeType,
        });
      }
    }

    fetch(`${API_URL}/ClientUpdate.php`, {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Success', 'Client updated successfully');
          navigation.goBack();
        } else {
          Alert.alert('Error', (json.errors || [json.message || 'Unknown error']).join('\n'));
        }
      })
      .catch(() => Alert.alert('Error', 'Server error'));
  };

  const renderInput = (label, field, keyboardType = 'default', secure = false) => (
    <TextInput
      placeholder={label}
      value={client[field]}
      onChangeText={(text) => setClient({ ...client, [field]: text })}
      style={styles.input}
      keyboardType={keyboardType}
      secureTextEntry={secure}
    />
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={100} // Adjust if you have a header
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.innerContainer}>
          <Text style={styles.heading}>Edit Client</Text>

          {/* Existing files display */}
          <View style={{ marginBottom: 20 }}>
            {existingFiles.photoUpload && (
              <Image source={{ uri: existingFiles.photoUpload }} style={styles.image} />
            )}
            {existingFiles.aadhaar && (
              <Image source={{ uri: existingFiles.aadhaar }} style={styles.image} />
            )}
            {existingFiles.pan && (
              <Image source={{ uri: existingFiles.pan }} style={styles.image} />
            )}
            {existingFiles.resume && (
              <TouchableOpacity onPress={() => Linking.openURL(existingFiles.resume)}>
                <Text style={styles.link}>View Existing Resume</Text>
              </TouchableOpacity>
            )}
          </View>

          {renderInput('Name', 'name')}

          {/* Gender Picker */}
          <Text style={styles.label}>Gender</Text>
          <Picker
            selectedValue={client.gender}
            onValueChange={(v) => setClient({ ...client, gender: v })}
            style={styles.picker}
          >
            <Picker.Item label="Male" value="Male" />
            <Picker.Item label="Female" value="Female" />
            <Picker.Item label="Other" value="Other" />
          </Picker>

          {/* Date of Birth */}
          <DateField
            label="Date of Birth"
            value={client.dob}
            onChange={(v) => setClient({ ...client, dob: v })}
          />

          {renderInput('ID Card No', 'id_card_no')}
          {renderInput('Blood Group', 'blood_group')}
          {renderInput('Bank Account No', 'bank_ac_no')}
          {renderInput('IFSC', 'ifsc')}
          {renderInput('Permanent Location', 'permanent_location')}
          {renderInput('Current Location', 'current_location')}
          {renderInput('Telephone', 'telephone', 'phone-pad')}
          {renderInput('Mobile', 'mobile', 'phone-pad')}
          {renderInput('Email', 'email', 'email-address')}
          {renderInput('Password', 'password', 'default', true)}
          {renderInput('Confirm Password', 'confirm_password', 'default', true)}
          {renderInput('Designation', 'designation')}

          {/* Account Type Picker */}
          <Text style={styles.label}>Account Type</Text>
          <Picker
            selectedValue={client.account_type}
            onValueChange={(v) => setClient({ ...client, account_type: v })}
            style={styles.picker}
          >
            <Picker.Item label="Client" value="Client" />
            <Picker.Item label="Employee" value="Employee" />
            <Picker.Item label="Admin" value="Admin" />
          </Picker>

          {/* Status Picker */}
          <Text style={styles.label}>Status</Text>
          <Picker
            selectedValue={client.status}
            onValueChange={(v) => setClient({ ...client, status: v })}
            style={styles.picker}
          >
            <Picker.Item label="Active" value="Active" />
            <Picker.Item label="Inactive" value="Inactive" />
          </Picker>

          {/* Join Date */}
          <DateField
            label="Join Date"
            value={client.join_date}
            onChange={(v) => setClient({ ...client, join_date: v })}
          />

          {/* File Pickers */}
          <TouchableOpacity style={styles.fileBtn} onPress={() => pickFile('photoUpload')}>
            <Text style={styles.fileText}>
              {files.photoUpload?.name || 'Choose New Photo'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.fileBtn} onPress={() => pickFile('aadhaar')}>
            <Text style={styles.fileText}>
              {files.aadhaar?.name || 'Choose New Aadhaar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.fileBtn} onPress={() => pickFile('pan')}>
            <Text style={styles.fileText}>
              {files.pan?.name || 'Choose New PAN'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.fileBtn} onPress={() => pickFile('resume')}>
            <Text style={styles.fileText}>
              {files.resume?.name || 'Choose New Resume'}
            </Text>
          </TouchableOpacity>

          <Button title="Update Client" onPress={handleUpdate} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingBottom: 40,
  },
  innerContainer: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  heading: { fontSize: 20, marginBottom: 10, fontWeight: 'bold' },
  label: { marginTop: 10, marginBottom: 4, fontWeight: 'bold' },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 8,
    marginBottom: 10, borderRadius: 5,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    borderRadius: 5,
  },
  image: {
    width: 150, height: 150, marginBottom: 10,
    borderRadius: 10, borderColor: '#ccc', borderWidth: 1,
  },
  fileBtn: {
    borderWidth: 1, borderColor: '#666', padding: 10,
    marginBottom: 10, borderRadius: 5, backgroundColor: '#eee',
  },
  fileText: { color: '#333' },
  link: { color: 'blue', textDecorationLine: 'underline', marginBottom: 10 },
});

export default EditClient;
