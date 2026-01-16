import AsyncStorage from '@react-native-async-storage/async-storage';

// Метод для получения информации о пользователе из AsyncStorage
export const getUserInfo = async () => {
    try {
        const userInfoJSON = await AsyncStorage.getItem('userInfo');
        if (userInfoJSON !== null) {
            const userInfo = JSON.parse(userInfoJSON);
            return userInfo;
        } else {
            return null;
        }
    } catch (error) {
        console.error('Error getting user info from AsyncStorage:', error);
        throw new Error('Error getting user info from AsyncStorage');
    }
};

// Метод для добавления информации о пользователе в AsyncStorage
export const addUserInfo = async (userInfo) => {
    try {
        const userInfoJSON = JSON.stringify(userInfo);
        await AsyncStorage.setItem('userInfo', userInfoJSON);
    } catch (error) {
        console.error('Error adding user info to AsyncStorage:', error);
        throw new Error('Error adding user info to AsyncStorage');
    }
};

export const updateUserInfo = async (field, value) => {
    try {
        // Получаем текущую информацию о пользователе из AsyncStorage
        const userInfoJSON = await AsyncStorage.getItem('userInfo');
        if (userInfoJSON !== null) {
            // Преобразуем JSON в объект
            let userInfo = JSON.parse(userInfoJSON);
            
            // Обновляем значение указанного поля
            userInfo[field] = value;
            
            // Преобразуем объект обратно в JSON
            const updatedUserInfoJSON = JSON.stringify(userInfo);
            
            // Сохраняем обновленную информацию в AsyncStorage
            await AsyncStorage.setItem('userInfo', updatedUserInfoJSON);
        }
    } catch (error) {
        console.error('Error updating user info in AsyncStorage:', error);
        throw new Error('Error updating user info in AsyncStorage');
    }
};

const userInfo = {
    fullname: 'John Doe',
    surname: 'Doe',
    photo: 'photo-url',
    phone: '123-456-7890',
    userId: '12345'
};