import React, { useState, useEffect } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  Alert,
  LayoutAnimation,
  Platform,
  UIManager,
  ScrollView ,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '../config';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'short' });
  const suffix = (d) => (d > 3 && d < 21 ? 'th' : ['st', 'nd', 'rd'][((d % 10) - 1)] || 'th');
  return `${day}${suffix(day)} ${month}`;
};

const getInitials = (name) => name?.split(' ').map((n) => n[0]).join('').toUpperCase();

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const Clients = () => {
  const navigation = useNavigation();
  const [clients, setClients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

useFocusEffect(
  useCallback(() => {
    fetchClients();
  }, [])
);


  const fetchClients = async () => {
    try {
      const response = await fetch(`${API_URL}/getClients.php`);
      const data = await response.json();
      if (Array.isArray(data)) {
        setClients(data);
      } else {
        setClients([]);
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setClients([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteClient = async (id) => {
    Alert.alert('Delete Client', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            const response = await fetch(`${API_URL}/deleteClient.php?id=${id}`);
            const result = await response.json();
            if (result.success) {
              setClients((prev) => prev.filter((c) => c.id !== id));
            } else {
              Alert.alert('Failed', result.message || 'Could not delete client.');
            }
          } catch (error) {
            console.error('Delete error:', error);
          }
        },
      },
    ]);
  };

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const suggestions = searchQuery.length > 0
    ? clients.filter((client) =>
        client.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const renderItem = ({ item }) => {
    const isExpanded = expandedId === item.id;

    return (
      <TouchableOpacity
        onPress={() => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setExpandedId(isExpanded ? null : item.id);
        }}
        activeOpacity={0.9}
      >
        <View style={styles.card}>
          <View style={styles.left}>
            {item.profile_picture ? (
              <Image
                source={{ uri: `${API_URL}/uploads/${item.profile_picture}` }}
                style={styles.avatarImg}
              />
            ) : (
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
              </View>
            )}
            <View>
               <TouchableOpacity onPress={() => navigation.navigate('ClientDetails', {  client: item  })}>
  <Text style={[styles.name, { textDecorationLine: 'underline', color: '#3366FF' }]}>
    {item.name}
  </Text>
</TouchableOpacity>


              <Text style={styles.date}>{formatDate(item.created_at)}</Text>
            </View>
            <Ionicons
              name={isExpanded ? 'chevron-up-outline' : 'chevron-down-outline'}
              size={20}
              color="#333"
              style={{ marginLeft: 'auto' }}
            />
          </View>

          {isExpanded && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>

            <View style={styles.actionsRow}>
             
             
             
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#8ab81b' }]}
                onPress={() => navigation.navigate('Add Company', { client_id: item.id })}
              >
                <Ionicons name="business-outline" size={18} color="#fff" />
                 
              </TouchableOpacity>

  <TouchableOpacity
  style={[styles.actionBtn, { backgroundColor: '#2d2d85' }]}
  onPress={() => navigation.navigate('ManageCompanies', { client: item })}
>
  <Ionicons name="business-outline" size={18} color="#fff" />
</TouchableOpacity>


 <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#3366FF' }]}
                onPress={() => navigation.navigate('Edit Client', { client: item })}
              >
                <Ionicons name="create-outline" size={18} color="#fff" />
              
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#FF4444' }]}
                onPress={() => deleteClient(item.id)}
              >
                <Ionicons name="trash-outline" size={18} color="#fff" />
               
              </TouchableOpacity>
            </View>
            </ScrollView>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Clients</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity onPress={() => setShowSearch(!showSearch)} style={styles.iconButton}>
            <Ionicons name="search-outline" size={22} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.navigate('Add Client')}
          >
            <Ionicons name="person-add-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {showSearch && (
        <TextInput
          style={styles.searchInput}
          placeholder="Search clients..."
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            setShowSuggestions(true);
          }}
        />
      )}

      {showSearch && showSuggestions && suggestions.length > 0 && (
        <FlatList
          data={suggestions}
          keyExtractor={(item) => item.id.toString()}
          style={styles.suggestionList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.suggestionItem}
              onPress={() => {
                setSearchQuery(item.name);
                setShowSuggestions(false);
              }}
            >
              <Text>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      {loading ? (
        <Text style={styles.emptyText}>Loading clients...</Text>
      ) : (
        <FlatList
          data={filteredClients}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={() => (
            <Text style={styles.emptyText}>No matching clients found.</Text>
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default Clients;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6fb', paddingHorizontal: 10, paddingTop: 10 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#2d2d85' },
  iconButton: {
    backgroundColor: '#3366FF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  suggestionList: {
    maxHeight: 150,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  suggestionItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
  },
  left: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e3e9ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarImg: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  avatarText: { color: '#2d2d85', fontSize: 18, fontWeight: 'bold' },
  name: { fontSize: 16, fontWeight: '600', color: '#2d2d85' },
  date: { fontSize: 13, color: '#555', marginTop: 2 },
actionsRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 12,
  gap: 10,
  flexWrap: 'nowrap',
},

actionBtn: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 8,
  paddingHorizontal: 12,
  borderRadius: 8,
  flex: 1,
  justifyContent: 'center',
  minWidth: 80,  // Optional
},

  actionText: {
    color: '#fff',
    fontSize: 13,
    marginLeft: 6,
    fontWeight: '600',
  },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 20, fontStyle: 'italic' },
});
