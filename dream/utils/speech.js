import * as Speech from 'expo-speech';

export const greetUser = (name) => {
  const voice = {
    language: 'en-US',
    pitch: 1.05,
    volume: 1.0,
  };

  Speech.speak(`Hi ${name}`, { ...voice, rate: 0.7 });

  setTimeout(() => {
    Speech.speak(`Welcome back to DreamBuilderz.`, { ...voice, rate: 0.9 });
  }, 1500);

  setTimeout(() => {
    Speech.speak(`We build your dream.`, { ...voice, rate: 0.6 });
  }, 3500);
};
