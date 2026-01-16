import React, { useState } from 'react';
import { Text, View, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import styles from '../../styles/Registration/RegistrationDriverStyle';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
//icons
import { Entypo, AntDesign, Ionicons } from '@expo/vector-icons';

function RegistrationDriver({ phoneNumber, password }) {
    const [surname, onChangeSurname] = useState('');
    const [fullname, onChangeFullname] = useState('');
    const [middlename, onChangeMiddlename] = useState('');
    const [city, onChangeCity] = useState('');
    const [photo, setPhoto] = useState(null);
    const navigation = useNavigation();
    const [isCheckbox, setIsCheckbox] = useState(false);
    const [isError, setIsError] = useState(false);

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


    const goToQuestionary = async () => {
        if (surname !== '' && fullname !== '' && middlename !== '' && city !== '' && photo !== null && isCheckbox !== false) {
            setIsError(false);
            navigation.navigate('Questionnaire', {
                fullname: fullname,
                lastname: surname,
                middlename: middlename,
                city: city,
                phone: phoneNumber,
                typeOfAccount: 'Driver',
                photo: photo,
                type: 'new',
                userId: 0,
                password: password
            });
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
                <TouchableOpacity onPress={goToQuestionary} style={styles.buttonConfirm}>
                    <Text style={styles.buttonConfirmText}>Подтвердить</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    )

};

export default RegistrationDriver;