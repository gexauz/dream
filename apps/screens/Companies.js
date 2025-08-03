import { useNavigation } from '@react-navigation/native';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { useEffect, useState } from 'react';
import { API_URL } from '../config';
import Ionicons from 'react-native-vector-icons/Ionicons'; // or Feather

 
const getInitials = (name) =>
  name?.split(' ').map(n => n[0]).join('').toUpperCase();

const Companies = () => {
  const navigation = useNavigation();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
const [showSearch, setShowSearch] = useState(false); // ❌ This is outside the Companies() function

  const fetchCompanies = async () => {
    try {
      const res = await fetch(`${API_URL}/getCompanies.php`);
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
    <View style={styles.left}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{getInitials(item.company_name)}</Text>
      </View>
      <View>
        <Text style={styles.name}>{item.company_name}</Text>
        <Text style={styles.id}>#{item.id.toString().padStart(5, '0')}</Text>
      </View>
    </View>

    <View style={styles.right}>
      <Ionicons name="chevron-forward-outline" size={20} color="#666" />
    </View>
  </TouchableOpacity>
);



  const filteredCompanies = companies.filter(c =>
    c.company_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
     <View style={styles.headerRow}>
  <Text style={styles.headerText}>Companies</Text>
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
    </SafeAreaView>
  );
};

export default Companies;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6fb',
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d2d85',
  },
  addButtonInline: {
    backgroundColor: '#3366FF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  addIconInline: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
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
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#ccc',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#d8e6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#2d2d85',
    fontSize: 18,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d2d85',
  },
  id: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  date: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
  },
  manage: {
    color: '#3366FF',
    fontWeight: '600',
  },
});
