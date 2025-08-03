import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
  Pressable,
  TextInput,
  Platform,ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '../config';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';

const FILTER_OPTIONS = {
  type: ['All', 'Website', 'Branding', 'Other'],
  priority: ['All', 'High', 'Medium', 'Low'],
  status: ['All', 'Pending', 'In Progress', 'Completed'],
};

const Projects = () => {
  const navigation = useNavigation();
  const [projects, setProjects] = useState([]);
  const [filters, setFilters] = useState({
    type: '',
    priority: '',
    status: '',
    company_id: '',
    start_date: '',
    end_date: '',
  });
  const [modalVisible, setModalVisible] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  useEffect(() => {
    fetchProjects();
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const res = await fetch(`${API_URL}/getCompanies.php`);
      const json = await res.json();
      setCompanies(json.companies || []);
    } catch (err) {
      console.error('Company load error:', err);
    }
  };

  const fetchProjects = async () => {
    try {
      const query = Object.entries(filters)
        .filter(([_, v]) => v && v !== 'All')
        .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
        .join('&');
      const res = await fetch(`${API_URL}/getProjects.php?${query}`);
      const json = await res.json();
      setProjects(json.projects || []);
    } catch (err) {
      console.error('Project fetch error:', err);
    }
  };

  const handleApplyFilters = () => {
    fetchProjects();
    setModalVisible(false);
  };

  const renderProject = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('ProjectDetail', { projectId: item.id })}
    >
      <Text style={styles.title}>{item.name}</Text>
      <View style={styles.metaRow}>
         <Text style={styles.metaText}>{item.priority}</Text>
        <Text style={[styles.statusBadge, getStatusStyle(item.status)]}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Top Bar with Filter Icon */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Projects</Text>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Ionicons name="filter" size={30} color="#2d2d85" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={projects}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderProject}
        ListEmptyComponent={<Text style={styles.empty}>No projects found</Text>}
        contentContainerStyle={{ paddingBottom: 50 , margin:5}}
      />

      {/* Filter Modal */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filters</Text>

            {Object.keys(FILTER_OPTIONS).map((key) => (
              <View key={key} style={styles.filterBlock}>
                <Text style={styles.label}>{key.charAt(0).toUpperCase() + key.slice(1)}</Text>
                <View style={styles.selectRow}>
                  {FILTER_OPTIONS[key].map((opt) => (
                    <TouchableOpacity
                      key={opt}
                      onPress={() => setFilters((prev) => ({ ...prev, [key]: opt }))}
                      style={[
                        styles.option,
                        filters[key] === opt && styles.optionSelected,
                      ]}
                    >
                      <Text style={filters[key] === opt ? styles.optionTextSelected : styles.optionText}>
                        {opt}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}

            {/* Company Filter */}
            <View style={styles.filterBlock}>
              <Text style={styles.label}>Company</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {companies.map((c) => (
                  <TouchableOpacity
                    key={c.id}
                    onPress={() => setFilters((prev) => ({ ...prev, company_id: c.id }))}
                    style={[
                      styles.option,
                      filters.company_id == c.id && styles.optionSelected,
                    ]}
                  >
                    <Text
                      style={filters.company_id == c.id ? styles.optionTextSelected : styles.optionText}
                    >
                      {c.company_name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Date Range Picker */}
            <View style={styles.filterBlock}>
              <Text style={styles.label}>Date Between</Text>
              <View style={styles.dateRow}>
                <TouchableOpacity
                  onPress={() => setShowStartPicker(true)}
                  style={styles.dateInput}
                >
                  <Text>{filters.start_date || 'Start Date'}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setShowEndPicker(true)}
                  style={styles.dateInput}
                >
                  <Text>{filters.end_date || 'End Date'}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {showStartPicker && (
              <DateTimePicker
                value={new Date()}
                mode="date"
                display="default"
                onChange={(e, selectedDate) => {
                  setShowStartPicker(false);
                  if (selectedDate)
                    setFilters((prev) => ({
                      ...prev,
                      start_date: selectedDate.toISOString().split('T')[0],
                    }));
                }}
              />
            )}
            {showEndPicker && (
              <DateTimePicker
                value={new Date()}
                mode="date"
                display="default"
                onChange={(e, selectedDate) => {
                  setShowEndPicker(false);
                  if (selectedDate)
                    setFilters((prev) => ({
                      ...prev,
                      end_date: selectedDate.toISOString().split('T')[0],
                    }));
                }}
              />
            )}

            <TouchableOpacity onPress={handleApplyFilters} style={styles.applyBtn}>
              <Text style={styles.applyText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default Projects;

const getStatusStyle = (status) => {
  switch (status) {
    case 'Pending':
      return { backgroundColor: '#facc15', color: '#000' };
    case 'In Progress':
      return { backgroundColor: '#38bdf8', color: '#fff' };
    case 'Completed':
      return { backgroundColor: '#22c55e', color: '#fff' };
    default:
      return { backgroundColor: '#e5e7eb', color: '#000' };
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  item: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    elevation: 2,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  metaText: {
    fontSize: 13,
    color: '#333',
  },
  statusBadge: {
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
    textAlign: 'center',
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#666',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  filterBlock: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
  },
  selectRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  optionSelected: {
    backgroundColor: '#2d2d85',
  },
  optionText: {
    color: '#333',
  },
  optionTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  dateInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#f9f9f9',
  },
  applyBtn: {
    backgroundColor: '#2d2d85',
    padding: 14,
    borderRadius: 6,
    marginTop: 10,
  },
  applyText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
  },
});
