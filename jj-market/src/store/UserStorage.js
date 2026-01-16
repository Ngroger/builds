import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_STORAGE = 'USER_STORAGE';

export const saveAuthToken = async (token) => {
   try {
      await AsyncStorage.setItem(USER_STORAGE, token);
   } catch (error) {
      console.error('Ошибка при сохранении токена:', error);
   }
};

export const deleteAuthToken = async () => {
   try {
      await AsyncStorage.removeItem(USER_STORAGE);
   } catch (error) {
      console.error('Ошибка при удалении токена:', error);
   }
};

export const getAuthToken = async () => {
   try {
      const token = await AsyncStorage.getItem(USER_STORAGE);
      return token;
   } catch (error) {
      console.error('Ошибка при получении токена:', error);
      return null;
   }
};
