import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AuthBackground from '../components/AuthBackground';
import { API_URL } from "../config";

const AddClient = () => {
  const navigation = useNavigation();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
    address: '',
    type: 'Client',
    status: 'Active',
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.address) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/ClientSave.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const text = await response.text();
      console.log("Raw response from server:", text);

      try {
        const result = JSON.parse(text);
        if (result.success) {
          Alert.alert('Success', result.message || 'Client added successfully');
          setForm({
            name: '',
            email: '',
            phone: '',
            whatsapp: '',
            address: '',
            type: 'Client',
            status: 'Active',
          });
          navigation.goBack();
        } else {
          Alert.alert('Error', result.message || 'Something went wrong');
        }
      } catch (parseError) {
        console.error("JSON parse error:", parseError);
        Alert.alert('Error', 'Invalid JSON response from server');
      }

    } catch (error) {
      console.error("Fetch error:", error);
      Alert.alert('Error', 'Network error. Please try again later.');
    }
  };

  return (
    <AuthBackground>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Breadcrumb */}
        <View style={styles.breadcrumb}>
          <Feather name="home" size={16} color="#8a63d2" />
          <Text style={styles.breadcrumbArrow}>›</Text>
          <MaterialCommunityIcons name="folder-account-outline" size={16} color="#8a63d2" />
          <Text style={styles.breadcrumbArrow}>›</Text>
          <View style={styles.breadcrumbCurrent}>
            <Feather name="user-plus" size={14} color="#fff" />
            <Text style={styles.breadcrumbCurrentText}>Add Client</Text>
          </View>
        </View>

        {/* Input Fields */}
        {[
          { icon: 'user', field: 'name', placeholder: 'Name' },
          { icon: 'mail', field: 'email', placeholder: 'Email', keyboardType: 'email-address' },
          { icon: 'phone', field: 'phone', placeholder: 'Phone', keyboardType: 'phone-pad' },
          { icon: 'message-square', field: 'whatsapp', placeholder: 'WhatsApp', keyboardType: 'phone-pad' },
          { icon: 'map-pin', field: 'address', placeholder: 'Address' },
        ].map(({ icon, field, placeholder, keyboardType }) => (
          <View style={styles.inputGroup} key={field}>
            <Feather name={icon} size={18} color="#999" style={styles.inputIcon} />
            <TextInput
              style={styles.inputField}
              placeholder={placeholder}
              keyboardType={keyboardType || 'default'}
              value={form[field]}
              onChangeText={(text) => handleChange(field, text)}
            />
          </View>
        ))}

        {/* Type Selection */}
        <Text style={styles.label}>Type</Text>
        <View style={styles.radioGroup}>
          {['Client', 'Lead'].map((type) => (
            <TouchableOpacity key={type} style={styles.radioItem} onPress={() => handleChange('type', type)}>
              <View style={[styles.radioCircle, form.type === type && styles.radioSelected]} />
              <Text style={styles.radioLabel}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Status Selection */}
        <Text style={styles.label}>Status</Text>
        <View style={styles.radioGroup}>
          {['Active', 'Inactive'].map((status) => (
            <TouchableOpacity key={status} style={styles.radioItem} onPress={() => handleChange('status', status)}>
              <View style={[styles.radioCircle, form.status === status && styles.radioSelected]} />
              <Text style={styles.radioLabel}>{status}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Submit */}
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </AuthBackground>
  );
};

export default AddClient;

const styles = StyleSheet.create({
  breadcrumb: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  breadcrumbArrow: {
    color: '#8a63d2',
    fontSize: 16,
    marginHorizontal: 6,
  },
  breadcrumbCurrent: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8a63d2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
  },
  breadcrumbCurrentText: {
    color: '#fff',
    marginLeft: 6,
    fontSize: 13,
    fontWeight: '600',
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: '#f9f9f9',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 8,
  },
  inputField: {
    flex: 1,
    height: 48,
    fontSize: 15,
    color: '#333',
  },
  label: {
    marginTop: 12,
    fontSize: 14,
    color: '#555',
    fontWeight: '600',
  },
  radioGroup: {
    flexDirection: 'row',
    marginBottom: 12,
    marginTop: 8,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#2d2d85',
    marginRight: 6,
  },
  radioSelected: {
    backgroundColor: '#2d2d85',
  },
  radioLabel: {
    fontSize: 14,
    color: '#333',
  },
  button: {
    backgroundColor: '#8ab81b',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
