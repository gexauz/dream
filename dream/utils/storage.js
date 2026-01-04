import AsyncStorage from '@react-native-async-storage/async-storage';

export const getUserFromStorage = async () => {
  const storedUser = await AsyncStorage.getItem('user');
  return storedUser ? JSON.parse(storedUser) : null;
};

export const clearUserStorage = async () => {
  await AsyncStorage.removeItem('user');
  await AsyncStorage.removeItem('user_id');
  await AsyncStorage.removeItem('account_type_id');
  await AsyncStorage.removeItem('designation_id');
};
