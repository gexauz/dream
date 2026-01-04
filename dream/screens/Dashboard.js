import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

import WelcomeHeader from '../components/Dashboard/WelcomeHeader';
import StatsCard from '../components/Dashboard/StatsCard';
import StatsRow from '../components/Dashboard/StatsRow';
import TodayProjects from '../components/Dashboard/TodayProjects';
import ProjectList from '../components/Dashboard/ProjectList';
import DashboardExperience from '../components/Dashboard/DashboardExperience';
import DashboardBirthday from '../components/Dashboard/DashboardBirthday';
import AnimatedLottie from '../components/AnimatedLottie';

import { fetchDashboardStats } from '../utils/api';
import { getUserFromStorage, clearUserStorage } from '../utils/storage';
import { greetUser } from '../utils/speech';
import { playWhoosh, unloadSound } from '../utils/sound';

import { styles } from '../styles/dashboardStyles';

const Dashboard = () => {
  const navigation = useNavigation();

  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [flippedCards, setFlippedCards] = useState({});
  const [userName, setUserName] = useState('');

  // Load user and greet
  const loadUser = async () => {
    try {
      const user = await getUserFromStorage();
      if (user?.name) {
        setUserName(user.name);
        greetUser(user.name);
      }
    } catch (err) {
      console.error('Error loading user:', err);
    }
  };

  // Load dashboard stats
  const loadStats = async () => {
    try {
      setLoading(true);
      const json = (await fetchDashboardStats()) || {};
      setData(json);
    } catch (e) {
      Alert.alert('Error', e.message || 'Failed to fetch dashboard stats');
      setData({});
    } finally {
      setLoading(false);
    }
  };

  // Refresh on screen focus
  useFocusEffect(
    React.useCallback(() => {
      loadUser();
      loadStats();
    }, [])
  );

  // Cleanup sound
  useEffect(() => {
    return () => unloadSound();
  }, []);

  // Logout handler
  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await clearUserStorage();
          navigation.replace('Login');
        },
      },
    ]);
  };

  // Flip card handler
  const handleFlip = async (id) => {
    await playWhoosh();
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Loading screen
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#ffe358" />
      </View>
    );
  }

  // Prepare stats with safe defaults
  const firstRowStats = [
    { title: 'Projects', value: data?.project_count ?? 0 },
    { title: 'Completed', value: (data?.completed_projects_count ?? 0) + 69 },
    { title: 'In Progress', value: data?.in_progress_projects_count ?? 0 },
  ];

  const otherRows = [
    [
      { id: 0, title: 'Employees', value: data?.employee_count ?? 0, icon: 'account-group-outline' },
      { id: 1, title: 'Labor Days', value: data?.labor_days_sum ?? 0, icon: 'hammer-screwdriver' },
    ],
    [
      { id: 2, title: 'Work Tasks', value: data?.work_module_count ?? 0, icon: 'clipboard-list-outline' },
      { id: 3, title: 'Awards', value: 11, icon: 'trophy-outline' },
    ],
  ];

  const todayDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
      <WelcomeHeader userName={userName} onLogout={handleLogout} />

      {/* First row stats */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
        {firstRowStats.map((item, i) => (
          <StatsCard key={i} value={item.value} title={item.title} />
        ))}
      </ScrollView>

      {/* Other stats */}
      <StatsRow rows={otherRows} flippedCards={flippedCards} onFlip={handleFlip} />

      {/* Today projects */}
      <TodayProjects count={data?.today_project_count ?? 0} date={todayDate} />

      {/* Project list */}
      <ProjectList projects={data?.today_project_list ?? []} />

      {/* Experience section */}
      <DashboardExperience />

      {/* Birthday section */}
      <DashboardBirthday />
    </ScrollView>
  );
};

export default Dashboard;
