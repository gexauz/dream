// components/ProjectUsersTab.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Button,
  Alert,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { API_URL } from '../config';
import { Ionicons } from '@expo/vector-icons';

export default function ProjectUsersTab({ navigation }) {
  const [assignedUsers, setAssignedUsers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchAssignedUsers();
  }, []);

  // ✅ Fetch project users from the same endpoint
  const fetchAssignedUsers = async () => {
    try {
      setRefreshing(true);
      const res = await fetch(`${API_URL}/getProjectsUsersData.php`);
      const data = await res.json();
      setAssignedUsers(data.project_users || []);
    } catch (err) {
      console.error('Fetch error:', err);
      Alert.alert('Error', 'Failed to load assigned users.');
    } finally {
      setRefreshing(false);
    }
  };

  // ✅ Delete user
  const deleteProjectUser = (id) => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to remove this user?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const res = await fetch(`${API_URL}/deleteProjectUser.php`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
              });
              const data = await res.json();

              if (data.success) {
                Alert.alert('Deleted', 'User removed successfully.');
                fetchAssignedUsers();
              } else {
                Alert.alert('Error', data.message || 'Failed to delete user.');
              }
            } catch (err) {
              console.error('Delete error:', err);
              Alert.alert('Error', 'Network or server error.');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Assigned Project Users</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddProjectUser')}
        >
          <Ionicons name="add-circle" size={24} color="#4CAF50" />
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={assignedUsers}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchAssignedUsers} />
        }
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{item.user_name}</Text>
              <Text style={styles.userDetails}>
                {item.project_name} • {item.designation_name} ({item.account_type_name})
              </Text>
              <Text style={styles.dateText}>
                Assigned on {item.assigned_at?.split(' ')[0]}
              </Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => navigation.navigate('AddProjectUser', { user: item })}
              >
                <Ionicons name="create-outline" size={20} color="#2d2d85" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteProjectUser(item.id)}
              >
                <Ionicons name="trash-outline" size={20} color="red" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No users assigned yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: '700', color: '#4f3d03ff' },

  addButton: { flexDirection: 'row', alignItems: 'center' },
  addButtonText: { marginLeft: 5, color: '#4CAF50', fontWeight: '600' },

  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },

  userInfo: { flex: 1 },
  userName: { fontSize: 16, fontWeight: '700', color: '#000' },
  userDetails: { fontSize: 14, color: '#444' },
  dateText: { fontSize: 12, color: '#888', marginTop: 3 },

  actionButtons: { flexDirection: 'row', alignItems: 'center' },
  editBtn: { marginRight: 10 },
  deleteBtn: {},

  emptyText: { textAlign: 'center', color: '#888', marginTop: 30, fontSize: 14 },
});
