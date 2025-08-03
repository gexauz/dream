import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CompanyProfile from '../screens/CompanyProfile';
import ClientDetails from '../screens/ClientDetails';
import DrawerNavigator from './DrawerNavigator';
import ProjectDetail from '../screens/ProjectDetail'; // ✅ import it
import PaymentDetail from '../screens/PaymentDetail'; // ✅ import it
import InvoiceDetail from '../screens/InvoiceDetail'; // ✅ import it
import TaskDetail from '../screens/TaskDetail'; // ✅ import it
import AddInvoice from '../screens/AddInvoice'; // ✅ import AddInvoice screen
import AddClient from '../screens/AddClient'; // ✅ import AddClient screen
import AddCompany from '../screens/AddCompany'; // ✅ import AddCompany screen
import AddProject from '../screens/AddProject'; // ✅ import AddProject screen
import AddTask from '../screens/AddTask'; // ✅ import AddTask screen
import ManageCompanies from '../screens/ManageCompanies'; // ✅ import AddTask screen

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Main Drawer */}
        <Stack.Screen name="Main" component={DrawerNavigator} />

        {/* Hidden screens that are accessible only through navigation */}
        <Stack.Screen name="ClientDetails" component={ClientDetails} />
        <Stack.Screen name="CompanyProfile" component={CompanyProfile} />
        <Stack.Screen name="ProjectDetail" component={ProjectDetail} />
        <Stack.Screen name="PaymentDetail" component={PaymentDetail} />
        <Stack.Screen name="InvoiceDetail" component={InvoiceDetail} />
        <Stack.Screen name="TaskDetail" component={TaskDetail} />
        <Stack.Screen name="ManageCompanies" component={ManageCompanies} />

        <Stack.Screen name="AddInvoice" component={AddInvoice} />
        <Stack.Screen name="Add Client" component={AddClient} />
        <Stack.Screen name="Add Company" component={AddCompany} />
        <Stack.Screen name="AddProject" component={AddProject} />
        <Stack.Screen name="AddTask" component={AddTask} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
