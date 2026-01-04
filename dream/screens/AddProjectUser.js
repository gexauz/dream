import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { API_URL } from '../config';

const AddProjectUser = ({ route, navigation }) => {
  const editingUser = route.params?.user || null;

  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [accountTypes, setAccountTypes] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [filteredDesignations, setFilteredDesignations] = useState([]);

  const [formData, setFormData] = useState({
    project_id: '',
    user_id: '',
    account_type_id: '',
    designation_id: '',
  });

  useEffect(() => {
    fetchDropdownData();

    if (editingUser) {
      setFormData({
        project_id: editingUser.project_id,
        user_id: editingUser.user_id,
        account_type_id: editingUser.account_type_id,
        designation_id: editingUser.designation_id,
      });
    }
  }, []);

  // ✅ Fetch dropdown data from single PHP endpoint
  const fetchDropdownData = async () => {
    try {
      const res = await fetch(`${API_URL}/getProjectsUsersData.php`);
      const data = await res.json();

      setProjects(data.projects || []);
      setUsers(data.users || []);
      setAccountTypes(data.account_types || []);
      setDesignations(data.designations || []);
    } catch (error) {
      console.error('Dropdown Error:', error);
      Alert.alert('Error', 'Failed to load dropdown data.');
    }
  };

  // ✅ When Account Type changes, filter Designations dynamically
  useEffect(() => {
    if (formData.account_type_id) {
      const filtered = designations.filter(
        (d) => d.account_type_id == formData.account_type_id
      );
      setFilteredDesignations(filtered);
      setFormData((prev) => ({ ...prev, designation_id: '' }));
    } else {
      setFilteredDesignations([]);
    }
  }, [formData.account_type_id]);

  const handleSubmit = async () => {
    const { project_id, user_id, account_type_id, designation_id } = formData;

    if (!project_id || !user_id ) {
      Alert.alert('Validation', 'Please select all fields.');
      return;
    }

    const url = editingUser
      ? `${API_URL}/updateProjectUser.php`
      : `${API_URL}/addProjectUser.php`;

    const payload = new FormData();
    payload.append('project_id', project_id);
    payload.append('user_id', user_id);
    payload.append('account_type_id', account_type_id);
    payload.append('designation_id', designation_id);
    if (editingUser) payload.append('id', editingUser.id);

    try {
      const response = await fetch(url, { method: 'POST', body: payload });
      const result = await response.text();
      Alert.alert('Success', result);
      navigation.goBack();
    } catch (error) {
      console.error('Submit Error:', error);
      Alert.alert('Error', 'Failed to save record.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>
        {editingUser ? 'Edit Project User' : 'Add Project User'}
      </Text>

      {/* ✅ Project Picker */}
      <Picker
        selectedValue={formData.project_id}
        onValueChange={(v) => setFormData({ ...formData, project_id: v })}
      >
        <Picker.Item label="Select Project" value="" />
        {projects.map((p) => (
          <Picker.Item key={p.project_id} label={p.project_name} value={p.project_id} />
        ))}
      </Picker>

      {/* ✅ User Picker */}
      <Picker
        selectedValue={formData.user_id}
        onValueChange={(v) => setFormData({ ...formData, user_id: v })}
      >
        <Picker.Item label="Select User" value="" />
        {users.map((u) => (
          <Picker.Item key={u.user_id} label={u.name} value={u.user_id} />
        ))}
      </Picker>

      {/* ✅ Account Type Picker */}
      <Picker
        selectedValue={formData.account_type_id}
        onValueChange={(v) => setFormData({ ...formData, account_type_id: v })}
      >
        <Picker.Item label="Select Account Type" value="" />
        {accountTypes.map((a) => (
          <Picker.Item key={a.id} label={a.type_name} value={a.id} />
        ))}
      </Picker>

      {/* ✅ Dependent Designation Picker */}
      <Picker
        selectedValue={formData.designation_id}
        onValueChange={(v) => setFormData({ ...formData, designation_id: v })}
        enabled={filteredDesignations.length > 0}
      >
        <Picker.Item label="Select Designation" value="" />
        {filteredDesignations.map((d) => (
          <Picker.Item key={d.id} label={d.designation_name} value={d.id} />
        ))}
      </Picker>

      {/* ✅ Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
        <Text style={styles.saveButtonText}>Save</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AddProjectUser;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 15 },
  header: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d2d85',
    textAlign: 'center',
    marginBottom: 15,
  },
  saveButton: {
    backgroundColor: '#2d2d85',
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
  },
  saveButtonText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
});
