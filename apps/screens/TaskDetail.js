import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '../config';
import { FontAwesome5, MaterialCommunityIcons, Feather } from '@expo/vector-icons';

const TaskDetail = ({ route }) => {
  const { taskId } = route.params;
  const navigation = useNavigation();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/getTaskDetail.php?id=${taskId}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) {
          setTask(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Fetch Error:', err);
        setLoading(false);
      });
  }, [taskId]);

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 20 }} />;
  if (!task) return <Text style={styles.errorText}>Task not found</Text>;

  const formattedDate = new Date(task.date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return '#4CAF50';
      case 'in progress': return '#FFA500';
      case 'pending': return '#9E9E9E';
      case 'cancelled': return '#F44336';
      default: return '#607D8B';
    }
  };

  return (
    <>
      {/* Top Card with Project Name */}
      <View style={styles.projectCard}>
        <TouchableOpacity
          style={styles.projectRow}
          onPress={() =>
            navigation.navigate('ProjectDetail', { projectId: task.project_id })
          }
        >
          <Feather name="folder" size={20} color="#2d2d85" />
          <Text style={styles.projectTitle}>{task.project_name}</Text>
        </TouchableOpacity>
      </View>

      {/* Main Task Detail Card */}
      <View style={styles.card}>
        {/* Task Title */}
        <Text style={styles.title}>{task.name}</Text>

        {/* Description */}
        <Text style={styles.description}>{task.description}</Text>

        {/* Hours and Days */}
        <View style={styles.row}>
          <View style={styles.infoBox}>
            <FontAwesome5 name="clock" size={16} color="#555" />
            <Text style={styles.infoText}>{task.hours} hrs</Text>
          </View>
          <View style={styles.infoBox}>
            <MaterialCommunityIcons name="calendar-clock" size={18} color="#555" />
            <Text style={styles.infoText}>{task.days} days</Text>
          </View>
        </View>

        {/* Status and Date */}
        <View style={styles.rowSpace}>
          <View style={[styles.badge, { backgroundColor: getStatusColor(task.status) }]}>
            <Text style={styles.badgeText}>{task.status}</Text>
          </View>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>

        {/* Assigned To */}
        <View style={styles.assignedRow}>
          <Feather name="user" size={16} color="#444" />
          <Text style={styles.metaLeft}>{task.person}</Text>
        </View>
      </View>
    </>
  );
};

export default TaskDetail;

const styles = StyleSheet.create({
  projectCard: {
    backgroundColor: '#f4f6ff',
    padding: 16,
    margin: 16,
    borderRadius: 14,
    elevation: 2,
  },
  projectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2d2d85',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 16,
    elevation: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2d2d85',
    marginBottom: 6,
  },
  description: {
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
    lineHeight: 22,
  },
  row: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 12,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    fontSize: 15,
    color: '#333',
  },
  rowSpace: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 13,
    textTransform: 'capitalize',
  },
  date: {
    fontSize: 14,
    color: '#888',
  },
  assignedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  metaLeft: {
    fontSize: 15,
    fontWeight: '500',
    color: '#444',
  },
  errorText: {
    marginTop: 20,
    textAlign: 'center',
    color: 'red',
  },
});
