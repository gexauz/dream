import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Dashboard from '../screens/Dashboard';
import ProjectsStack from '../components/ProjectsStack';
import ClientsStack from '../components/ClientsStack';
import EmployeeStack from '../components/EmployeeStack';
import ProjectUsersStack from '../components/ProjectUsersStack';

import Report from '../screens/Report';
import Settings from '../screens/Settings';
import ProjectFileGroup from '../screens/ProjectFileGroup';
import Sidebar from '../components/Sidebar';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Dashboard"
      drawerContent={(props) => <Sidebar {...props} />}
      screenOptions={({ navigation }) => ({
        headerStyle: { backgroundColor: '#ecbf4c' },
        headerTintColor: '#3d1e00',
        headerLeft: () => (
          <TouchableOpacity
            onPress={() => navigation.openDrawer()}
            style={{ marginLeft: 5 }}
          >
            <Ionicons name="menu" size={28} color="#3d1e00" />
          </TouchableOpacity>
        ),
      })}
    >
      <Drawer.Screen name="Dashboard" component={Dashboard} />
      <Drawer.Screen name="Projects" component={ProjectsStack} />
      <Drawer.Screen name="Clients" component={ClientsStack} />
      <Drawer.Screen name="Employees" component={EmployeeStack} />
      <Drawer.Screen name="Report" component={Report} />
       <Drawer.Screen name="ProjectUsersStack" component={ProjectUsersStack} options={{ title: 'Project Users' }} />
      <Drawer.Screen name="ProjectFileGroup" component={ProjectFileGroup} options={{ title: 'Project File Group' }} />
  
      <Drawer.Screen name="Settings" component={Settings} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
