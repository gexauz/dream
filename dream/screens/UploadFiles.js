import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Picker } from '@react-native-picker/picker';
import { API_URL } from '../config';
import styles from '../styles/commonStyles';

const UploadFiles = ({ project, userData, fileTypes, onUploadSuccess }) => {
  const [selectedType, setSelectedType] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const pickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
      });

      if (result.assets?.length > 0) {
        const file = result.assets[0];
        setSelectedFile({
          uri: file.uri,
          name: file.name,
          type: 'application/pdf',
        });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpload = async () => {
    if (!selectedType) return Alert.alert('Error', 'Select file type');
    if (!selectedFile) return Alert.alert('Error', 'Choose file');

    setLoading(true);

    const formData = new FormData();
    formData.append('project_id', project.project_id);
    formData.append('type_file', selectedType);
    formData.append('file', selectedFile);

    try {
      const response = await fetch(`${API_URL}/uploadProjectFile.php`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        Alert.alert('Success', 'PDF uploaded successfully');
        setSelectedType('');
        setSelectedFile(null);
        onUploadSuccess();
      } else {
        Alert.alert('Error', result.message || 'Upload failed');
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View
      style={{
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 15,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Upload Project PDF</Text>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        {/* File Type Dropdown */}
        <View
          style={{
            flex: 1.2,
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 8,
            backgroundColor: '#fafafa',
          }}
        >
          <Picker selectedValue={selectedType} onValueChange={setSelectedType}>
            <Picker.Item label="Select Type" value="" />
            {fileTypes.map((t) => (
              <Picker.Item key={t.id} label={t.file_type_name} value={t.id} />
            ))}
          </Picker>
        </View>

        {/* Choose File Button */}
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: '#2d2d85',
            paddingVertical: 10,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={pickFile}
        >
          <Text
            style={{
              color: '#fff',
              fontWeight: '600',
              fontSize: 13,
            }}
            numberOfLines={1}
          >
            {selectedFile ? selectedFile.name : 'Choose PDF'}
          </Text>
        </TouchableOpacity>

        {/* Upload Button */}
        <TouchableOpacity
          style={{
            flex: 0.6,
            backgroundColor: '#8ab81b',
            paddingVertical: 10,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: loading ? 0.7 : 1,
          }}
          onPress={handleUpload}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text
              style={{
                color: '#fff',
                fontWeight: '700',
                fontSize: 13,
              }}
            >
              Upload
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default UploadFiles;
