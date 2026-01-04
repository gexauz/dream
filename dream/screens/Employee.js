import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SelectDropdown from 'react-native-select-dropdown';
import { Swipeable } from 'react-native-gesture-handler';
import { AuthContext } from '../contexts/AuthContext';
import { API_URL } from '../config';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const Employee = () => {

  const navigation = useNavigation();
  const { user } = useContext(AuthContext);

  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [designationOptions, setDesignationOptions] = useState([]);
  const [selectedDesignation, setSelectedDesignation] = useState("");
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");

  // Load Designations
  const fetchDesignations = async () => {
    try {
      const response = await fetch(`${API_URL}getDesignation.php`);
      const json = await response.json();
      if (json.status === "success") {
        setDesignationOptions(json.data);
      }
    } catch (error) {
      console.log("Failed to load designations");
    }
  };

  // Load Employees
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}getEmployees.php`);
      const json = await response.json();

      if (json.status === "success" && Array.isArray(json.data)) {
        let all = json.data;

        // ROLE CHECK → if type 3 → show only their own profile
        if (user?.account_type_id === "3") {
          all = all.filter(emp => emp.user_id == user.id);
        }

        setEmployees(all);
        setFilteredEmployees(all);
      } else {
        setEmployees([]);
        setFilteredEmployees([]);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to fetch employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDesignations();
    fetchEmployees();
  }, []);

  // Filter function
  const applyFilters = () => {
    let filtered = [...employees];

    if (selectedDesignation) {
      filtered = filtered.filter(
        emp =>
          emp.designation &&
          emp.designation.toString().toLowerCase() === selectedDesignation.toLowerCase()
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(
        emp =>
          emp.name &&
          emp.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredEmployees(filtered);
  };

  const deleteEmployee = async (id) => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this employee?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await fetch(`${API_URL}deleteEmployee.php`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
              });
              const json = await response.json();
              if (json.status === 'success') {
                Alert.alert('Success', 'Employee deleted successfully.');
                fetchEmployees();
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to delete employee.');
            }
          },
        },
      ]
    );
  };

  const renderRightActions = (item) => (
    <View style={styles.actionsContainer}>
      <TouchableOpacity
        style={[styles.actionButton, styles.editButton]}
        onPress={() => navigation.navigate('AddEmployee', { employeeId: item.user_id })}
      >
        <MaterialCommunityIcons name="pencil" size={24} color="#fff" />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.actionButton, styles.deleteButton]}
        onPress={() => deleteEmployee(item.user_id)}
      >
        <MaterialCommunityIcons name="delete" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );

  const renderItem = ({ item, index }) => {
    const swipeEnabled = user?.account_type_id !== "3";

    // Disable opening other profiles for type 3
    const allowPress =
      user?.account_type_id !== "3" || item.user_id == user.id;

    return (
      <Swipeable
        enabled={swipeEnabled}
        renderRightActions={() => swipeEnabled && renderRightActions(item)}
        rightThreshold={40}
      >
        <TouchableOpacity
          disabled={!allowPress}
          style={[styles.row, index % 2 === 0 ? styles.evenRow : styles.oddRow]}
          onPress={() =>
            navigation.navigate('EmployeeDetails', { employeeId: item.user_id })
          }
        >
          <Text style={[styles.cell, { flex: 1.5 }]}>{item.name || 'N/A'}</Text>
          <Text style={[styles.cell, { flex: 1.5 }]}>{item.designation || 'N/A'}</Text>
          <Text style={[styles.cell, { flex: 1 }]}>{item.type_name || 'N/A'}</Text>
        </TouchableOpacity>
      </Swipeable>
    );
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Employees</Text>

        {/* Hide Add Button for Type 3 */}
        {user?.account_type_id !== "3" && (
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddEmployee')}
          >
            <Text style={styles.addIcon}>+</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Filter Section - Hidden for Type 3 */}
      {user?.account_type_id !== "3" && (
        <View style={styles.filterRow}>
          <SelectDropdown
            data={designationOptions.map((o) => o.name)}
            defaultButtonText="Filter by Designation"
            onSelect={(selectedItem) => setSelectedDesignation(selectedItem)}
            buttonStyle={styles.dropdown}
          />

          <TouchableOpacity style={styles.filterBtn} onPress={applyFilters}>
            <Text style={styles.filterBtnText}>Apply</Text>
          </TouchableOpacity>
        </View>
      )}

      {loading ? (
        <ActivityIndicator size="large" color="#2d2d85" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.tableHeader}>
            <Text style={[styles.headerCell, { flex: 1.5 }]}>Name</Text>
            <Text style={[styles.headerCell, { flex: 1.5 }]}>Designation</Text>
            <Text style={[styles.headerCell, { flex: 1 }]}>Type</Text>
          </View>

          {filteredEmployees.map((item, index) => (
            <View key={index}>{renderItem({ item, index })}</View>
          ))}
        </ScrollView>
      )}

    </View>
  );
};

export default Employee;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    padding: 15,
    backgroundColor: '#382111',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  addButton: {
    backgroundColor: '#fdfdfdff',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 8,
  },

  addIcon: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
  },

  filterRow: {
    flexDirection: 'row',
    padding: 10,
    gap: 10,
  },

  dropdown: {
    width: '70%',
    backgroundColor: '#eee',
    borderRadius: 8,
  },

  filterBtn: {
    backgroundColor: '#2d2d85',
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 8,
  },

  filterBtnText: {
    color: '#fff',
    fontSize: 16,
  },

  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#e0e0e0',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },

  headerCell: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  row: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },

  evenRow: {
    backgroundColor: '#fff',
  },

  oddRow: {
    backgroundColor: '#f5f5f5',
  },

  cell: {
    fontSize: 15,
  },

  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  actionButton: {
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
  },

  editButton: {
    backgroundColor: 'orange',
  },

  deleteButton: {
    backgroundColor: 'red',
  },
});
