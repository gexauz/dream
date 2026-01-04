import React from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import * as Animatable from 'react-native-animatable';

const { width, height } = Dimensions.get('window');

const slides = [
  {
    key: 'one',
    title: 'Welcome to Dream!',
    text: 'Manage your projects efficiently.',
    backgroundColor: '#ecbf4c',
  },
  {
    key: 'two',
    title: 'Upload & Track',
    text: 'Upload plans, assign tasks, and track progress.',
    backgroundColor: '#f5a623',
  },
  {
    key: 'three',
    title: 'Stay Organized',
    text: 'Collaborate with your team easily.',
    backgroundColor: '#f78fb3',
  },
];

export default function IntroSlider({ onDone }) {
  const _renderItem = ({ item }) => (
    <View style={[styles.slide, { backgroundColor: item.backgroundColor }]}>
      <Animatable.Text animation="fadeInDown" duration={800} style={styles.title}>
        {item.title}
      </Animatable.Text>
      <Animatable.Text animation="fadeInUp" delay={300} duration={800} style={styles.text}>
        {item.text}
      </Animatable.Text>
    </View>
  );

  return (
    <AppIntroSlider
      renderItem={_renderItem}
      data={slides}
      onDone={onDone}
      showSkipButton
      onSkip={onDone}
      dotStyle={styles.dot}
      activeDotStyle={styles.activeDot}
      renderNextButton={() => <Text style={styles.buttonText}>Next</Text>}
      renderDoneButton={() => <Text style={styles.buttonText}>Done</Text>}
      renderSkipButton={() => <Text style={styles.buttonText}>Skip</Text>}
    />
  );
}

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  dot: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  activeDot: {
    backgroundColor: '#000',
  },
  buttonText: {
    fontSize: 16,
    color: '#000',
    fontWeight: 'bold',
    paddingHorizontal: 15,
  },
});
