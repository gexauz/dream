import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { API_URL } from '../config';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
  fetch(`${API_URL}/dashboard.php`)
    .then(res => res.json())
    .then(json => {
      console.log('Dashboard API Response:', json); // <-- Add this
      if (json.success) setStats(json.data);
      else console.error(json.message || 'API responded without success');
    })
    .catch(err => console.error('Fetch Error:', err))
    .finally(() => setLoading(false));
}, []);


  if (loading || !stats) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2d2d85" />
        <Text>Loading Dashboard...</Text>
      </View>
    );
  }

  const insights = [
    { title: 'Clients', value: stats.total_clients, icon: 'people', color: '#4fc3f7' },
    { title: 'Companies', value: stats.total_companies, icon: 'domain', color: '#aed581' },
    { title: 'Ongoing Projects', value: stats.ongoing_projects, icon: 'work', color: '#ffb74d' },
    { title: 'Pending Tasks', value: stats.pending_tasks, icon: 'assignment-late', color: '#e57373' },
    { title: 'Paid Invoices', value: `₹${stats.paid_invoices.toFixed(2)}`, icon: 'check-circle', color: '#81c784' },
    { title: 'Unpaid Invoices', value: `₹${stats.unpaid_invoices.toFixed(2)}`, icon: 'error', color: '#ff8a65' },
    { title: 'Payments', value: `₹${stats.total_payments.toFixed(2)}`, icon: 'attach-money', color: '#9575cd' },
    { title: 'Revenue', value: `₹${stats.total_revenue.toFixed(2)}`, icon: 'trending-up', color: '#64b5f6' },
  ];

  const groupTable = [
    {
      title: 'Total Payments',
      data: `₹${stats.total_payments.toFixed(2)}`
    },
    {
      title: 'Total Invoices',
      data: `Paid: ₹${stats.paid_invoices.toFixed(2)}\nUnpaid: ₹${stats.unpaid_invoices.toFixed(2)}`
    },
    {
      title: 'Counts',
      data: `Clients: ${stats.total_clients}\nProjects: ${stats.ongoing_projects}\nTasks: ${stats.pending_tasks}`
    }
  ];

 return (
  <FlatList
    data={insights.slice(4)}
    keyExtractor={(item, index) => index.toString()}
    numColumns={2}
    contentContainerStyle={{ paddingBottom: 10 }}
    ListHeaderComponent={
      <>
        {/* Horizontal Scroll Cards */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 10 }}>
          <View style={styles.rowWrap}>
            {insights.slice(0, 4).map((item, index) => (
              <View key={index} style={[styles.cardMini, { backgroundColor: item.color }]}>
                <MaterialIcons name={item.icon} size={20} color="#fff" />
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Group Summary */}
        <Text style={styles.sectionTitle}>Summary Overview</Text>
        <View style={styles.tableRow}>
          {groupTable.map((item, idx) => (
            <View key={idx} style={styles.tableCell}>
              <Text style={styles.cellTitle}>{item.title}</Text>
              <Text style={styles.cellData}>{item.data}</Text>
            </View>
          ))}
        </View>
      </>
    }
    renderItem={({ item }) => (
      <View style={[styles.card, { backgroundColor: item.color }]}>
        <MaterialIcons name={item.icon} size={24} color="#fff" />
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardValue}>{item.value}</Text>
      </View>
    )}
  />
);

};

const CARD_WIDTH = (Dimensions.get('window').width - 40) / 2;
const MINI_CARD_WIDTH = (Dimensions.get('window').width - 60) / 2.5;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f6fd',
    padding: 5,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowWrap: {
    flexDirection: 'row',
    paddingHorizontal: 5,
  },
  cardMini: {
    width: MINI_CARD_WIDTH,
    borderRadius: 14,
    padding: 12,
    marginRight: 10,
    justifyContent: 'center',
  },
  card: {
    width: CARD_WIDTH,
    borderRadius: 16,
    padding: 14,
    margin: 10,
    alignItems: 'flex-start',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  cardValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 10,
    marginTop: 15,
    marginBottom: 8,
    color: '#2d2d85',
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 5,
  },
  tableCell: {
    flex: 1,
    backgroundColor: '#fff',
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 3,
  },
  cellTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#2d2d85',
  },
  cellData: {
    fontSize: 13,
    color: '#444',
    lineHeight: 18,
  },
});

export default Dashboard;
