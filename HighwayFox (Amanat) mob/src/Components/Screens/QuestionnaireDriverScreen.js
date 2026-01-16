import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MaskInput from 'react-native-mask-input';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../styles/QuestionnaireDriverStyle';
import { addUserInfo, getUserInfo, updateUserInfo } from '../../userStorage';
import TypesOfCargo from '../ui/accordions/TypeOfCargo';
import TypeOfVehicle from '../ui/accordions/TypeOfVehicle';
import PhotoInput from '../ux/PhotoInput';


function QuestionnaireDriverScreen({ route }) {
    const navigate = useNavigation();
    const { fullname, lastname, middlename, city, phone, typeOfAccount, photo, type, userId, password } = route.params;

    const [date, onChangeData] = useState();
    const [location, onChangeLocation] = useState();

    const [minWeight, onChangeMinWeight] = useState();
    const [maxWeight, onChangeMaxWeight] = useState();
    const [minVolume, onChangeMinVolume] = useState();
    const [maxVolume, onChangeMaxVolume] = useState();

    const [long, onChangeLong] = useState();
    const [width, onChangeWidth] = useState();
    const [height, onChangeHeight] = useState();

    const [typeOfVehicle, setTypeOfVechile] = useState();
    const [isOpenTypeOfVehicle, setOpenTypeOfVehicle] = useState(false);

    const [typesOfCargo, setTypesOfCargo] = useState([]);
    const [isOpenTypeOfCargo, setOpenTypeOfCargo] = useState(false);

    const [photoRightsFront, setPhotoRightsFront] = useState(null);
    const [photoRightsBack, setPhotoRightsBack] = useState(null);
    const [idCard, setIdCard] = useState(null);
    const [techPassport, setTechPassport] = useState(null);
    const [selfie, setSelfie] = useState(null);

    const [isError, setIsError] = useState(false);

    const insets = useSafeAreaInsets();

    const pickImage = async (setStateFunction) => {
        try {
            // 1. Проверяем текущее состояние разрешения на камеру
            const { status, canAskAgain } = await ImagePicker.getCameraPermissionsAsync();

            // 2. Если нет разрешения - пытаемся запросить
            if (status !== 'granted') {
                const req = await ImagePicker.requestCameraPermissionsAsync();

                // 3. Если всё ещё не дали
                if (req.status !== 'granted') {
                    if (!req.canAskAgain) {
                        Alert.alert(
                            'Доступ к камере отключён',
                            'Вы запретили доступ навсегда. Откройте настройки, чтобы включить доступ вручную.',
                            [
                                { text: 'Отмена', style: 'cancel' },
                                { text: 'Открыть настройки', onPress: () => Linking.openSettings() }
                            ]
                        );
                    } else {
                        Alert.alert(
                            'Нет доступа к камере',
                            'Чтобы сделать фото, нужно разрешение.'
                        );
                    }
                    return;
                }
            }

            // 4. Тут уже точно есть разрешение, вызываем камеру
            const result = await ImagePicker.launchCameraAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 1,
            });

            // 5. Если пользователь реально сделал фото
            if (!result.canceled) {
                setStateFunction(result.assets[0].uri);
            }

        } catch (error) {
            console.error('pickImage ERROR:', error);
            Alert.alert('Ошибка', 'Что-то пошло не так при доступе к камере.');
        }
    };


    const selectTypeOfVehicle = (vehicle) => {
        setTypeOfVechile(vehicle);
        setOpenTypeOfVehicle(false);
    }

    const toggleOpenTypeOfVehicle = () => {
        setOpenTypeOfVehicle(!isOpenTypeOfVehicle)
    }

    const toggleOpenTypesOfCargo = () => {
        setOpenTypeOfCargo(!isOpenTypeOfCargo)
    }

    const selectTypesOfCargo = (cargo) => {
        // Проверяем, есть ли тип груза в массиве
        const cargoIndex = typesOfCargo.indexOf(cargo);

        if (cargoIndex !== -1) {
            // Если тип груза уже присутствует, удаляем его
            const updatedTypes = [...typesOfCargo];
            updatedTypes.splice(cargoIndex, 1);
            setTypesOfCargo(updatedTypes);
        } else {
            // Если тип груза отсутствует, добавляем его
            setTypesOfCargo((prevTypes) => [...prevTypes, cargo]);
        }
    }

    const regDriver = async () => {
        if (fullname !== '' && lastname !== '' && middlename !== '' && city !== '' && phone !== '' && typeOfAccount !== '' && photo !== null &&
            type !== '' && userId !== '' && date !== '' && location !== '' && minWeight !== '' && maxWeight !== '' && minVolume !== '' &&
            maxVolume !== '' && long !== '' && width !== '' && height !== '' && typeOfVehicle !== '' && typesOfCargo.length > 0 &&
            photoRightsFront !== null && photoRightsBack !== null && idCard !== null && techPassport !== null && selfie !== null) {
            setIsError(false);
            try {
                const formData = new FormData();
                formData.append('fullname', fullname);
                formData.append('lastname', lastname);
                formData.append('middlename', middlename);
                formData.append('city', city);
                formData.append('phone', phone);
                formData.append('typeOfAccount', typeOfAccount);
                formData.append('date', date);
                formData.append('location', location);
                formData.append('minWeight', minWeight);
                formData.append('maxWeight', maxWeight);
                formData.append('minVolume', minVolume);
                formData.append('maxVolume', maxVolume);
                formData.append('long', long);
                formData.append('width', width);
                formData.append('height', height);
                formData.append('typeOfVehicle', typeOfVehicle);
                formData.append('password', password);
                // formData.append('typesOfCargo', JSON.stringify(typesOfCargo));
                typesOfCargo.forEach((cargo, index) => {
                    formData.append(`categoryOfCargo${index + 1}`, cargo);
                });

                // Добавление изображений к форме данных
                if (photo) formData.append('photo', { uri: photoRightsFront, name: 'photoUser', type: 'image/jpg' });
                if (photoRightsFront) formData.append('photoRightsFront', { uri: photoRightsFront, name: 'photoRightsFront', type: 'image/jpg' });
                if (photoRightsBack) formData.append('photoRightsBack', { uri: photoRightsBack, name: 'photoRightsBack', type: 'image/jpg' });
                if (idCard) formData.append('idCard', { uri: idCard, name: 'idCard', type: 'image/jpg' });
                if (techPassport) formData.append('techPassport', { uri: techPassport, name: 'techPassport', type: 'image/jpg' });
                if (selfie) formData.append('selfie', { uri: selfie, name: 'selfie', type: 'image/jpg' });

                const response = await fetch('https://amanat-global.garcom.kz/api-regDriver', {
                    method: 'POST',
                    body: formData,
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'multipart/form-data',
                    },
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

                        // Получаем и логируем все данные из UserStorage
                        const userInfoFromStorage = await getUserInfo();
                        navigate.navigate('Main');

                    }
                } else {
                    throw new Error('Registration failed' + response);
                }
            } catch (error) {
                // Добавьте здесь обработку ошибок, например, показ сообщения об ошибке
            }
        } else {
            setIsError(true);
        }
    };

    const becameDriver = async () => {
        try {
            const formData = new FormData();
            formData.append('userId', userId);
            formData.append('date', date);
            formData.append('location', location);
            formData.append('minWeight', minWeight);
            formData.append('maxWeight', maxWeight);
            formData.append('minVolume', minVolume);
            formData.append('maxVolume', maxVolume);
            formData.append('long', long);
            formData.append('width', width);
            formData.append('height', height);
            formData.append('typeOfVehicle', typeOfVehicle);
            typesOfCargo.forEach((cargo, index) => {
                formData.append(`categoryOfCargo${index + 1}`, cargo);
            });

            if (photoRightsFront) formData.append('photoRightsFront', { uri: photoRightsFront, name: 'photoRightsFront', type: 'image/jpg' });
            if (photoRightsBack) formData.append('photoRightsBack', { uri: photoRightsBack, name: 'photoRightsBack', type: 'image/jpg' });
            if (idCard) formData.append('idCard', { uri: idCard, name: 'idCard', type: 'image/jpg' });
            if (techPassport) formData.append('techPassport', { uri: techPassport, name: 'techPassport', type: 'image/jpg' });
            if (selfie) formData.append('selfie', { uri: selfie, name: 'selfie', type: 'image/jpg' });

            const response = await fetch('https://amanat-global.garcom.kz/api-becomeDriver', {
                method: 'POST',
                body: formData,
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.ok) {
                const responseData = await response.json();
                if (responseData.success) {

                    // Добавляем информацию о пользователе в AsyncStorage
                    await updateUserInfo('typeOfAccount', typeOfAccount);

                    navigate.navigate('Main');

                }
            } else {
                throw new Error('Registration failed' + response);
            }
        } catch (error) {

        }
    }

    return (
        <View style={styles.background}>
            <View style={styles.container}>
                <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                    <View style={styles.leftIconWrapper}>
                        <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
                    </View>
                    <Text style={styles.title}>Анкета</Text>
                </TouchableOpacity>

                <ScrollView keyboardShouldPersistTaps="handled">
                    <Text style={styles.subtitle}>Личная информация</Text>
                    <View style={styles.inputField}>
                        <MaskInput
                            placeholder="Дата рождения"
                            placeholderTextColor="#ABA9B9"
                            value={date}
                            keyboardType="numeric"
                            style={styles.input}
                            onChangeText={(masked, unmasked) => {
                                // Проверка на максимальное количество символов
                                if (masked.length <= 10) {
                                    onChangeData(masked);
                                }
                            }}
                            mask={[
                                /\d/, /\d/, '.', /\d/, /\d/, '.', /\d/, /\d/, /\d/, /\d/,
                            ]}
                        />
                    </View>
                    <View style={styles.inputField}>
                        <TextInput value={location} onChangeText={onChangeLocation} style={styles.input} placeholder='Местожительства' placeholderTextColor='#ABA9B9' />
                    </View>
                    <Text style={[styles.subtitle, { marginTop: 24 }]}>Грузовая информация</Text>
                    <View style={styles.fieldsContainer}>
                        <View style={[styles.inputField, { width: '48%' }]}>
                            <TextInput keyboardType='numeric' value={minWeight} onChangeText={onChangeMinWeight} style={styles.input} placeholder='Мин. вес (кг)' placeholderTextColor='#ABA9B9' />
                        </View>
                        <View style={[styles.inputField, { width: '48%' }]}>
                            <TextInput keyboardType='numeric' value={maxWeight} onChangeText={onChangeMaxWeight} style={styles.input} placeholder='Макс. вес (кг)' placeholderTextColor='#ABA9B9' />
                        </View>
                    </View>
                    <View style={styles.fieldsContainer}>
                        <View style={[styles.inputField, { width: '48%' }]}>
                            <TextInput keyboardType='numeric' value={minVolume} onChangeText={onChangeMinVolume} style={[styles.input, { fontSize: 16 }]} placeholder='Мин. объем (м)' placeholderTextColor='#ABA9B9' />
                        </View>
                        <View style={[styles.inputField, { width: '48%' }]}>
                            <TextInput keyboardType='numeric' value={maxVolume} onChangeText={onChangeMaxVolume} style={[styles.input, { fontSize: 16 }]} placeholder='Макс. объем (м)' placeholderTextColor='#ABA9B9' />
                        </View>
                    </View>
                    {/* TypeOfVehicle */}
                    <TypeOfVehicle vehicle={typeOfVehicle} onClose={toggleOpenTypeOfVehicle} isOpen={isOpenTypeOfVehicle} select={selectTypeOfVehicle} />
                    {/* TypesOfCargo */}
                    <TypesOfCargo types={typesOfCargo} onClose={toggleOpenTypesOfCargo} isOpen={isOpenTypeOfCargo} select={selectTypesOfCargo} />
                    <Text style={[styles.subtitle, { marginTop: 24 }]}>Размер кузова</Text>
                    <View style={styles.fieldsContainer}>
                        <View style={[styles.inputField, { width: '30%' }]}>
                            <TextInput keyboardType='numeric' value={long} onChangeText={onChangeLong} style={[styles.input, { marginLeft: 4 }]} placeholder='Д. (м)' placeholderTextColor='#ABA9B9' />
                        </View>
                        <View style={[styles.inputField, { width: '30%' }]}>
                            <TextInput keyboardType='numeric' value={width} onChangeText={onChangeWidth} style={[styles.input, { marginLeft: 4 }]} placeholder='Ш. (м)' placeholderTextColor='#ABA9B9' />
                        </View>
                        <View style={[styles.inputField, { width: '30%' }]}>
                            <TextInput keyboardType='numeric' value={height} onChangeText={onChangeHeight} style={[styles.input, { marginLeft: 4 }]} placeholder='В. (м)' placeholderTextColor='#ABA9B9' />
                        </View>
                    </View>
                    <Text style={[styles.subtitle, { marginTop: 24 }]}>Документы</Text>
                    {/* photoRightsFront */}
                    <PhotoInput photo={photoRightsFront} title={'Фото прав (главня сторона)'} state={setPhotoRightsFront} select={pickImage} />
                    {/* photoRightsBack */}
                    <PhotoInput photo={photoRightsBack} title={'Фото прав (обратная сторона)'} state={setPhotoRightsBack} select={pickImage} />
                    {/* idCard */}
                    <PhotoInput photo={idCard} title={'Удостоверение личности'} state={setIdCard} select={pickImage} />
                    {/* TechPassport */}
                    <PhotoInput photo={techPassport} title={'Технический паспорт'} state={setTechPassport} select={pickImage} />
                    {/* photo */}
                    <PhotoInput photo={selfie} title={'Селфи'} state={setSelfie} select={pickImage} />
                    <View style={{ marginTop: 20, marginBottom: insets.bottom }}>
                        {isError && <Text style={{ textAlign: 'center', fontSize: 20, color: '#FF0000', paddingBottom: 10, fontWeight: '300' }}>Все обязательны к заполнению</Text>}
                        <TouchableOpacity onPress={type === 'new' ? regDriver : becameDriver} style={styles.acceptButton}>
                            <Text style={styles.buttonText}>Подтвердить</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
                <StatusBar style='dark' />
            </View>
        </View>
    )
};

export default QuestionnaireDriverScreen;