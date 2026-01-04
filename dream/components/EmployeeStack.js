// EmployeeStack.js
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Employee from '../screens/Employee';
import AddEmployee from '../screens/AddEmployee';
import EditEmployee from '../screens/EditEmployee';
import EmployeeDetails from '../screens/EmployeeDetails';

const Stack = createNativeStackNavigator();

const EmployeeStack = () => (
  <Stack.Navigator initialRouteName="Employee">
   <Stack.Screen
  name="Employee"
  component={Employee}
  options={{ headerShown: false }}
/>

    <Stack.Screen
      name="AddEmployee"
      component={AddEmployee}
      options={{ headerShown: false, }}
    />
    <Stack.Screen
      name="EditEmployee"
      component={EditEmployee}
      options={{ title: 'Edit Employee' }}
    />
    <Stack.Screen
      name="EmployeeDetails"
      component={EmployeeDetails}
      options={({ route }) => ({
        title: route.params?.name || 'Employee Details',
      })}
    />
  </Stack.Navigator>
);

export default EmployeeStack;
