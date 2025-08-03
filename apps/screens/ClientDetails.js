import React, { useState, useEffect } from 'react';
import {
  Dimensions,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { API_URL } from '../config';
import InfoCard from '../components/InfoCard';


const screenWidth = Dimensions.get('window').width;


const ClientDetails = ({ route, navigation }) => {
  const { clientId } = route.params;

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'info', title: 'Info' },
    { key: 'companies', title: 'Companies' },
    { key: 'insights', title: 'Insights' },
    { key: 'projects', title: 'Projects' },
    { key: 'invoices', title: 'Invoices' },
    { key: 'payments', title: 'Payments' },
    { key: 'tasks', title: 'Tasks' },
  ]);

  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ MOVED HERE

  useEffect(() => {
    fetch(`${API_URL}/clientInsights.php?client_id=${clientId}`)
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setProfileData(json);
        }
      })
      .catch(err => console.error('Fetch error:', err))
      .finally(() => setLoading(false));
  }, [clientId]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.placeholderText}>Loading client data...</Text>
      </SafeAreaView>
    );
  }

  if (!profileData?.client) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Error: No client data provided.</Text>
      </SafeAreaView>
    );
  }

  // Helper: Format dates
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  // Tabs
const InfoTab = () => (
  <ScrollView style={styles.tabContent}>
    <View style={styles.row}>
      <Text style={styles.label}>Name</Text>
      <Text style={styles.value}>{profileData.client.name}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.label}>Email</Text>
      <Text style={styles.value}>{profileData.client.email}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.label}>Phone</Text>
      <Text style={styles.value}>{profileData.client.mobile}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.label}>Gender</Text>
      <Text style={styles.value}>{profileData.client.gender}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.label}>DOB</Text>
      <Text style={styles.value}>{formatDate(profileData.client.dob)}</Text>
    </View>
  </ScrollView>
);


const CompaniesTab = () => (
  <ScrollView style={styles.tabContent}>
    {profileData?.companies?.length > 0 ? (
      profileData.companies.map(c => (
        <TouchableOpacity
          key={c.id}
          onPress={() => navigation.navigate('CompanyProfile', { id: c.id })}
        >
          <View style={styles.row}>
            <Text style={styles.label}>{c.company_name}</Text>
            <Text style={styles.value}>{c.company_email}</Text>
          </View>
        </TouchableOpacity>
      ))
    ) : (
      <Text style={styles.placeholderText}>No companies found.</Text>
    )}
  </ScrollView>
);


const ProjectsTab = () => (
  <ScrollView style={styles.tabContent}>
    {profileData?.projects?.length > 0 ? (
      profileData.projects.map(p => (
        <TouchableOpacity
          key={p.id}
          onPress={() => navigation.navigate('ProjectDetail', { projectId: p.id })}
        >
          <View style={styles.row}>
            <Text style={styles.label}>{p.project_name}</Text>
            <Text style={styles.value}>Status: {p.status}</Text>
          </View>
        </TouchableOpacity>
      ))
    ) : (
      <Text style={styles.placeholderText}>No projects found.</Text>
    )}
  </ScrollView>
);


const InvoicesTab = () => (
  <ScrollView style={styles.tabContent}>
    {profileData?.invoices?.length > 0 ? (
      profileData.invoices.map(inv => (
        <TouchableOpacity
          key={inv.id}
          onPress={() => navigation.navigate('InvoiceDetail', { id: inv.id })}
        >
          <View style={styles.row}>
            <Text style={styles.label}>#{inv.invoice_no}</Text>
            <Text style={styles.value}>₹ {inv.total_amount} on {formatDate(inv.invoice_date)}</Text>
          </View>
        </TouchableOpacity>
      ))
    ) : (
      <Text style={styles.placeholderText}>No invoices found.</Text>
    )}
  </ScrollView>
);


 const PaymentsTab = () => (
  <ScrollView style={styles.tabContent}>
    {profileData?.payments?.length > 0 ? (
      profileData.payments.map(p => (
        <View key={p.id} style={styles.row}>
          <Text style={styles.label}>₹ {p.amount}</Text>
          <Text style={styles.value}>{formatDate(p.date)}</Text>
        </View>
      ))
    ) : (
      <Text style={styles.placeholderText}>No payments found.</Text>
    )}
  </ScrollView>
);


