import React, { useContext } from 'react';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { View, Text, StyleSheet, Image, Alert } from 'react-native';
import { TouchableRipple } from 'react-native-paper';
import { AuthContext } from '../contexts/AuthContext';
import { API_URL } from "../config";

const Sidebar = (props) => {
  const { user, logout } = useContext(AuthContext);
  const accountTypeId = user?.account_type_id?.toString();

  const currentRoute = props.state?.routeNames[props.state?.index];
  const isActive = (screen) => currentRoute === screen;

  const handleLogout = () => {
    Alert.alert('Confirm Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);
  };

  const MenuItem = ({ label, screen }) => (
    <TouchableRipple
      rippleColor="#38211133"
      onPress={() => props.navigation.navigate(screen)}
      style={[styles.menuItem, isActive(screen) && styles.activeItem]}
    >
      <Text style={[styles.menuLabel, isActive(screen) && styles.activeLabel]}>{label}</Text>
    </TouchableRipple>
  );

  return (
    <DrawerContentScrollView {...props} style={styles.container}>
      {user && (
        <>
          <Image source={{ uri: `${API_URL}/uploads/${user.pic}` }} style={styles.userImage} />
          <Text style={styles.userText}>Hi {user.name}</Text>
        </>
      )}

   <MenuItem label="Dashboard" screen="Dashboard" />

{accountTypeId && (
  <>
    {(accountTypeId === '1' || accountTypeId === '2' || accountTypeId === '3') && (
      <MenuItem label="Projects" screen="Projects" />
    )}
    {(accountTypeId === '1' || accountTypeId === '2') && (
      <MenuItem label="Clients" screen="Clients" />
    )}
    {(accountTypeId === '1' || accountTypeId === '2' || accountTypeId === '3') && (
      <MenuItem label="Workforce" screen="Employees" />
    )}
    {accountTypeId === '1' && (
      <>
        <MenuItem label="Report" screen="Report" />
        <MenuItem label="Settings" screen="Settings" />
        {/* Make sure these screens exist in your drawer/stack */}
        <MenuItem label="Project File Group" screen="ProjectFileGroup" />
        <MenuItem label="Project Users" screen="ProjectUsersStack" />
      </>
    )}
 


          {/* Logout */}
          <TouchableRipple rippleColor="#ff000033" onPress={handleLogout} style={styles.menuItem}>
            <Text style={[styles.menuLabel, { color: 'red' }]}>Logout</Text>
          </TouchableRipple>

          {/* Footer */}
          <View style={styles.footerCard}>
            <Image source={require('../assets/splash.png')} style={styles.footerLogo} resizeMode="contain" />
            <View style={styles.footerTextWrap}>
              <Text style={styles.footerTitle}>DreamBuilderz</Text>
              <Text style={styles.footerSubtitle}>Powered by GEXAUZ</Text>
            </View>
          </View>
        </>
      )}
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingLeft: 15 },
  menuItem: { paddingVertical: 14, paddingLeft: 5, marginRight: 25, borderRadius: 10 },
  activeItem: { backgroundColor: "#38211122" },
  menuLabel: { color: "#6d6c6cff", fontWeight: "600", fontSize: 15 },
  activeLabel: { color: "#382111", fontWeight: "700" },
  userImage: { width: 80, height: 80, borderRadius: 40, marginTop: 10, borderWidth: 2, borderColor: "#f8cb55" },
  userText: { marginTop: 5, color: "#382111", fontSize: 15, fontWeight: "600" },
  footerCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#382111", padding: 15, borderRadius: 12, marginTop: 20, marginBottom: 30 },
  footerLogo: { width: 50, height: 50, borderRadius: 10 },
  footerTextWrap: { marginLeft: 15 },
  footerTitle: { fontSize: 16, fontWeight: "700", color: "#f8cb55" },
  footerSubtitle: { fontSize: 13, color: "#ccc", marginTop: 2 },
});

export default Sidebar;
