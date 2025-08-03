import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '../config';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    fetch(`${API_URL}/getTasks.php`)
      .then((res) => res.json())
      .then((data) => {
        console.log('Fetched tasks:', data); // helpful for debugging
        setTasks(data.tasks || data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error('API error:', error);
        setLoading(false);
      });
  }, []);

  const getInitials = (name = '') =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
  });
};


const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case 'completed':
      return '#4CAF50';    // Modern green
    case 'in progress':
      return '#FFA500';    // Vibrant orange
    case 'pending':
      return '#9E9E9E';    // Cool grey
    case 'cancelled':
      return '#F44336';    // Bright red
    default:
      return '#607D8B';    // Default: blue-grey
  }
};


  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return '#dc3545';
      case 'medium': return '#ffc107';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

const renderItem = ({ item }) => (
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
  >
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.projectName}>{item.project_name}</Text>
          <Text style={[styles.badgeText, { color: getPriorityColor(item.priority) }]}>
            {item.priority}
          </Text>
        </View>
      </View>

      <View style={styles.right}>
        <View style={[styles.badge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.badgeText}>{item.status}</Text>
        </View>
        <Text style={styles.date}>{formatDate(item.date)}</Text>
      </View>
    </View>
  </TouchableOpacity>
);


  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default Tasks;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
  },
  card: {
  backgroundColor: '#f9f9f9',
  borderRadius: 12,
  paddingVertical: 12,
  paddingHorizontal: 12,
  marginBottom: 12,
  flexDirection: 'row',
  justifyContent: 'space-between',
  elevation: 2,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
  transition: 'background-color 0.3s ease',
},

  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    backgroundColor: '#2d2d85',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d2d85',
  },
  projectName: {
    color: '#555',
    fontSize: 13,
  },
  person: {
    fontSize: 13,
    color: '#888',
  },
  right: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginVertical: 2,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    textTransform: 'capitalize',
  },
  date: {
    fontSize: 13,
    color: '#555',
    marginTop: 4,
  },
});
