// components/ProjectUsersTab.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  Alert,
  StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { API_URL } from '../config';

export default function ProjectUsersTab() {
  const [projects, setProjects] = useState([]);
  const [accountTypes, setAccountTypes] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [assignedUsers, setAssignedUsers] = useState([]);

  const [selectedProject, setSelectedProject] = useState('');
  const [selectedAccountType, setSelectedAccountType] = useState('');
  const [selectedDesignation, setSelectedDesignation] = useState('');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    fetch(`${API_URL}/getProjects.php`)
      .then(res => res.json())
      .then(setProjects)
      .catch(console.error);

   fetch(`${API_URL}/getAccountTypes.php`)
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      setAccountTypes(data.account_types);
    } else {
      setAccountTypes([]);
    }
  })
  .catch(console.error);

  fetch(`${API_URL}/getDesignations.php`)
  .then(res => res.text())
  .then(text => {
    console.log('Designations API raw output:', text);
    try {
      const json = JSON.parse(text);
      if (json.success) {
        setDesignations(json.designations); // ✅ array only
      } else {
        setDesignations([]);
      }
    } catch (err) {
      console.error('Invalid JSON from getDesignations.php', err);
      setDesignations([]);
    }
  })
  .catch(console.error);

}, []);

  const fetchAssignedUsers = () => {
    fetch(`${API_URL}/getProjectUsers.php`)
      .then(res => res.json())
      .then(setAssignedUsers)
      .catch(console.error);
  };

  const addProjectUser = () => {
    if (!selectedProject || !selectedAccountType || !selectedDesignation || !userName) {
      Alert.alert('Error', 'Please fill all fields.');
      return;
    }

   fetch(`${API_URL}/addProjectUser.php`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    project_id: selectedProject,
    account_type_id: selectedAccountType,
    designation_id: selectedDesignation,
    name: userName,
  }),
})
  .then(async res => {
    const text = await res.text();
    try {
      const data = JSON.parse(text);
      console.log('Response:', data);
      return data;
    } catch {
      console.error('Invalid JSON:', text);
      throw new Error('Invalid JSON response');
    }
  })
  .then(data => {
    if (data.success) {
      Alert.alert('Success', 'User assigned to project.');
      setUserName('');
      fetchAssignedUsers();
    } else {
      Alert.alert('Error', data.message || 'Failed to assign user');
    }
  })
  .catch(err => {
    console.error('Fetch error:', err);
    Alert.alert('Error', 'Network or server error occurred.');
  });

  };

 

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assign User to Project</Text>

      {/* Project Picker */}
      <Picker
        selectedValue={selectedProject}
        onValueChange={setSelectedProject}
        style={styles.picker}
      >
        <Picker.Item label="Select Project" value="" />
        {projects.map(p => (
          <Picker.Item key={p.project_id} label={p.project_name} value={p.project_id} />
        ))}
      </Picker>

      {/* Account Type Picker */}
      <Picker
        selectedValue={selectedAccountType}
        onValueChange={setSelectedAccountType}
        style={styles.picker}
      >
        <Picker.Item label="Select Account Type" value="" />
        {accountTypes.map(a => (
          <Picker.Item key={a.id} label={a.name} value={a.id} />
        ))}
      </Picker>

      {/* Designation Picker */}
      <Picker
        selectedValue={selectedDesignation}
        onValueChange={setSelectedDesignation}
        style={styles.picker}
      >
        <Picker.Item label="Select Designation" value="" />
        {designations.map(d => (
          <Picker.Item key={d.id} label={d.name} value={d.id} />
        ))}
      </Picker>

      {/* User Name */}
      <TextInput
        style={styles.input}
        placeholder="Enter User Name"
        value={userName}
        onChangeText={setUserName}
      />

      {/* Add Button */}
      <Button title="Assign User" onPress={addProjectUser} color="#4CAF50" />

      {/* Assigned Users List */}
      <Text style={styles.listTitle}>Assigned Users</Text>
      <FlatList
        data={assignedUsers}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text>{item.name} - {item.project_name} ({item.designation_name})</Text>
            <Button title="Delete" color="red" onPress={() => deleteProjectUser(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  listTitle: { fontSize: 14, fontWeight: 'bold', marginTop: 20 },
  picker: { borderWidth: 1, borderColor: '#ccc', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10 },
  listItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, backgroundColor: '#eee', marginBottom: 5 },
});
