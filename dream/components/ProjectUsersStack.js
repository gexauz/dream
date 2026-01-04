import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProjectUsersList from '../screens/ProjectUsersList';
import AddProjectUser from '../screens/AddProjectUser';

const Stack = createNativeStackNavigator();

const ProjectUsersStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#3d1e00' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen
      name="ProjectUsersList"
      component={ProjectUsersList}
      options={{ title: 'Project Users' }}
    />
    <Stack.Screen
      name="AddProjectUser"
      component={AddProjectUser}
      options={{ title: 'Add Project User' }}
    />
  </Stack.Navigator>
);

export default ProjectUsersStack;
