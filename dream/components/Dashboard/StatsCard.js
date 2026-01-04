import React from 'react';
import { Text } from 'react-native';
import * as Animatable from 'react-native-animatable';
import { styles } from '../../styles/dashboardStyles';

const StatsCard = ({ value, title }) => (
  <Animatable.View animation="fadeInRight" duration={600} style={styles.cardThreeColumn}>
    <Text style={styles.valueSmall}>{value}</Text>
    <Text style={styles.labelSmall}>{title}</Text>
  </Animatable.View>
);

export default StatsCard;
