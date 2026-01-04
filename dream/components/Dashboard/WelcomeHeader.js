import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { styles } from '../../styles/dashboardStyles';

const WelcomeHeader = ({ userName, onLogout }) => (
  <View style={styles.welcomeRow}>
    <Animatable.Text animation="fadeInDown" style={styles.welcomeText}>
      👋 Hi, {userName}!
    </Animatable.Text>

    <TouchableOpacity onPress={onLogout}>
      <MaterialCommunityIcons name="logout" size={28} color="#3d1e00" />
    </TouchableOpacity>
  </View>
);

export default WelcomeHeader;
