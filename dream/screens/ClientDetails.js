import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  ActivityIndicator,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { API_URL } from '../config';

// Theme colors
const colors = {
  background: '#fff8e1', // light golden background
  white: '#ffffff',
  black: '#222222',
  darkBrown: '#3d1e00',
  gold: '#ffe358',
  muted: '#999999',
  error: '#b00020',
};

// Helper to format date strings (YYYY-MM-DD or MySQL datetime)
const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  const date = new Date(dateStr);
  if (isNaN(date)) return dateStr; // fallback if invalid date
  return date.toLocaleDateString();
};

const InfoRow = ({ iconName, label, value }) => (
  <View style={styles.infoRow}>
    <MaterialCommunityIcons
      name={iconName}
      size={22}
      color={colors.darkBrown}
      style={{ width: 26 }}
    />
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value || 'N/A'}</Text>
  </View>
);

const ClientDetails = ({ route, navigation }) => {
  const { clientId } = route.params;
  const [clientDetails, setClientDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  const fetchClientDetails = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch(`${API_URL}/getClientDetails.php?id=${clientId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();

      if (json.status === 'success' && json.data) {
        setClientDetails(json.data);
      } else {
        setErrorMsg(json.message || 'Failed to load client details');
      }
    } catch (error) {
      setErrorMsg('Error fetching client details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClientDetails();
  }, [clientId]);

  if (loading) {
    return <ActivityIndicator size="large" color={colors.darkBrown} style={{ marginTop: 20 }} />;
  }

  if (errorMsg) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{errorMsg}</Text>
        <Button title="Retry" onPress={fetchClientDetails} color={colors.darkBrown} />
      </View>
    );
  }

  if (!clientDetails) {
    return (
      <View style={styles.centered}>
        <Text style={[styles.message, { color: colors.darkBrown }]}>No client details found.</Text>
        <Button title="Go Back" onPress={() => navigation.goBack()} color={colors.darkBrown} />
      </View>
    );
  }

  // Helper to open PDF or image links safely
  const openDocument = (filename) => {
    if (!filename) return;
    const url = `${API_URL}/uploads/${filename}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Cannot open document', 'Unsupported URL: ' + url);
      }
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Profile Picture and Name */}
      <View style={styles.headerCard}>
        {clientDetails.pic ? (
          <Image
            source={{ uri: `${API_URL}/uploads/${clientDetails.pic}` }}
            style={styles.profilePic}
          />
        ) : (
          <View style={[styles.profilePic, styles.noPic]}>
            <MaterialCommunityIcons name="account" size={60} color={colors.muted} />
          </View>
        )}
        <Text style={styles.title}>{clientDetails.client_name || 'Unnamed Client'}</Text>
      </View>

      {/* Personal Info Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Personal Information</Text>
        <InfoRow iconName="email" label="Email:" value={clientDetails.email} />
        <InfoRow iconName="phone" label="Mobile:" value={clientDetails.mobile} />
        <InfoRow iconName="phone-classic" label="Telephone:" value={clientDetails.telephone} />
        <InfoRow iconName="gender-male-female" label="Gender:" value={clientDetails.gender} />
        <InfoRow iconName="calendar" label="Date of Birth:" value={formatDate(clientDetails.dob)} />
        <InfoRow iconName="blood-bag" label="Blood Group:" value={clientDetails.blood_group} />
      </View>

      {/* Documents Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Documents</Text>

        <Text style={styles.docLabel}>
          <MaterialCommunityIcons name="card-account-details" size={18} color={colors.darkBrown} /> PAN:
        </Text>
        {clientDetails.pan ? (
          clientDetails.pan.toLowerCase().endsWith('.pdf') ? (
            <TouchableOpacity style={styles.linkRow} onPress={() => openDocument(clientDetails.pan)}>
              <MaterialCommunityIcons name="file-pdf-box" size={26} color={colors.darkBrown} />
              <Text style={styles.linkText}>View PAN PDF</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => openDocument(clientDetails.pan)}>
              <Image source={{ uri: `${API_URL}/uploads/${clientDetails.pan}` }} style={styles.docImage} />
            </TouchableOpacity>
          )
        ) : (
          <Text style={styles.muted}>Not Available</Text>
        )}

        <Text style={styles.docLabel}>
          <MaterialCommunityIcons name="card-account-details-outline" size={18} color={colors.darkBrown} /> Aadhaar:
        </Text>
        {clientDetails.aadhaar ? (
          clientDetails.aadhaar.toLowerCase().endsWith('.pdf') ? (
            <TouchableOpacity style={styles.linkRow} onPress={() => openDocument(clientDetails.aadhaar)}>
              <MaterialCommunityIcons name="file-pdf-box" size={26} color={colors.darkBrown} />
              <Text style={styles.linkText}>View Aadhaar PDF</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => openDocument(clientDetails.aadhaar)}>
              <Image source={{ uri: `${API_URL}/uploads/${clientDetails.aadhaar}` }} style={styles.docImage} />
            </TouchableOpacity>
          )
        ) : (
          <Text style={styles.muted}>Not Available</Text>
        )}
      </View>

      {/* Location & Dates Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Location & Dates</Text>
        <InfoRow iconName="map-marker" label="Permanent Location:" value={clientDetails.permanent_location} />
        <InfoRow iconName="map-marker-radius" label="Current Location:" value={clientDetails.current_location} />
        <InfoRow iconName="calendar-check" label="Joined:" value={formatDate(clientDetails.join_date)} />
        <InfoRow iconName="clock-outline" label="Created At:" value={formatDate(clientDetails.created_at)} />
        <InfoRow iconName="account-check" label="Status:" value={clientDetails.status} />
      </View>

      {/* Projects Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Projects</Text>
       {clientDetails.projects && clientDetails.projects.length > 0 ? (
  clientDetails.projects.map((proj) => (
    <TouchableOpacity
      key={proj.id}
      onPress={() => navigation.navigate('ProjectDetails', { projectId: proj.id })}
      style={styles.projectRow}
    >
      <MaterialCommunityIcons name="office-building" size={20} color={colors.darkBrown} />
      <Text style={styles.projectLink}> {proj.name}</Text>
    </TouchableOpacity>
  ))
) : (
  <Text style={styles.muted}>No projects assigned</Text>
)}


        <TouchableOpacity
          style={styles.addProjectButton}
          onPress={() => navigation.navigate('AddProject', { clientId: clientDetails.user_id })}
        >
          <Text style={styles.addProjectButtonText}>➕ Add Project</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 20 }}>
        <Button title="Go Back" onPress={() => navigation.goBack()} color={colors.darkBrown} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: colors.background,
    paddingBottom: 50,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 12,
    color: colors.darkBrown,
    textAlign: 'center',
  },
  profilePic: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: colors.gold,
    alignSelf: 'center',
  },
  noPic: {
    backgroundColor: colors.muted + '33', // slight transparent muted bg
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 15,
    marginTop: 20,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  headerCard: {
    backgroundColor: colors.white,
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginBottom: 10,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
    color: colors.darkBrown,
    borderBottomWidth: 1,
    borderBottomColor: colors.gold,
    paddingBottom: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontWeight: '600',
    marginRight: 6,
    width: 140,
    color: colors.darkBrown,
  },
  value: {
    fontSize: 14,
    color: colors.black,
    flexShrink: 1,
  },
  docLabel: {
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 6,
    color: colors.darkBrown,
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  linkText: {
    marginLeft: 8,
    color: colors.darkBrown,
    fontSize: 15,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  docImage: {
    width: 200,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.darkBrown,
    alignSelf: 'center',
  },
  muted: {
    color: colors.muted,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
    marginTop: 20,
    color: colors.darkBrown,
  },
  errorText: {
    color: colors.error,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
projectRow: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 4,
},
projectLink: {
  color: colors.darkBrown,
  fontWeight: '600',
  marginLeft: 8,
},

  addProjectButton: {
    marginTop: 12,
    backgroundColor: colors.gold,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  addProjectButtonText: {
    color: colors.darkBrown,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default ClientDetails;
