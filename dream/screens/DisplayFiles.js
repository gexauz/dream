import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '../config';
import styles from '../styles/commonStyles';

const DisplayFiles = ({ projectFiles }) => {
  const navigation = useNavigation();

  const openPDF = (fileName) => {
    const url = `${API_URL}/uploads/project_files/${fileName}`;

    navigation.navigate("PDFViewer", {
      uri: url,     // Pass URL to PDFViewer.js
    });
  };

  return (
    <ScrollView style={{ backgroundColor: '#fff', borderRadius: 15, padding: 15 }}>
      <Text style={[styles.sectionTitle, { marginBottom: 10 }]}>Uploaded PDFs</Text>

      {projectFiles.length === 0 ? (
        <Text style={{ color: '#777' }}>No PDFs uploaded yet.</Text>
      ) : (
        projectFiles.map((file, i) => (
          <TouchableOpacity
            key={i}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 8,
              borderBottomWidth: 0.5,
              borderBottomColor: '#eee',
            }}
            onPress={() => openPDF(file.file_name)}
          >
            <MaterialCommunityIcons name="file-pdf-box" size={24} color="#e74c3c" />
            <Text style={{ marginLeft: 10, flex: 1 }}>
              {file.file_type_name} - {file.file_name}
            </Text>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
};

export default DisplayFiles;
