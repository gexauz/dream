import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// ✅ Import screens
import Projects from '../screens/Projects';
import ProjectDetails from '../screens/ProjectDetails';
import AddWorkModule from '../screens/AddWorkModule';
import AddStage from '../screens/AddStage';
import PDFViewer from '../screens/PDFViewer';

// ✅ Tab Screens
import WorkTab from '../screens/WorkTab';
import StagesTab from '../screens/StagesTab';
import DetailsTab from '../screens/DetailsTab';

const Stack = createNativeStackNavigator(); // use native stack

const ProjectsStack = () => (
  <Stack.Navigator
  screenOptions={{
    headerStyle: { 
      backgroundColor: '#3d1e00',
      height: 20, // <- reduce height (default is ~56-80)
    },
    headerTintColor: '#fff',
    headerTitleStyle: { fontWeight: 'bold', fontSize: 12 }, // optional: smaller title
  }}
>

    {/* ✅ Project List */}
    <Stack.Screen
      name="ProjectsList"
      component={Projects}
      options={{ title: 'Projects' }}
    />

    {/* ✅ Project Details */}
    <Stack.Screen
      name="ProjectDetails"
      component={ProjectDetails}
      options={{ title: 'Project Details' }}
    />

    {/* ✅ Add or Edit Work Module */}
    <Stack.Screen
      name="AddWorkModule"
      component={AddWorkModule}
      options={{ title: 'Add Work Module' }}
    />

    {/* ✅ Add or Edit Stage */}
    <Stack.Screen
      name="AddStage"
      component={AddStage}
      options={{ title: 'Add Stage' }}
    />

    {/* ✅ PDF Viewer */}
    <Stack.Screen
      name="PDFViewer"
      component={PDFViewer}
      options={{ title: 'View PDF' }}
    />

    {/* ✅ Tabs inside Project Details */}
    <Stack.Screen
      name="WorkTab"
      component={WorkTab}
      options={{ title: 'Work Modules' }}
    />
    <Stack.Screen
      name="StagesTab"
      component={StagesTab}
      options={{ title: 'Project Stages' }}
    />
    <Stack.Screen
      name="DetailsTab"
      component={DetailsTab}
      options={{ title: 'Project Info' }}
    />
  </Stack.Navigator>
);

export default ProjectsStack;
