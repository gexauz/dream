import { Audio } from 'expo-av';

let sound;

export const playWhoosh = async () => {
  try {
    const { sound: newSound } = await Audio.Sound.createAsync(
      require('../assets/whoosh-effect-405447.mp3')
    );

    sound = newSound;
    await sound.playAsync();
  } catch (error) {
    console.log('Error playing sound:', error);
  }
};

export const unloadSound = async () => {
  if (sound) {
    try {
      await sound.unloadAsync();
      sound = null;
    } catch (error) {
      console.log('Error unloading sound:', error);
    }
  }
};
