import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Speech from 'expo-speech';
import { Audio } from 'expo-av'; // fixed import
import LottieView from 'lottie-react-native';
import { API_URL } from '../../config';

const DashboardBirthday = () => {
  const [birthdays, setBirthdays] = useState(null);
  const [showBgAnimation, setShowBgAnimation] = useState(false);
  const [sound, setSound] = useState(null);

  /* ---------------- LOAD BIRTHDAYS ---------------- */
  useEffect(() => {
    fetch(`${API_URL}getBirthdays.php`)
      .then(res => res.json())
      .then(data => {
        setBirthdays(data);
        if (data?.count > 0 && data?.names?.length > 0) {
          data.names.forEach(name => greetBirthday(name));
        }
      })
      .catch(err => console.error('Birthday error:', err));
  }, []);

  /* ---------------- TEXT-TO-SPEECH ---------------- */
  const greetBirthday = (name) => {
    Speech.speak(
      `DreamBuilderz wishes you success, happiness, and good health on your birthday. ${name}`,
      { language: 'en-US', pitch: 1.05, rate: 0.9, volume: 1 }
    );
  };

  /* ---------------- PLAY MP3 SOUND ---------------- */
  const playSound = async () => {
    try {
      const { sound: newSound } = await Audio.Sound.createAsync(
        require('../../assets/crowd-cheer-and-applause.mp3')
      );
      setSound(newSound);
      await newSound.playAsync();
    } catch (e) {
      console.log('Sound error:', e);
    }
  };

  /* ---------------- CARD PRESS ---------------- */
  const handleCardPress = () => {
    playSound();
    setShowBgAnimation(true);
    setTimeout(() => {
      setShowBgAnimation(false);
    }, 3000);
  };

  /* ---------------- CLEANUP ---------------- */
  useEffect(() => {
    return () => sound?.unloadAsync();
  }, [sound]);

  /* ---------------- UI ---------------- */
  return (
    <View style={styles.container}>
      {birthdays?.count > 0 && (
        <TouchableOpacity onPress={handleCardPress} activeOpacity={0.9}>
          <View style={styles.cardRow}>
            {/* ANIMATION LEFT */}
            <View style={styles.left}>
              <View style={styles.animationWrapper}>
                <LottieView
                  source={
                    showBgAnimation
                      ? require('../../assets/animations/bgbirthday.json')
                      : require('../../assets/animations/birthday.json')
                  }
                  autoPlay
                  loop
                  style={styles.lottie}
                />
              </View>
            </View>

            {/* DETAILS RIGHT */}
            <View style={styles.right}>
              <Text style={styles.title}>Birthday</Text>
              {birthdays?.names?.length > 0 && (
                <Text style={styles.names}>
                  🎂 {birthdays.names.join(', ')}
                </Text>
              )}
            </View>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 1, marginBottom: 20, flex: 1 },
  cardRow: {
    flexDirection: 'row',
    backgroundColor: '#ffe358',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#3d1e00',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  left: { width: '50%', justifyContent: 'center', alignItems: 'center' },
  animationWrapper: {
    width: '100%',
    backgroundColor: '#ffe358',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  right: { width: '50%', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#3d1e00' },
  names: { fontSize: 13, color: '#3d1e00', marginTop: 6 },
  lottie: { width: '100%', height: 120 },
});

export default DashboardBirthday;
