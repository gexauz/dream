import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Swipeable, RectButton } from 'react-native-gesture-handler';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { API_URL } from '../config';

const ClientsList = ({ navigation }) => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchClients = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/getClients.php`);
      const json = await response.json();

      if (json.status === 'success' && Array.isArray(json.data)) {
        setClients(json.data);
      } else {
        console.warn('Invalid client data structure:', json);
        setClients([]);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
      Alert.alert('Error', 'Failed to fetch clients from server.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (clientId) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this client?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            const response = await fetch(`${API_URL}/deleteClient.php?id=${clientId}`);
            const json = await response.json();
            if (json.status === 'success') {
              fetchClients();
            } else {
              Alert.alert('Error', 'Failed to delete client.');
            }
          } catch (error) {
            Alert.alert('Error', 'Could not connect to server.');
          }
        },
      },
    ]);
  };

  const renderRightActions = (item) => (
    <View style={{ flexDirection: 'row' }}>
      <RectButton
        style={[styles.rightAction, { backgroundColor: '#4CAF50' }]}
        onPress={() => navigation.navigate('EditClient', { clientId: item.user_id })}
      >
        <MaterialIcons name="edit" size={24} color="white" />
      </RectButton>
      <RectButton
        style={[styles.rightAction, { backgroundColor: '#F44336' }]}
        onPress={() => handleDelete(item.user_id)}
      >
        <MaterialIcons name="delete" size={24} color="white" />
      </RectButton>
    </View>
  );

  useFocusEffect(
    useCallback(() => {
      fetchClients();
    }, [])
  );

  return (
    <View style={styles.container}>
   <View style={styles.headerRow}>
  <Text style={styles.title}>Client List</Text>
  <TouchableOpacity
    style={styles.headerAddButton}
    onPress={() => navigation.navigate('AddClient')}
  >
    <MaterialIcons name="person-add" size={20} color="white" />
  </TouchableOpacity>
</View>



      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#4CAF50" />
        </View>
      ) : clients.length === 0 ? (
        <View style={styles.centered}>
          <Text>No clients found.</Text>
        </View>
      ) : (
        <FlatList
          data={clients}
          keyExtractor={(item, index) => `${item.user_id || 'id'}-${index}`}
         renderItem={({ item, index }) => (
  <Swipeable renderRightActions={() => renderRightActions(item)} rightThreshold={40}>
    <TouchableOpacity
      onPress={() => navigation.navigate('ClientDetails', { clientId: item.user_id })}
      style={styles.row}
    >
      <Text style={[styles.snCell, { padding: 4 }]}>{index + 1}</Text>
      <View style={styles.info}>
        <Text style={styles.name}>{item.client_name}</Text>
        <Text style={styles.details}>Project: {item.project_name || 'N/A'}</Text>
      </View>
      <TouchableOpacity
        style={styles.iconButton}
        onPress={() => navigation.navigate('AddProject', { clientId: item.user_id })}
      >
        <FontAwesome5 name="plus-circle" size={22} color="#4CAF50" />
      </TouchableOpacity>
    </TouchableOpacity>
  </Swipeable>
)}

        />
      )}

   
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerAddButton: {
    backgroundColor: '#3d1e00',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 6,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 8,
  },
  snCell: {
    width: 30,
    fontSize: 13,
    color: '#555',
  },
  info: {
    flex: 1,
    paddingHorizontal: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  details: {
    fontSize: 12,
    color: '#666',
  },
  rightAction: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 70,
  },
  iconButton: {
    marginHorizontal: 6,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});


export default ClientsList;
