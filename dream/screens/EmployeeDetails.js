import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
  Button,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { API_URL } from '../config';

const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  const date = new Date(dateStr);
  return isNaN(date) ? dateStr : date.toLocaleDateString();
};

const EmployeeDetails = ({ route, navigation }) => {
  const { employeeId } = route.params;
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  const fetchEmployeeDetails = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/getEmployeeDetails.php?id=${employeeId}`);
      const json = await response.json();
      if (json.success && json.employee) {
        setEmployee(json.employee);
      } else {
        setErrorMsg(json.message || 'Employee not found');
      }
    } catch (error) {
      setErrorMsg('Error fetching employee details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployeeDetails();
  }, [employeeId]);

  const openDocument = (url) => {
    if (!url) return;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) Linking.openURL(url);
      else Alert.alert('Cannot open document', 'Unsupported URL: ' + url);
    });
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#3D1E00" style={{ marginTop: 20 }} />;
  }

  if (errorMsg) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{errorMsg}</Text>
        <Button title="Retry" onPress={fetchEmployeeDetails} color="#3D1E00" />
      </View>
    );
  }

  if (!employee) {
    return (
      <View style={styles.centered}>
        <Text style={styles.message}>No employee details found.</Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} color="#3D1E00" />
      </View>
    );
  }

  const InfoRow = ({ iconName, label, value }) => (
    <View style={styles.infoRow}>
      <MaterialCommunityIcons name={iconName} size={20} color="#3D1E00" style={{ width: 26 }} />
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || 'N/A'}</Text>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* HEADER WITH GRADIENT */}
      <LinearGradient
        colors={['#CFA700', '#3D1E00']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerBox}
      >
        <Text style={styles.headerTitle}>Employee Profile</Text>
      </LinearGradient>

      {/* Profile Picture */}
      {employee.pic ? (
        <Image source={{ uri: employee.pic }} style={styles.profilePic} />
      ) : (
        <Text style={styles.muted}>No Profile Picture</Text>
      )}

      <Text style={styles.title}>{employee.name || 'Unnamed Employee'}</Text>

      {/* BASIC DETAILS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Employee Information</Text>
        <InfoRow iconName="badge-account" label="Account Type:" value={employee.account_type_name} />
        <InfoRow iconName="briefcase" label="Designation:" value={employee.designation_name} />
        <InfoRow iconName="calendar" label="Join Date:" value={formatDate(employee.join_date)} />
        <InfoRow iconName="account-check" label="Status:" value={employee.status} />
      </View>

      {/* PERSONAL INFO */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>
        <InfoRow iconName="email" label="Email:" value={employee.email} />
        <InfoRow iconName="phone" label="Mobile:" value={employee.mobile} />
        <InfoRow iconName="whatsapp" label="WhatsApp:" value={employee.telephone} />
        <InfoRow iconName="gender-male-female" label="Gender:" value={employee.gender} />
        <InfoRow iconName="calendar" label="Date of Birth:" value={formatDate(employee.dob)} />
        <InfoRow iconName="blood-bag" label="Blood Group:" value={employee.blood_group} />
      </View>

      {/* DOCUMENTS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Documents</Text>

        {/* PAN */}
        <Text style={styles.docLabel}>PAN:</Text>
        {employee.pan ? (
          employee.pan.toLowerCase().endsWith('.pdf') ? (
            <TouchableOpacity style={styles.linkRow} onPress={() => openDocument(employee.pan)}>
              <MaterialCommunityIcons name="file-pdf-box" size={24} color="#CFA700" />
              <Text style={styles.linkText}>View PAN</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => openDocument(employee.pan)}>
              <Image source={{ uri: employee.pan }} style={styles.docImage} />
            </TouchableOpacity>
          )
        ) : <Text style={styles.muted}>Not Available</Text>}

        {/* Aadhaar */}
        <Text style={styles.docLabel}>Aadhaar:</Text>
        {employee.aadhaar ? (
          employee.aadhaar.toLowerCase().endsWith('.pdf') ? (
            <TouchableOpacity style={styles.linkRow} onPress={() => openDocument(employee.aadhaar)}>
              <MaterialCommunityIcons name="file-pdf-box" size={24} color="#CFA700" />
              <Text style={styles.linkText}>View Aadhaar</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => openDocument(employee.aadhaar)}>
              <Image source={{ uri: employee.aadhaar }} style={styles.docImage} />
            </TouchableOpacity>
          )
        ) : <Text style={styles.muted}>Not Available</Text>}

        {/* Resume */}
        <Text style={styles.docLabel}>Resume:</Text>
        {employee.resume ? (
          <TouchableOpacity style={styles.linkRow} onPress={() => openDocument(employee.resume)}>
            <MaterialCommunityIcons name="file-pdf-box" size={24} color="#CFA700" />
            <Text style={styles.linkText}>Open Resume</Text>
          </TouchableOpacity>
        ) : <Text style={styles.muted}>Not Available</Text>}
      </View>

      {/* LOCATION */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Location Details</Text>
        <InfoRow iconName="map-marker" label="Permanent Location:" value={employee.permanent_location} />
        <InfoRow iconName="map-marker-radius" label="Current Location:" value={employee.current_location} />
        <InfoRow iconName="calendar-clock" label="Created At:" value={formatDate(employee.created_at)} />
      </View>

      <View style={{ marginTop: 20 }}>
        <Button title="Go Back" onPress={() => navigation.goBack()} color="#3D1E00" />
      </View>
    </ScrollView>
  );
};

/* THEME COLORS */
const colors = {
  gold: '#CFA700',
  dark: '#3D1E00',
  bg: '#FFF6D5',
  white: '#FFFFFF',
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: colors.bg },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  headerBox: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.white,
  },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginVertical: 12, color: colors.dark },
  profilePic: {
    width: 110, height: 110, borderRadius: 55,
    alignSelf: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: colors.gold,
  },
  section: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 17,
    marginBottom: 12,
    color: colors.dark,
    borderBottomWidth: 1,
    borderBottomColor: colors.gold,
    paddingBottom: 4,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  label: { fontWeight: '600', fontSize: 14, width: 130, color: colors.dark },
  value: { fontSize: 14, flexShrink: 1, color: '#333' },
  docLabel: { fontWeight: '600', fontSize: 14, marginTop: 10, color: colors.dark },
  linkRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  linkText: { marginLeft: 6, fontSize: 15, fontWeight: '600', color: colors.dark },
  docImage: { width: '100%', height: 150, resizeMode: 'contain', marginTop: 6, borderRadius: 6 },
  muted: { fontStyle: 'italic', marginBottom: 10, textAlign: 'center', color: '#777' },
  errorText: { fontWeight: 'bold', marginBottom: 10, color: '#B00020' },
  message: { textAlign: 'center', marginTop: 20, fontSize: 16 },
});

export default EmployeeDetails;
