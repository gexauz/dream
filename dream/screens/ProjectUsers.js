import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  Modal,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { API_URL } from '../config';

const ProjectUsers = () => {
  const [projectUsers, setProjectUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [accountTypes, setAccountTypes] = useState([]);
  const [designations, setDesignations] = useState([]);

  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    project_id: '',
    user_id: '',
    account_type_id: '',
    designation_id: '',
    can_view: true,
    can_edit: false,
  });

  // Load dropdown data and project users
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const [projectsRes, usersRes, accTypeRes, designRes, projUsersRes] = await Promise.all([
        fetch(`${API_URL}/Projects.php`),
        fetch(`${API_URL}/getUsers.php`),
        fetch(`${API_URL}/getAccountTypes.php`),
        fetch(`${API_URL}/getDesignations.php`),
        fetch(`${API_URL}/getProjectUsers.php`)
      ]);

      const [projectsData, usersData, accTypeData, designData, projUsersData] = await Promise.all([
        projectsRes.json(),
        usersRes.json(),
        accTypeRes.json(),
        designRes.json(),
        projUsersRes.json(),
      ]);

      setProjects(projectsData || []);
      setUsers(usersData || []);
      setAccountTypes(accTypeData || []);
      setDesignations(designData || []);
      setProjectUsers(projUsersData || []);
    } catch (error) {
      console.error('Fetch Error:', error);
      Alert.alert('Error', 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    const { project_id, user_id, account_type_id, designation_id } = formData;
    if (!project_id || !user_id || !account_type_id || !designation_id) {
      Alert.alert('Validation', 'Please select all fields');
      return;
    }

    const url = editingUser
      ? `${API_URL}/updateProjectUser.php`
      : `${API_URL}/addProjectUser.php`;

    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      payload.append(key, value ? value.toString() : '');
    });
    if (editingUser) payload.append('id', editingUser.id);

    try {
      const response = await fetch(url, { method: 'POST', body: payload });
      const result = await response.text();
      Alert.alert('Success', result);
      setModalVisible(false);
      setEditingUser(null);
      resetForm();
      fetchInitialData();
    } catch (error) {
      console.error('Submit Error:', error);
      Alert.alert('Error', 'Failed to save record.');
    }
  };

  const handleDelete = async (id) => {
    Alert.alert('Confirm', 'Delete this record?', [
      { text: 'Cancel' },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            const response = await fetch(`${API_URL}/deleteProjectUser.php?id=${id}`);
            const result = await response.text();
            Alert.alert('Deleted', result);
            fetchInitialData();
          } catch {
            Alert.alert('Error', 'Failed to delete.');
          }
        },
      },
    ]);
  };

  const openEdit = (user) => {
    setEditingUser(user);
    setFormData({
      project_id: user.project_id,
      user_id: user.user_id,
      account_type_id: user.account_type_id,
      designation_id: user.designation_id,
      can_view: user.can_view === '1',
      can_edit: user.can_edit === '1',
    });
    setModalVisible(true);
  };

  const resetForm = () => {
    setFormData({
      project_id: '',
      user_id: '',
      account_type_id: '',
      designation_id: '',
      can_view: true,
      can_edit: false,
    });
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#8ab81b" />
      ) : (
        <ScrollView>
          {projectUsers.length === 0 ? (
            <Text style={styles.noData}>No records found.</Text>
          ) : (
            projectUsers.map((pu) => (
              <View key={pu.id} style={styles.card}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>
                    {pu.user_name || 'Unnamed User'}
                  </Text>
                  <Text style={styles.text}>
                    Project: {pu.project_name || 'N/A'}
                  </Text>
                  <Text style={styles.text}>
                    Account: {pu.account_type_name || 'N/A'}
                  </Text>
                  <Text style={styles.text}>
                    Designation: {pu.designation_name || 'N/A'}
                  </Text>
                  <Text style={styles.text}>
                    Permissions: {pu.can_view === '1' ? '👁️ View' : ''}{' '}
                    {pu.can_edit === '1' ? '✏️ Edit' : ''}
                  </Text>
                </View>
                <View style={styles.actions}>
                  <TouchableOpacity onPress={() => openEdit(pu)}>
                    <Ionicons name="create" size={20} color="#2d2d85" />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDelete(pu.id)}>
                    <Ionicons name="trash" size={20} color="red" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          resetForm();
          setModalVisible(true);
        }}
      >
        <Ionicons name="add-circle" size={26} color="#fff" />
        <Text style={styles.addButtonText}>Add Project User</Text>
      </TouchableOpacity>

      {/* Modal Form */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>
              {editingUser ? 'Edit Project User' : 'Add Project User'}
            </Text>

            {/* Dropdowns */}
           <Picker
  selectedValue={formData.project_id}
  onValueChange={(v) => setFormData({ ...formData, project_id: v })}
>
  <Picker.Item label="Select Project" value="" />
  {(projects || []).map((p) => (
    <Picker.Item
      key={p.project_id}
      label={p.project_name}
      value={p.project_id}
    />
  ))}
</Picker>


            <Picker
              selectedValue={formData.user_id}
              onValueChange={(v) => setFormData({ ...formData, user_id: v })}
            >
              <Picker.Item label="Select User" value="" />
              {users.map((u) => (
                <Picker.Item key={u.id} label={u.name} value={u.id} />
              ))}
            </Picker>

            <Picker
              selectedValue={formData.account_type_id}
              onValueChange={(v) => setFormData({ ...formData, account_type_id: v })}
            >
              <Picker.Item label="Select Account Type" value="" />
              {accountTypes.map((a) => (
                <Picker.Item key={a.id} label={a.name} value={a.id} />
              ))}
            </Picker>

            <Picker
              selectedValue={formData.designation_id}
              onValueChange={(v) => setFormData({ ...formData, designation_id: v })}
            >
              <Picker.Item label="Select Designation" value="" />
              {designations.map((d) => (
                <Picker.Item key={d.id} label={d.name} value={d.id} />
              ))}
            </Picker>

            {/* Switches */}
            <View style={styles.switchRow}>
              <Text>Can View</Text>
              <Switch
                value={formData.can_view}
                onValueChange={(v) => setFormData({ ...formData, can_view: v })}
              />
              <Text>Can Edit</Text>
              <Switch
                value={formData.can_edit}
                onValueChange={(v) => setFormData({ ...formData, can_edit: v })}
              />
            </View>

            {/* Buttons */}
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ProjectUsers;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f5f2ed',
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
  },
  title: { fontSize: 16, fontWeight: '600', color: '#443403ff' },
  text: { fontSize: 13, color: '#333' },
  actions: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#8ab81b',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 30,
    position: 'absolute',
    bottom: 15,
    right: 15,
    elevation: 4,
  },
  addButtonText: { color: '#fff', fontWeight: '600', marginLeft: 5 },
  noData: { textAlign: 'center', color: '#555', marginTop: 20 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#443403ff',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  saveButton: {
    backgroundColor: '#443403ff',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
  },
  cancelButton: {
    backgroundColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 5,
  },
  saveButtonText: { color: '#fff', textAlign: 'center', fontWeight: '600' },
  cancelButtonText: { color: '#000', textAlign: 'center', fontWeight: '500' },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
});
