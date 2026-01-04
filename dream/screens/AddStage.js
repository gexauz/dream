import React, { useState } from 'react';
import {
  View, Text, TextInput, Button, StyleSheet, Alert, ScrollView,
  Image, TouchableOpacity, ActivityIndicator
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRoute, useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Toast from 'react-native-root-toast';
import { API_URL } from '../config';

const AddStage = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { projectId } = route.params;

  const [stageName, setStageName] = useState('');
  const [notes, setNotes] = useState('');
  const [customerQuery, setCustomerQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [imageUri, setImageUri] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Camera roll permission is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleDateChange = (event, date) => {
    setShowDatePicker(false);
    if (date) setSelectedDate(date);
  };

  const handleSubmit = async () => {
    if (!stageName) {
      Alert.alert('Validation Error', 'Please enter stage name');
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('project_id', projectId);
    formData.append('stage_name', stageName);
    formData.append('notes', notes);
    formData.append('customer_query', customerQuery);
    formData.append('stage_date', selectedDate.toISOString().split('T')[0]);

    if (imageUri) {
      const fileName = imageUri.split('/').pop();
      const fileType = fileName.split('.').pop();
      formData.append('stage_pic', {
        uri: imageUri,
        name: fileName,
        type: `image/${fileType}`,
      });
    }

    try {
      const res = await fetch(`${API_URL}addStage.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'multipart/form-data' },
        body: formData,
      });

      const text = await res.text();
      const json = JSON.parse(text);

      if (json.success) {
        Toast.show(json.message, { duration: Toast.durations.SHORT, position: Toast.positions.BOTTOM });
        navigation.goBack();
      } else {
        Alert.alert('Error', json.message);
      }
    } catch (err) {
      Alert.alert('Error', 'Something went wrong!');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Project Stage</Text>

      <Text style={styles.label}>Stage Name</Text>
      <TextInput style={styles.input} value={stageName} onChangeText={setStageName} placeholder="e.g., Foundation" />

      <Text style={styles.label}>Notes</Text>
      <TextInput style={styles.input} value={notes} onChangeText={setNotes} placeholder="Optional notes" multiline />

      <Text style={styles.label}>Customer Query</Text>
      <TextInput style={styles.input} value={customerQuery} onChangeText={setCustomerQuery} placeholder="Optional" multiline />

      <Text style={styles.label}>Stage Date</Text>
      <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
        <Text>{selectedDate.toDateString()}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker value={selectedDate} mode="date" display="default" onChange={handleDateChange} />
      )}

      <Text style={styles.label}>Upload Stage Image</Text>
      <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
        <Text style={styles.uploadText}>Choose Image</Text>
      </TouchableOpacity>
      {imageUri && <Image source={{ uri: imageUri }} style={styles.previewImage} />}

      {isSubmitting ? (
        <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 20 }} />
      ) : (
        <Button title="Add Stage" onPress={handleSubmit} color="#2196F3" />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  label: { marginTop: 15, marginBottom: 5, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#aaa', padding: 10, borderRadius: 5 },
  uploadButton: { backgroundColor: '#ddd', padding: 10, alignItems: 'center', borderRadius: 5 },
  uploadText: { color: '#333' },
  previewImage: { width: '100%', height: 200, marginTop: 10, borderRadius: 5 },
  dateButton: { borderWidth: 1, borderColor: '#aaa', padding: 10, borderRadius: 5, backgroundColor: '#f0f0f0' },
});

export default AddStage;
