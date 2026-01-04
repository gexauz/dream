// components/Navbar.js or .tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import commonStyles from '../styles/commonStyles'; // Import global styles

export const Navbar = () => {
  return (
   <View style={commonStyles.navbar}> {/* Applying navbar style from commonStyles */}
      <Text style={commonStyles.navbarText}>Dream App</Text> {/* Applying text style from commonStyles */}
    </View>
  );
};

