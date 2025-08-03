import { createDrawerNavigator } from '@react-navigation/drawer';
import Sidebar from './Sidebar';

import Clients from '../screens/Clients';
import Companies from '../screens/Companies';
import Dashboard from '../screens/Dashboard';
import Invoices from '../screens/Invoices';
import Payments from '../screens/Payments';
import Projects from '../screens/Projects';
import Tasks from '../screens/Tasks'; 

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator drawerContent={(props) => <Sidebar {...props} />}>
      <Drawer.Screen name="Dashboard" component={Dashboard} />
      <Drawer.Screen name="Clients" component={Clients} />
      <Drawer.Screen name="Companies" component={Companies} />
      <Drawer.Screen name="Projects" component={Projects} />
      <Drawer.Screen name="Tasks" component={Tasks} />
      <Drawer.Screen name="Invoices" component={Invoices} />
      <Drawer.Screen name="Payment History" component={Payments} /> 
    </Drawer.Navigator>
  );
}
