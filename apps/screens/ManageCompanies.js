import { useNavigation, useRoute } from '@react-navigation/native';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  TextInput,
  Platform,
  StatusBar,
} from 'react-native';
import { useEffect, useState } from 'react';
import { API_URL } from '../config';
import Ionicons from 'react-native-vector-icons/Ionicons';

const getInitials = (name) => name?.charAt(0).toUpperCase() || '';

const ManageCompanies = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { client } = route.params;

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const fetchCompanies = async () => {
    try {
      const res = await fetch(`${API_URL}/getCompaniesByClient.php?client_id=${client.id}`);
      const data = await res.json();
      setCompanies(data);
    } catch (error) {
      console.error('Failed to load companies:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

const renderItem = ({ item }) => (
  <TouchableOpacity
    style={styles.card}
    onPress={() => navigation.navigate('CompanyProfile', { id: item.id })}
  >
    <View style={styles.cardContent}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {getInitials(item.company_name)}
        </Text>
      </View>
      <View style={styles.textBlock}>
        <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
          {item.company_name}
        </Text>
        {/* You can add subtext if needed */}
        {/* <Text style={styles.subText}>{item.location}</Text> */}
      </View>
    </View>
  </TouchableOpacity>
);


  const filteredCompanies = companies.filter(c =>
    c.company_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.headerText}>Companies for {client.name}</Text>
          <TouchableOpacity onPress={() => setShowSearch(!showSearch)}>
            <Ionicons name="search" size={24} color="#3366FF" />
          </TouchableOpacity>
        </View>

        {showSearch && (
          <TextInput
            style={styles.searchInput}
            placeholder="Search by company name"
            placeholderTextColor="#888"
            value={search}
            onChangeText={text => setSearch(text)}
          />
        )}

        {loading ? (
          <ActivityIndicator size="large" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            data={filteredCompanies}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 40 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default ManageCompanies;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f6fb',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d2d85',
    flex: 1,
    paddingRight: 8,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 12,
  },
 card: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: '#2d2d85',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textBlock: {
    marginLeft: 10,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  id: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  iconBtn: {
    padding: 8,
  },
});