const TasksTab = () => (
  <ScrollView style={styles.tabContent}>
    {profileData?.tasks?.length > 0 ? (
      profileData.tasks.map(t => (
        <TouchableOpacity
          key={t.id}
          onPress={() => navigation.navigate('TaskDetail', { id: t.id })}
        >
          <View style={styles.row}>
            <Text style={styles.label}>{t.task_name}</Text>
            <Text style={styles.value}>Status: {t.status}</Text>
          </View>
        </TouchableOpacity>
      ))
    ) : (
      <Text style={styles.placeholderText}>No tasks found.</Text>
    )}
  </ScrollView>
);


const InsightsTab = () => {
  const insights = profileData?.insights;
  if (!insights) {
    return <Text style={styles.placeholderText}>No insights available.</Text>;
  }

  const renderSection = (title, data) => (
    <>
      <Text style={styles.sectionTitle}>{title}</Text>
      {Object.entries(data).map(([key, value]) => (
        <View key={key} style={styles.row}>
          <Text style={styles.label}>{key}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}
    </>
  );

  return (
    <ScrollView style={styles.tabContent}>
      <View style={styles.row}>
        <Text style={styles.label}>Total Projects</Text>
        <Text style={styles.value}>{insights.total_projects}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Total Tasks</Text>
        <Text style={styles.value}>{insights.total_tasks}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Total Companies</Text>
        <Text style={styles.value}>{insights.total_companies}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Total Invoices</Text>
        <Text style={styles.value}>{insights.total_invoices}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Invoice Subtotal</Text>
        <Text style={styles.value}>₹ {insights.invoice_sub_total}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Tax Total</Text>
        <Text style={styles.value}>₹ {insights.invoice_tax_total}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Invoice Grand Total</Text>
        <Text style={styles.value}>₹ {insights.invoice_total}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Amount Received</Text>
        <Text style={styles.value}>₹ {insights.amount_received}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Total Hours (Tasks)</Text>
        <Text style={styles.value}>{insights.task_hours}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Total Days (Tasks)</Text>
        <Text style={styles.value}>{insights.task_days}</Text>
      </View>

      {renderSection('Project Status', insights.project_status)}
      {renderSection('Project Priority', insights.project_priority)}
      {renderSection('Task Status', insights.task_status)}
      {renderSection('Task Priority', insights.task_priority)}
      {renderSection('Invoice Status', insights.invoice_status)}
    </ScrollView>
  );
};


  const renderScene = ({ route }) => {
    switch (route.key) {
      case 'info': return <InfoTab />;
      case 'companies': return <CompaniesTab />;
      case 'projects': return <ProjectsTab />;
      case 'invoices': return <InvoicesTab />;
      case 'payments': return <PaymentsTab />;
      case 'tasks': return <TasksTab />;
      case 'insights': return <InsightsTab />;
      default: return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} onPress={() => navigation.goBack()} />
        <Text style={styles.headerText}>Client Details</Text>
      </View>

      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: screenWidth }}
        renderTabBar={props => (
          <TabBar
            {...props}
            scrollEnabled
            indicatorStyle={styles.indicator}
            style={styles.tabBar}
            labelStyle={styles.tabLabel}
          />
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
  },
  errorText: {
    color: 'red',
    marginTop: 50,
    textAlign: 'center',
    fontWeight: '600',
  },
  header: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2d2d85',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginLeft: 8,
  },
  tabContent: {
    padding: 10,
    backgroundColor: '#fff',
    color: '#000',

  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingVertical: 10,
    paddingHorizontal: 8,
    justifyContent: 'space-between',
  },
  label: {
    fontWeight: '600',
    color: '#2d2d85',
    flex: 1,
  },
  value: {
    color: '#333',
    textAlign: 'right',
    flex: 1.2,
  },
  placeholderText: {
    textAlign: 'center',
    color: '#2d2d85',
    marginTop: 20,
    fontSize: 16,
    fontWeight: '500',
  },
  tabBar: {
    backgroundColor: '#2d2d85',
    color: '#2d2d85',

    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
  },
  indicator: {
    backgroundColor: '#2d2d85',
    height: 3,
    borderRadius: 2,
  },
  tabLabel: {
    color: '#2d2d85',
    fontWeight: '600',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 10,
    color: '#2d2d85',
  },
});


export default ClientDetails;
