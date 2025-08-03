import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import Modal from 'react-native-modal';
import { API_URL } from '../config';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

const initialLayout = { width: Dimensions.get('window').width };

const CompanyProfile = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params;

  const [loading, setLoading] = useState(true);
  const [company, setCompany] = useState({});
  const [projects, setProjects] = useState([]);
  const [index, setIndex] = useState(0);

  const [routes] = useState([
    { key: 'details', title: 'Details' },
    { key: 'insights', title: 'Insights' },
    { key: 'projects', title: 'Projects' },
  ]);

useFocusEffect(
  useCallback(() => {
    let isActive = true;

    const fetchData = async () => {
      try {
        const res = await fetch(`${API_URL}/getCompanyProfile.php?id=${id}`);
        const data = await res.json();
        if (isActive) {
          setCompany(data.company || {});
          setProjects(data.projects || []);
        }
      } catch (error) {
        console.error('Fetch error:', error);
      } finally {
        if (isActive) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isActive = false;
    };
  }, [id])
);


  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  const DetailsRoute = () => (
    <ScrollView style={styles.tabContent}>
      {[
        ['Client ID', company.client_id],
        ['Name', company.company_name],
        ['Mobile', company.company_mobile],
        ['WhatsApp', company.company_whatsapp],
        ['Email', company.company_email],
        ['GST', company.gst_number],
        ['Website', company.website],
        ['Address', company.company_address],
      ].map(([label, value], idx) => (
        <View style={styles.row} key={idx}>
          <Text style={styles.fieldLabel}>{label}</Text>
          <Text style={styles.value}>{value || '-'}</Text>
        </View>
      ))}
    </ScrollView>
  );

  const InsightsRoute = () => (
    <ScrollView style={styles.tabContent}>
      {[['Total Projects', projects.length]].map(([label, value], idx) => (
        <View style={styles.row} key={idx}>
          <Text style={styles.fieldLabel}>{label}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}
    </ScrollView>
  );

  const ProjectsRoute = () => {
    const [showFilterModal, setShowFilterModal] = useState(false);
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [selectedPriorities, setSelectedPriorities] = useState([]);

    const statusPillColors = {
      'To Do': '#f28b82',
      'In Progress': '#aecbfa',
      'On Review': '#fff475',
      'Completed': '#81c995',
      'Planned': '#e0e0e0',
    };

    const priorityPillColors = {
      Low: '#d7eaff',
      Normal: '#cde7d8',
      High: '#ffd9d9',
      Urgent: '#ffb3b3',
    };

    const filterProjects = (list) => {
      return list.filter((p) => {
        const matchType = selectedTypes.length === 0 || selectedTypes.includes(p.type);
        const matchPriority = selectedPriorities.length === 0 || selectedPriorities.includes(p.priority);
        return matchType && matchPriority;
      });
    };

    const toggleSelection = (value, setList, list) => {
      if (list.includes(value)) {
        setList(list.filter((i) => i !== value));
      } else {
        setList([...list, value]);
      }
    };

    const clearFilters = () => {
      setSelectedTypes([]);
      setSelectedPriorities([]);
    };

    const filteredProjects = filterProjects(projects);

    return (
      <ScrollView style={styles.tabContent}>
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.addProjectBtn}
            onPress={() =>
              navigation.navigate('AddProject', {
                company_id: company.id,
                client_id: company.client_id,
              })
            }>
            <Ionicons name="add-circle" size={20} color="#fff" />
            <Text style={styles.addButtonText}>Add Project</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setShowFilterModal(true)} style={styles.filterBtnRow}>
            <Ionicons name="filter" size={18} color="#2d2d85" style={{ marginRight: 4 }} />
            <Text style={styles.filterBtnText}>Filter</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.projectTable}>
          <View style={[styles.projectRow, styles.projectHeader]}>
            <Text style={[styles.cell, styles.headerCell]}>Project</Text>
            <Text style={[styles.cell, styles.headerCell]}>Status</Text>
            <Text style={[styles.cell, styles.headerCell]}>Priority</Text>
          </View>

          {filteredProjects.length > 0 ? (
            filteredProjects.map((proj) => (
              <TouchableOpacity
                key={proj.id}
                style={[styles.projectRow, { backgroundColor: '#fff' }]}
                activeOpacity={0.7}
                onPress={() => navigation.navigate('ProjectDetail', { projectId: proj.id })}
              >
                <Text style={styles.cell} numberOfLines={1}>{proj.name}</Text>
                <Text style={[styles.cell, styles.pill, { backgroundColor: statusPillColors[proj.status] || '#ccc' }]}>
                  {proj.status}
                </Text>
                <Text style={[styles.cell, styles.pill, { backgroundColor: priorityPillColors[proj.priority] || '#eee' }]}>
                  {proj.priority}
                </Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={{ padding: 12, textAlign: 'center', color: '#888' }}>No projects found</Text>
          )}
        </View>

        {/* Filter Modal */}
        <Modal isVisible={showFilterModal} onBackdropPress={() => setShowFilterModal(false)} style={styles.bottomModal}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filter Projects</Text>

            <Text style={styles.modalSubtitle}>Type</Text>
            {['Website','Social Media','Branding', 'Other'].map((type) => (
              <TouchableOpacity
                key={type}
                style={[styles.modalItem, selectedTypes.includes(type) && styles.modalItemSelected]}
                onPress={() => toggleSelection(type, setSelectedTypes, selectedTypes)}
              >
                <Text style={styles.modalText}>{type}</Text>
              </TouchableOpacity>
            ))}

            <Text style={styles.modalSubtitle}>Priority</Text>
            {['Low', 'Normal', 'High', 'Urgent'].map((priority) => (
              <TouchableOpacity
                key={priority}
                style={[styles.modalItem, selectedPriorities.includes(priority) && styles.modalItemSelected]}
                onPress={() => toggleSelection(priority, setSelectedPriorities, selectedPriorities)}
              >
                <Text style={styles.modalText}>{priority}</Text>
              </TouchableOpacity>
            ))}

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
              <TouchableOpacity onPress={clearFilters} style={styles.clearBtn}>
                <Text style={styles.clearText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowFilterModal(false)} style={styles.applyBtn}>
                <Text style={styles.applyText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    );
  };

  const renderScene = SceneMap({
    details: DetailsRoute,
    insights: InsightsRoute,
    projects: ProjectsRoute,
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#2d2d85" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.companyTitle}>{company.company_name || 'N/A'}</Text>
      </View>

      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={initialLayout}
        renderTabBar={(props) => (
          <TabBar
            {...props}
            scrollEnabled
            indicatorStyle={{ backgroundColor: '#2d2d85' }}
            style={{ backgroundColor: '#f5f5f5' }}
            activeColor="#2d2d85"
            inactiveColor="#999"
          />
        )}
      />
    </SafeAreaView>
  );
};

export default CompanyProfile;

const styles = StyleSheet.create({
  tabContent: { padding: 16, paddingBottom: 60, marginTop: 10 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  projectTable: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, overflow: 'hidden', marginBottom: 24 },
  projectRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 6, borderBottomWidth: 1, borderColor: '#eee' },
  projectHeader: { backgroundColor: '#2d2d85' },
  cell: { flex: 1, paddingHorizontal: 6, fontSize: 13, color: '#333' },
  headerCell: { fontWeight: 'bold', color: '#fff', fontSize: 13 },
  addProjectBtn: { flexDirection: 'row', backgroundColor: '#2d2d85', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8, alignItems: 'center' },
  addButtonText: { color: '#fff', fontWeight: '600', marginLeft: 6 },
  filterBtnRow: { flexDirection: 'row', backgroundColor: '#e4e4e4', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8, alignItems: 'center' },
  filterBtnText: { fontWeight: '600', color: '#2d2d85' },
  bottomModal: { justifyContent: 'flex-end', margin: 0 },
  modalContent: { backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#2d2d85' },
  modalSubtitle: { fontWeight: '600', marginTop: 16, marginBottom: 6, color: '#444' },
  modalItem: { paddingVertical: 8, paddingHorizontal: 12, borderWidth: 1, borderColor: '#ccc', borderRadius: 20, marginBottom: 8 },
  modalItemSelected: { backgroundColor: '#2d2d85', borderColor: '#2d2d85' },
  modalText: { color: '#2d2d85', fontWeight: '600' },
  clearBtn: { backgroundColor: '#ccc', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 10 },
  clearText: { color: '#000', fontWeight: '600' },
  applyBtn: { backgroundColor: '#2d2d85', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 10 },
  applyText: { color: '#fff', fontWeight: '600' },
  pill: { borderRadius: 12, overflow: 'hidden', textAlign: 'center', fontWeight: '600', color: '#333', paddingVertical: 4, paddingHorizontal: 10, fontSize: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 0.5, borderColor: '#ccc' },
  fieldLabel: { fontWeight: '600', fontSize: 14, color: '#444', width: '45%' },
  value: { fontSize: 14, color: '#2d2d85', fontWeight: 'bold', textAlign: 'right', width: '50%' },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 40, paddingBottom: 10, backgroundColor: '#f0f4ff', borderBottomWidth: 1, borderColor: '#ddd', justifyContent: 'space-between' },
  backButton: { flexDirection: 'row', alignItems: 'center' },
  backText: { marginLeft: 6, fontSize: 16, color: '#2d2d85', fontWeight: '600' },
  companyTitle: { fontSize: 16, fontWeight: 'bold', color: '#2d2d85', flexShrink: 1, textAlign: 'right' },
});
