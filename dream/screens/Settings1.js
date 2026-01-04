import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  FlatList,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { Picker } from '@react-native-picker/picker';
import { API_URL } from '../config';

/* ---------------- UNITS TAB ---------------- */
const UnitsTab = () => {
  const [unit, setUnit] = useState('');
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUnits = () => {
    setLoading(true);
    fetch(`${API_URL}getUnits.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success) setUnits(json.units);
      })
      .finally(() => setLoading(false));
  };

  useEffect(fetchUnits, []);

  const addUnit = () => {
    if (!unit.trim()) return Alert.alert('Validation', 'Enter unit name');
    setLoading(true);
    fetch(`${API_URL}addUnit.php`, {
      method: 'POST',
      body: JSON.stringify({ unit_description: unit }),
      headers: { 'Content-Type': 'application/json' }
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setUnit('');
          Alert.alert('Success', 'Unit added');
          fetchUnits();
        } else {
          Alert.alert('Error', json.message);
        }
      })
      .finally(() => setLoading(false));
  };

  const deleteUnit = (id) => {
    setLoading(true);
    fetch(`${API_URL}deleteUnit.php?id=${id}`)
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Deleted', 'Unit removed');
          fetchUnits();
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.tabContainer}>
      <TextInput placeholder="Unit Description" value={unit} onChangeText={setUnit} style={styles.input} />
      <Button title="Add Unit" onPress={addUnit} />
      {loading && <ActivityIndicator style={{ marginVertical: 10 }} />}
      <FlatList
        data={units}
        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.description}</Text>
            <TouchableOpacity onPress={() => deleteUnit(item.id)}>
              <Text style={styles.delete}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

/* ---------------- CATEGORIES TAB ---------------- */
const CategoriesTab = () => {
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCategories = () => {
    setLoading(true);
    fetch(`${API_URL}getCategories.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success) setCategories(json.categories);
      })
      .finally(() => setLoading(false));
  };

  useEffect(fetchCategories, []);

  const addCategory = () => {
    if (!category.trim()) return Alert.alert('Validation', 'Enter category name');
    setLoading(true);
    fetch(`${API_URL}addCategory.php`, {
      method: 'POST',
      body: JSON.stringify({ name: category }),
      headers: { 'Content-Type': 'application/json' }
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setCategory('');
          Alert.alert('Success', 'Category added');
          fetchCategories();
        } else {
          Alert.alert('Error', json.message);
        }
      })
      .finally(() => setLoading(false));
  };

  const deleteCategory = (id) => {
    setLoading(true);
    fetch(`${API_URL}deleteCategory.php?id=${id}`)
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Deleted', 'Category removed');
          fetchCategories();
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.tabContainer}>
      <TextInput placeholder="Category Name" value={category} onChangeText={setCategory} style={styles.input} />
      <Button title="Add Category" onPress={addCategory} />
      {loading && <ActivityIndicator style={{ marginVertical: 10 }} />}
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.name}</Text>
            <TouchableOpacity onPress={() => deleteCategory(item.id)}>
              <Text style={styles.delete}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

