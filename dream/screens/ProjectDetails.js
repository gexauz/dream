import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import PagerView from 'react-native-pager-view';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { API_URL } from '../config';
import styles from '../styles/commonStyles';

// ✅ Import tab components
import WorkTab from './WorkTab';
import StagesTab from './StagesTab';
import DetailsTab from './DetailsTab';
import FilesTab from './FilesTab';

const TAB_LABELS = ['Work', 'Stages', 'Details', 'Files'];

const ProjectDetails = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { projectId } = route.params;

  const [data, setData] = useState({ project: null, stages: [], work_modules: [], files: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(0);
  const pagerRef = useRef(null);

  // Fetch project details when screen is focused
  useFocusEffect(
    useCallback(() => {
      const fetchProject = async () => {
        try {
          setIsLoading(true);
          const res = await fetch(`${API_URL}projectDetails.php?id=${projectId}`);
          const json = await res.json();
          setData({
            project: json.project || null,
            stages: json.stages || [],
            work_modules: json.work_modules || [],
            files: json.files || [],
          });
        } catch (err) {
          console.error('Fetch error:', err);
          Alert.alert('Error', 'Failed to fetch project details');
        } finally {
          setIsLoading(false);
        }
      };
      fetchProject();
    }, [projectId])
  );

  const { project, stages, work_modules, files } = data;

  if (isLoading)
    return <ActivityIndicator size="large" style={{ marginTop: 20 }} />;

  if (!project)
    return <Text style={{ textAlign: 'center', marginTop: 20 }}>No project details found.</Text>;

  return (
    <View style={styles.container}>
      {/* Tabs Row */}
      <View style={styles.tabsRow}>
        {TAB_LABELS.map((label, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              setPage(index);
              pagerRef.current?.setPage(index);
            }}
            style={[
              styles.tabBtn,
              page === index ? styles.tabBtnActive : styles.tabBtnInactive,
            ]}
          >
            <Text style={page === index ? styles.tabTextActive : styles.tabTextInactive}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* PagerView */}
      <PagerView
        ref={pagerRef}
        style={{ flex: 1 }}
        initialPage={0}
        onPageSelected={(e) => setPage(e.nativeEvent.position)}
      >
        <ScrollView key="0" contentContainerStyle={{ padding: 10 }}>
          <WorkTab work_modules={work_modules} navigation={navigation} projectId={projectId} />
        </ScrollView>

        <ScrollView key="1" contentContainerStyle={{ padding: 10 }}>
          <StagesTab stages={stages} navigation={navigation} projectId={projectId} />
        </ScrollView>

        <ScrollView key="2" contentContainerStyle={{ padding: 10 }}>
          <DetailsTab project={project} navigation={navigation} />
        </ScrollView>

        <ScrollView key="3" contentContainerStyle={{ padding: 10 }}>
          <FilesTab files={files} navigation={navigation} projectId={projectId} />
        </ScrollView>
      </PagerView>
    </View>
  );
};

export default ProjectDetails;
