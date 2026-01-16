import { AntDesign, Entypo, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/Registration/RegistrationClientStyle';
import { addUserInfo } from '../../userStorage';

const RegistrationClient = ({ phoneNumber, password }) => {
    const [surname, onChangeSurname] = useState('');
    const [fullname, onChangeFullname] = useState('');
    const [middlename, onChangeMiddlename] = useState('');
    const [city, onChangeCity] = useState('');
    const [photo, setPhoto] = useState(null);
    const [isCheckbox, setIsCheckbox] = useState(false);
    const [isError, setIsError] = useState(false);
    const navigation = useNavigation();

    const pickImage = async () => {
        try {
            // 1. Проверяем текущее состояние разрешения
            const { status, canAskAgain } = await ImagePicker.getMediaLibraryPermissionsAsync();

            // 2. Если ещё не дано разрешение
            if (status !== 'granted') {
                // 2.1. Пытаемся запросить
                const req = await ImagePicker.requestMediaLibraryPermissionsAsync();

                // 2.2. Если всё ещё не дали
                if (req.status !== 'granted') {
                    // 2.3. Если пользователь поставил галку "Don't ask again"
                    if (!req.canAskAgain) {
                        Alert.alert(
                            'Доступ к галерее отключён',
                            'Вы запретили доступ навсегда. Откройте настройки, чтобы включить доступ вручную.',
                            [
                                { text: 'Отмена', style: 'cancel' },
                                { text: 'Открыть настройки', onPress: () => Linking.openSettings() }
                            ]
                        );
                    } else {
                        Alert.alert(
                            'Нет доступа к галерее',
                            'Чтобы загрузить фото, нужно выдать разрешение.'
                        );
                    }
                    return;
                }
            }

            // 3. Если разрешение точно есть → открываем галерею
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 1,
            });

            // 4. Если пользователь выбрал фото
            if (!result.canceled) {
                setPhoto(result.assets[0].uri);
            }
        } catch (error) {
            console.error('pickImage ERROR:', error);
            Alert.alert('Ошибка', 'Что-то пошло не так при выборе изображения.');
        }
    };


    const regClient = async () => {
        if (surname !== '' && fullname !== '' && middlename !== '' && city !== '' && photo !== null && isCheckbox !== false) {
            setIsError(false);
            const formData = new FormData();

            formData.append('fullname', fullname);
            formData.append('lastname', surname);
            formData.append('middlename', middlename);
            formData.append('city', city);
            formData.append('phone', phoneNumber);
            formData.append('password', password);
            formData.append('typeOfAccount', 'Client');

            if (photo) {
                const filename = photo.split('/').pop();
                const type = 'image/jpg';
                formData.append('photo', {
                    uri: photo,
                    name: filename,
                    type,
                });
            }

            try {
                const response = await fetch('https://amanat-global.garcom.kz/api-regClient', {
                    method: 'POST',
                    body: formData,
                });

                if (response.ok) {
                    const responseData = await response.json();
                    if (responseData.success) {
                        const userInfo = {
                            fullname: responseData.fullname,
                            surname: responseData.surname,
                            photo: responseData.photo,
                            phone: responseData.phone,
                            userId: responseData.userId,
                            typeOfAccount: responseData.typeOfAccount
                        };

                        // Добавляем информацию о пользователе в AsyncStorage
                        await addUserInfo(userInfo);
                        navigation.navigate('Main');
                    } else {

                    }
                } else {
                    throw new Error('Registration failed');
                }
            } catch (error) {
                console.error('Error:', error);
            }
        } else {
            setIsError(true);
        }
    };

    return (
        <ScrollView keyboardShouldPersistTaps="handled" style={{ width: '100%', height: '100%' }}>
            <View style={styles.inputField}>
                <TextInput value={surname} onChangeText={onChangeSurname} style={styles.input} placeholder='Фамилия*' placeholderTextColor='#ABA9B9' />
            </View>
            <View style={styles.inputField}>
                <TextInput value={fullname} onChangeText={onChangeFullname} style={styles.input} placeholder='Имя*' placeholderTextColor='#ABA9B9' />
            </View>
            <View style={styles.inputField}>
                <TextInput value={middlename} onChangeText={onChangeMiddlename} style={styles.input} placeholder='Отчество' placeholderTextColor='#ABA9B9' />
            </View>
            <View style={styles.inputField}>
                <TextInput value={city} onChangeText={onChangeCity} style={styles.input} placeholder='Город*' placeholderTextColor='#ABA9B9' />
            </View>
            {photo === null ? (
                <View style={[styles.inputField, { justifyContent: 'center', alignItems: 'center', padding: 42, borderRadius: 32 }]}>
                    <TouchableOpacity onPress={pickImage} style={styles.pickPhoto}>
                        <Entypo name="plus" size={32} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.pickPhotoText}>Загрузите фото</Text>
                </View>
            ) : (
                <View style={styles.imageContainer}>
                    <Image source={{ uri: photo }} style={styles.image} />
                    <TouchableOpacity onPress={() => (setPhoto(null))} style={styles.deletePhoto}>
                        <AntDesign name="close" size={32} color="#FFF" />
                    </TouchableOpacity>
                </View>
            )}
            <View style={styles.checkboxContainer}>
                <TouchableOpacity onPress={() => setIsCheckbox(!isCheckbox)} style={isCheckbox ? styles.activeCheckbox : styles.checkbox}>
                    {isCheckbox && <Ionicons name="checkmark" size={16} color="#fff" />}
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Argeement')}>
                    <Text style={styles.titleCheckbox}>Я принимаю <Text onPress={() => navigation.navigate("PrivatePolicy")} style={{ textDecorationLine: 'underline' }}>Политику конфиденциальности</Text> и <Text onPress={() => navigation.navigate("PublicOffer")} style={{ textDecorationLine: 'underline' }}>Публичную оферту</Text></Text>
                </TouchableOpacity>
            </View>
            <View style={{ marginTop: 10 }}>
                {isError && <Text style={{ textAlign: 'center', fontWeight: '300', color: '#FF0000', marginBottom: 10, fontSize: 18 }}>Все поля обязательны к заполнению</Text>}
                <TouchableOpacity onPress={regClient} style={styles.buttonConfirm}>
                    <Text style={styles.buttonConfirmText}>Подтвердить</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default RegistrationClient;