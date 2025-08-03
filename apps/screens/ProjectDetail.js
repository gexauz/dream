import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { API_URL } from '../config';
import AddTask from './AddTask';

const ProjectDetail = ({ route, navigation }) => {
  const { projectId } = route.params;
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);

  const [routes] = useState([
    { key: 'overview', title: 'Overview' },
    { key: 'tasks', title: 'Tasks' },
    { key: 'invoices', title: 'Invoices' },
  ]);
const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return '#4CAF50';
      case 'in progress': return '#FFA500';
      case 'pending': return '#9E9E9E';
      case 'cancelled': return '#F44336';
      default: return '#607D8B';
    }
  };
  const fetchProjectData = () => {
    setLoading(true);
    fetch(`${API_URL}/getProjectDetail.php?id=${projectId}`)
      .then(res => res.json())
      .then(data => {
        setProject(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProjectData();
  }, [projectId]);

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;
  if (!project || project.error) return <Text style={styles.error}>Failed to load project.</Text>;

  const OverviewRoute = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          <Ionicons name="briefcase-outline" size={18} /> {project.name}
        </Text>
        <Text style={styles.description}>{project.description}</Text>
        <View style={styles.metaRow}>
          <Ionicons name="person-outline" size={16} color="gray" />
          <Text style={styles.metaText}> Client: {project.client_name}</Text>
        </View>
        <TouchableOpacity
  style={styles.metaRow}
  onPress={() => navigation.navigate('CompanyProfile', { id: project.company_id })}
>
  <Ionicons name="business-outline" size={16} color="#2d2d85" />
  <Text style={[styles.metaText, { color: '#2d2d85', textDecorationLine: 'underline' }]}>
    Company: {project.company_name}
  </Text>
</TouchableOpacity>
e  
      </View>
    </ScrollView>
  );

const TasksRoute = () => (
  <ScrollView style={styles.tabContent}>
    {project.tasks?.length > 0 ? (
      project.tasks.map(task => (
        <TouchableOpacity
          key={task.id}
          style={styles.taskCard}
          onPress={() => navigation.navigate('TaskDetail', { taskId: task.id })}
        >
          <View style={styles.taskHeaderRow}>
            <Text style={styles.taskTitle}>
              {task.name}
            </Text>
            <Text
              style={[
                styles.taskStatus,
                { color: getStatusColor(task.status) },
              ]}
            >
              {task.status}
            </Text>
          </View>
        </TouchableOpacity>
      ))
    ) : (
      <Text style={styles.emptyText}>No tasks found.</Text>
    )}
  </ScrollView>
);


  const InvoicesRoute = () => (
    <ScrollView style={styles.tabContent}>
      {project.invoices?.length > 0 ? (
        project.invoices.map(inv => (
          <TouchableOpacity
            key={inv.id}
            style={styles.card}
            onPress={() => navigation.navigate('InvoiceDetail', { invoiceId: inv.id })}
          >
            <Text style={styles.cardTitle}>
              <Ionicons name="document-text-outline" size={18} /> #{inv.invoice_no}
            </Text>
            <Text style={styles.invoiceSubText}>
              <Ionicons name="business-outline" size={14} /> To: {inv.to_company || 'N/A'}
            </Text>
            <Text style={styles.invoiceSubText}>
              <MaterialIcons name="event" size={14} /> Date: {inv.invoice_date || '-'} | Due: {inv.due_date || '-'}
            </Text>
          </TouchableOpacity>
        ))
      ) : (
        <Text style={styles.emptyText}>No invoices found.</Text>
      )}
    </ScrollView>
  );

  const renderScene = SceneMap({
    overview: OverviewRoute,
    tasks: TasksRoute,
    invoices: InvoicesRoute,
  });

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#2d2d85" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{project.name}</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tabs */}
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: Dimensions.get('window').width }}
        renderTabBar={props => (
          <TabBar
            {...props}
            indicatorStyle={{ backgroundColor: '#2d2d85' }}
            style={{ backgroundColor: '#f5f5f5' }}
            activeColor="#2d2d85"
            inactiveColor="gray"
            labelStyle={{ fontWeight: '600' }}
          />
        )}
      />

      {/* FAB */}
      {index === 1 && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      )}

      {/* Add Task Modal */}
      <AddTask
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        projectId={projectId}
        onSuccess={fetchProjectData}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  error: { color: 'red', textAlign: 'center', marginTop: 20 },
  tabContent: { padding: 15 },
  emptyText: { color: 'gray', textAlign: 'center', marginTop: 20 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginTop: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    color: '#2d2d85',
    marginHorizontal: 10,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  description: { fontSize: 15, color: '#444', marginBottom: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  metaText: { fontSize: 14, color: 'gray', marginLeft: 4 },
  taskCard: {
    backgroundColor: '#fff',
    marginVertical: 6,
    padding: 12,
    borderRadius: 10,
    elevation: 2,
  },
  taskHeaderRow: { flexDirection: 'row', justifyContent: 'space-between' },
  taskTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  taskStatus: { fontSize: 15, fontWeight: 'bold' },
  taskDescription: { fontSize: 14, color: '#666', marginVertical: 4 },
  taskMetaRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  taskMeta: { fontSize: 13, color: '#444', marginTop: 2 },
  invoiceSubText: { fontSize: 14, color: 'gray', marginTop: 4 },

  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#2d2d85',
    padding: 18,
    borderRadius: 50,
    elevation: 5,
  },
});

export default ProjectDetail;