/* ---------------- DESCRIPTIONS TAB ---------------- */
const DescriptionsTab = () => {
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState('');
  const [value, setValue] = useState('');
  const [label, setLabel] = useState('');
  const [descriptions, setDescriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterCategoryId, setFilterCategoryId] = useState('');

  const fetchDescriptions = () => {
    setLoading(true);
    fetch(`${API_URL}getAllDescriptions.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success) setDescriptions(json.descriptions);
      })
      .finally(() => setLoading(false));
  };

  const fetchCategories = () => {
    fetch(`${API_URL}getCategories.php`)
      .then(res => res.json())
      .then(json => {
        if (json.success) setCategories(json.categories);
      });
  };

  useEffect(() => {
    fetchCategories();
    fetchDescriptions();
  }, []);

  const addDescription = () => {
    if (!categoryId || !value.trim() || !label.trim())
      return Alert.alert('Validation', 'Fill all fields');
    setLoading(true);
    fetch(`${API_URL}addDescription.php`, {
      method: 'POST',
      body: JSON.stringify({ category_id: categoryId, value, label }),
      headers: { 'Content-Type': 'application/json' }
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setValue('');
          setLabel('');
          Alert.alert('Success', 'Description added');
          fetchDescriptions();
        } else {
          Alert.alert('Error', json.message);
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.tabContainer}>
      <Text style={styles.label}>Category</Text>
      <View style={styles.dropdown}>
        <Picker selectedValue={categoryId} onValueChange={setCategoryId}>
          <Picker.Item label="Select" value="" />
          {categories.map(c => (
            <Picker.Item key={c.id} label={c.name} value={c.id} />
          ))}
        </Picker>
      </View>

      <TextInput placeholder="Value" value={value} onChangeText={setValue} style={styles.input} />
      <TextInput placeholder="Label" value={label} onChangeText={setLabel} style={styles.input} />
      <Button title="Add Description" onPress={addDescription} />
      {loading && <ActivityIndicator style={{ marginVertical: 10 }} />}

      <Text style={styles.label}>Filter by Category</Text>
      <View style={styles.dropdown}>
        <Picker
          selectedValue={filterCategoryId}
          onValueChange={setFilterCategoryId}
        >
          <Picker.Item label="All" value="" />
          {categories.map(c => (
            <Picker.Item key={c.id} label={c.name} value={c.id} />
          ))}
        </Picker>
      </View>

      <FlatList
        data={
          filterCategoryId
            ? descriptions.filter(d => d.category_id === filterCategoryId)
            : descriptions
        }
        keyExtractor={(item, i) => item.id ? item.id.toString() : `${item.category_id}_${i}`}
        ListHeaderComponent={() => (
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderText, { flex: 1 }]}>Category</Text>
            <Text style={[styles.tableHeaderText, { flex: 1 }]}>Value</Text>
          </View>
        )}
        renderItem={({ item }) => {
          const categoryName =
            categories.find(c => c.id === item.category_id)?.name || '';
          return (
            <View style={styles.tableRow}>
              <Text style={[styles.tableCell, { flex: 1 }]}>{categoryName}</Text>
              <Text style={[styles.tableCell, { flex: 1 }]}>{item.value}</Text>
            </View>
          );
        }}
      />
    </View>
  );
};

/* ---------------- ACCOUNT TYPES TAB ---------------- */
const AccountTypesTab = () => {
  const [typeName, setTypeName] = useState('');
  const [accountTypes, setAccountTypes] = useState([]);
  const [loading, setLoading] = useState(false);

const fetchAccountTypes = () => {
  setLoading(true);
fetch(`${API_URL}getAccountTypes.php`)
  .then(res => res.json())
  .then(json => {
    console.log("Account Types Response:", json);
    if (json.success) setAccountTypes(json.account_types);
    else Alert.alert("API Error", json.message);
  })
  .catch(error => Alert.alert("Network Error", error.message));


};


useEffect(fetchAccountTypes, []);


  const addAccountType = () => {
    if (!typeName.trim()) return Alert.alert('Validation', 'Enter account type name');
    setLoading(true);
    fetch(`${API_URL}addAccountType.php`, {
      method: 'POST',
      body: JSON.stringify({ type_name: typeName }),
      headers: { 'Content-Type': 'application/json' }
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setTypeName('');
          Alert.alert('Success', 'Account Type added');
          fetchAccountTypes();
        } else {
          Alert.alert('Error', json.message);
        }
      })
      .finally(() => setLoading(false));
  };

  const deleteAccountType = (id) => {
    setLoading(true);
    fetch(`${API_URL}deleteAccountType.php?id=${id}`)
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Deleted', 'Account Type removed');
          fetchAccountTypes();
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.tabContainer}>
      <TextInput placeholder="Account Type Name" value={typeName} onChangeText={setTypeName} style={styles.input} />
      <Button title="Add Account Type" onPress={addAccountType} />

      {loading && <ActivityIndicator style={{ marginVertical: 10 }} />}
      <FlatList
        data={accountTypes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemText}>{item.type_name}</Text>
            <TouchableOpacity onPress={() => deleteAccountType(item.id)}>
              <Text style={styles.delete}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

/* ---------------- DESIGNATIONS TAB ---------------- */
const DesignationsTab = () => {
  const [designationName, setDesignationName] = useState('');
  const [accountTypes, setAccountTypes] = useState([]);
  const [accountTypeId, setAccountTypeId] = useState('');
  const [designations, setDesignations] = useState([]);
  const [loading, setLoading] = useState(false);


  const fetchAccountTypes = () => {
  fetch(`${API_URL}getAccountTypes.php`)
    .then(res => res.json())
    .then(json => {
      if (json.success) setAccountTypes(json.account_types);
    })
    .catch(error => Alert.alert("Error", "Failed to load account types"));
};

const fetchDesignations = () => {
  setLoading(true);
  fetch(`${API_URL}getDesignations.php`)
    .then(res => res.json())
    .then(json => {
      if (json.success) setDesignations(json.designations);
    })
    .finally(() => setLoading(false));
};

useEffect(() => {
  fetchAccountTypes();
  fetchDesignations();
}, []);


  const addDesignation = () => {
    if (!designationName.trim() || !accountTypeId)
      return Alert.alert('Validation', 'Fill all fields');
    setLoading(true);
    fetch(`${API_URL}addDesignation.php`, {
      method: 'POST',
      body: JSON.stringify({ designation_name: designationName, account_type_id: accountTypeId }),
      headers: { 'Content-Type': 'application/json' }
    })
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          setDesignationName('');
          setAccountTypeId('');
          Alert.alert('Success', 'Designation added');
          fetchDesignations();
        } else {
          Alert.alert('Error', json.message);
        }
      })
      .finally(() => setLoading(false));
  };

  const deleteDesignation = (id) => {
    setLoading(true);
    fetch(`${API_URL}deleteDesignation.php?id=${id}`)
      .then(res => res.json())
      .then(json => {
        if (json.success) {
          Alert.alert('Deleted', 'Designation removed');
          fetchDesignations();
        }
      })
      .finally(() => setLoading(false));
  };

  return (
    <View style={styles.tabContainer}>
      <Text style={styles.label}>Account Type</Text>
      <View style={styles.dropdown}>
        <Picker selectedValue={accountTypeId} onValueChange={setAccountTypeId}>
          <Picker.Item label="Select" value="" />
          {accountTypes.map(a => (
            <Picker.Item key={a.id} label={a.type_name} value={a.id} />
          ))}
        </Picker>
      </View>

      <TextInput placeholder="Designation Name" value={designationName} onChangeText={setDesignationName} style={styles.input} />
      <Button title="Add Designation" onPress={addDesignation} />
      {loading && <ActivityIndicator style={{ marginVertical: 10 }} />}
      <FlatList
        data={designations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const accountTypeName = accountTypes.find(a => a.id === item.account_type_id)?.type_name || '';
          return (
            <View style={styles.listItem}>
             <Text style={styles.itemText}>
  {item.designation_name} ({item.account_type_name})
</Text>

              <TouchableOpacity onPress={() => deleteDesignation(item.id)}>
                <Text style={styles.delete}>🗑️</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
};

/* ---------------- TAB VIEW SETUP ---------------- */
const renderScene = SceneMap({
  units: UnitsTab,
  categories: CategoriesTab,
  descriptions: DescriptionsTab,
  accountTypes: AccountTypesTab,
  designations: DesignationsTab,
});

export default function SettingsScreen() {
  const layout = Dimensions.get('window');
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'units', title: 'Units' },
    { key: 'categories', title: 'Categories' },
    { key: 'descriptions', title: 'Descriptions' },
    { key: 'accountTypes', title: 'Account Types' },
    { key: 'designations', title: 'Designations' },
  ]);

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      initialLayout={{ width: layout.width }}
      renderTabBar={props => (
        <TabBar
          {...props}
          scrollEnabled
          indicatorStyle={{ backgroundColor: '#d4af37' }} // golden indicator
          style={{ backgroundColor: '#4e342e' }} // brown background
          labelStyle={{ fontSize: 11, fontWeight: '500', color: '#f5f2ed' }} // light label
        />
      )}
    />
  );
}

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  tabContainer: {
    padding: 8,
    backgroundColor: '#f5f2ed',
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#bcaAA4',
    borderRadius: 8,
    marginVertical: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontSize: 14,
    backgroundColor: '#fffaf0',
    color: '#3e2723'
  },
  label: {
    marginTop: 8,
    fontWeight: '600',
    fontSize: 12,
    color: '#4e342e'
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#bcaAA4',
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: '#fffaf0',
  },
  itemText: {
    flex: 1,
    fontSize: 12,
    color: '#3e2723',
  },
  delete: {
    fontSize: 16,
    color: '#d9534f',
    marginLeft: 10,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#d7ccc8',
    paddingVertical: 10,
    justifyContent: 'space-between',
    backgroundColor: '#fffefc',
    paddingHorizontal: 10,
    borderRadius: 6,
    marginVertical: 4,
    shadowColor: '#bcaAA4',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#d7ccc8',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6
  },
  tableHeaderText: {
    fontWeight: '700',
    fontSize: 13,
    color: '#3e2723'
  },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: '#fffefc',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#d7ccc8'
  },
  tableCell: {
    fontSize: 12,
    color: '#3e2723'
  }
});
