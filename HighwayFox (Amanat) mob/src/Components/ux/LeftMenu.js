import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Alert, Image, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/LeftMenu/LeftMenuStyle';
import { getUserInfo, updateUserInfo } from '../../userStorage';

const LeftMenu = ({ onClose }) => {
    const navigation = useNavigation();
    const [userData, setUserData] = useState(null);
    const [isLoad, setIsLoad] = useState(false);

    useEffect(() => {
        fetchUserInfo();
    }, []);

    const fetchUserInfo = async () => {
        try {
            setIsLoad(true);
            const userInfo = await getUserInfo();

            if (userInfo) {
                setUserData(userInfo);
                setIsLoad(false);
            }

        } catch (error) {
            console.error('Error getting user info:', error);
        } finally {
            setIsLoad(false);
        }
    };

    if (userData === null) {
        return (
            <Text>Подождите, это может занять немного времени</Text>
        )
    }

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem('userInfo');
            navigation.navigate('Auth');
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    const updatePhoto = async () => {
        console.log("userData: ", userData.fullname);
        let result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            const photoUri = result.assets[0].uri;

            const formData = new FormData();
            formData.append('oldPhoto', userData.photo);
            formData.append('userId', userData.userId);
            formData.append('photo', {
                uri: photoUri, // Используем актуальный URI, а не newPhoto
                name: 'photoUser.jpg',
                type: 'image/jpeg',
            });

            try {
                console.log("test 3");
                const response = await fetch('https://amanat-global.garcom.kz/api-updatePhoto', {
                    method: 'POST',
                    body: formData,
                    headers: { 'Content-Type': 'multipart/form-data' },
                });

                const data = await response.json();

                if (data.success) {
                    Alert.alert("Успех", "Фотография обновлена. Перезапустите приложение, чтоб увидеть изменение");
                    updateUserInfo('photo', data.newPhoto);
                } else {
                    console.error("Ошибка загрузки фото:", data.message);
                }
            } catch (error) {
                console.error("Ошибка при обновлении фото:", error);
            }
        }
    };


    const goToBecameDriver = async () => {
        navigation.navigate('Questionnaire', {
            fullname: userData.fullname,
            lastname: userData.surname,
            middlename: userData.middlename,
            city: userData.city,
            phone: userData.phone,
            typeOfAccount: 'Driver',
            photo: userData.photo,
            type: 'became',
            userId: userData.userId
        });
    };



    return (
        <BlurView intensity={10} style={styles.background}>
            <TouchableOpacity onPress={onClose} style={{ width: '100%', height: '100%', position: 'absolute', zIndex: 100 }} />
            {!isLoad && (
                <View style={styles.container}>
                    <LinearGradient
                        colors={['#FF8800', '#FF3C00']}
                        start={[0, 0.5]}
                        end={[1, 0.5]}
                        style={styles.header}
                    >
                        <View style={styles.photoContainer}>
                            <Image source={{ uri: `https://amanat-global.garcom.kz/api-photoUsers/${userData.photo}` }} style={styles.photo} />
                            <TouchableOpacity onPress={updatePhoto} style={styles.editPhoto}>
                                <MaterialIcons name="mode-edit-outline" size={24} color="#FFF" />
                            </TouchableOpacity>
                        </View>
                        <Text style={[styles.infoText, { fontSize: 32 }]}>{userData.fullname} {userData.surname}</Text>
                        <Text style={styles.infoText}>{userData.phone}</Text>
                    </LinearGradient>
                    <TouchableOpacity onPress={onClose} style={styles.button}>
                        <Text style={styles.buttonText}>Главная</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('Contacts')} style={styles.button}>
                        <Text style={styles.buttonText}>Служба ремонта</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('Cabinet', { userData: userData })} style={styles.button}>
                        <Text style={styles.buttonText}>Личный кабинет</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('Settings', { userData: userData })} style={styles.button}>
                        <Text style={styles.buttonText}>Настройки</Text>
                    </TouchableOpacity>
                    {userData.typeOfAccount === 'Driver' && (
                        <TouchableOpacity onPress={() => navigation.navigate('MyAccount', { userData: userData })} style={styles.button}>
                            <Text style={styles.buttonText}>Мой баланс</Text>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity onPress={() => navigation.navigate('Help')} style={styles.button}>
                        <Text style={styles.buttonText}>Тех.поддержка</Text>
                    </TouchableOpacity>
                    {userData.typeOfAccount !== 'Driver' && (
                        <TouchableOpacity onPress={goToBecameDriver} style={styles.button}>
                            <Text style={styles.buttonText}>Стать водителем</Text>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity onPress={() => navigation.navigate('InfoScreen')} style={styles.button}>
                        <Text style={styles.buttonText}>Справка</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleLogout} style={[styles.button, { marginTop: 20 }]}>
                        <Text style={[styles.buttonText, { textDecorationLine: 'underline' }]}>Выйти</Text>
                    </TouchableOpacity>
                </View>
            )}
            <StatusBar translucent={true} backgroundColor="transparent" />
        </BlurView>
    );
};

export default LeftMenu;
