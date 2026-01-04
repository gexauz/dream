import React from 'react';
import { View, Text } from 'react-native';
import * as Animatable from 'react-native-animatable';
import AnimatedLottie from '../AnimatedLottie'; 
import { styles } from '../../styles/dashboardStyles';

const TodayProjects = ({ count, date }) => (
  <Animatable.View 
    animation="fadeInUp" 
    delay={700} 
    style={[styles.todayRow, { flexDirection: 'row', alignItems: 'center' }]}
  >

    {/* Left Side – Lottie Animation */}
    <View style={{ flex: 0.8, alignItems: 'center' }}>
    <AnimatedLottie
  sourceJson={require('../../assets/animations/ConstructionAnimation.json')}
  style={{ width: 120, height: 120 }}
  loop
/>

    </View>

    {/* Right Side – Text Area */}
    <View style={{ flex: 1.2 }}>
      <Text style={styles.todayCount}>{count}</Text>
      <Text style={styles.todayLabel}>Today Working Projects</Text>
      <Text style={styles.todayDate}>{date}</Text>
    </View>

  </Animatable.View>
);

export default TodayProjects;
