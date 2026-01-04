import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ClientsList from '../screens/Clients';
import AddClient from '../screens/AddClient';
import EditClient from '../screens/EditClient';
import ClientDetails from '../screens/ClientDetails';
import AddProject from '../screens/AddProject'; // ✅ Import this
import ProjectDetails from '../screens/ProjectDetails';  // ← import it

const Stack = createNativeStackNavigator();

const ClientsStack = () => (
  <Stack.Navigator initialRouteName="Clients">
    <Stack.Screen
      name="Clients"
      component={ClientsList}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="AddClient"
      component={AddClient}
      options={{ title: 'Add Client' }}
    />
    <Stack.Screen
      name="AddProject"
      component={AddProject}
      options={{ title: 'Add Project' }}
    />
     <Stack.Screen 
        name="ProjectDetails" 
        component={ProjectDetails} 
        options={{ title: 'Project Details' }}   // ← register it here
      />
    <Stack.Screen
      name="ClientDetails"
      component={ClientDetails}
      options={{ title: 'Client Details' }}
    />
    <Stack.Screen
      name="EditClient"
      component={EditClient}
      options={{ title: 'Edit Client' }}
    />
  </Stack.Navigator>
);

export default ClientsStack;
