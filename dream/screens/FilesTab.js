// FilesTab.js
import React, { useEffect, useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../config';

import UploadFiles from './UploadFiles';
import DisplayFiles from './DisplayFiles';

const FilesTab = ({ project }) => {
  const [fileTypes, setFileTypes] = useState([]);
  const [projectFiles, setProjectFiles] = useState([]);
  const [userData, setUserData] = useState({
    user_id: null,
    account_type_id: null,
    designation_id: null
  });

  // Load user data
  const loadUserData = async () => {
    const user_id = await AsyncStorage.getItem('user_id');
    const account_type_id = await AsyncStorage.getItem('account_type_id');
    const designation_id = await AsyncStorage.getItem('designation_id');
    setUserData({ user_id, account_type_id, designation_id });
  };

  // File types
  useEffect(() => {
    fetch(`${API_URL}/uploadProjectFile.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setFileTypes(data.file_types);
      })
      .catch(console.error);
  }, []);

  // Load user
  useEffect(() => {
    loadUserData();
  }, []);

  // Fetch files
  const fetchProjectFiles = async () => {
    if (!project?.project_id || !userData.user_id) return;

    const url =
      `${API_URL}/getProjectFiles.php` +
      `?project_id=${project.project_id}` +
      `&user_id=${userData.user_id}` +
      `&account_type_id=${userData.account_type_id}` +
      `&designation_id=${userData.designation_id}`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.success) setProjectFiles(data.files);
      else Alert.alert('Error', data.message || 'Failed to fetch files');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to fetch files');
    }
  };

  // Load files when project or user changes
  useEffect(() => {
    fetchProjectFiles();
  }, [project?.project_id, userData]);

  return (
    <ScrollView style={{ padding: 10 }}>
      <UploadFiles
        project={project}
        fileTypes={fileTypes}
        userData={userData}
        onUploadSuccess={fetchProjectFiles}
      />

      <DisplayFiles projectFiles={projectFiles} />
    </ScrollView>
  );
};

export default FilesTab;
