import { Feather, MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../../styles/Cabinet/CabinetScreenStyle';
import { updateUserInfo } from '../../../userStorage';

function CabinetScreen() {
    const navigate = useNavigation();
    const { userData } = useRoute().params;
    const [driverInfo, setDriverInfo] = useState(null);
    const [bankCards, setBankCards] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        fetchData();
    }, [userData.userId]);

    const fetchData = async () => {
        try {
            const driverResponse = await fetch(`https://amanat-global.garcom.kz/api-getDriver/${userData.userId}`);
            const driverData = await driverResponse.json();
            setDriverInfo(driverData.driver);

            const cardsResponse = await fetch(`https://amanat-global.garcom.kz/api-bankCards/${userData.userId}`);
            const cardsData = await cardsResponse.json();
            setBankCards(cardsData.bankCards);
        } catch (error) {
            console.error('Ошибка при загрузке данных:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const updatePhoto = async () => {
        let result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            const formData = new FormData();
            formData.append('oldPhoto', userData.photo);
            formData.append('userId', userData.userId);
            formData.append('photo', {
                uri: result.assets[0].uri,
                name: 'photoUser.jpg',
                type: 'image/jpeg',
            });

            try {
                const response = await fetch('https://amanat-global.garcom.kz/api-updatePhoto', {
                    method: 'POST',
                    body: formData,
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                const data = await response.json();
                if (data.success) {
                    Alert.alert('Успех', 'Фотография обновлена. Перезапустите приложение, чтобы увидеть изменение');
                    updateUserInfo('photo', data.newPhoto);
                } else {
                    console.error('Ошибка загрузки фото:', data.message);
                }
            } catch (error) {
                console.error('Ошибка при обновлении фото:', error);
            }
        }
    };

    const addBankCard = useCallback(() => {
        if (bankCards.length >= 3) {
            Alert.alert('Ошибка', 'Нельзя добавить больше 3 карт');
        } else {
            navigate.navigate('AddBank', { userId: userData.userId });
        }
    }, [bankCards.length, userData.userId]);

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem('userInfo');
            navigate.navigate('Registration');
        } catch (error) {
            console.error('Ошибка выхода:', error);
        }
    };

    if (isLoading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#FF8800" />
                <Text style={{ color: '#FF8800' }}>Загрузка...</Text>
            </View>
        );
    };

    const deleteCard = async (id) => {

        try {
            const response = await fetch('https://amanat-global.garcom.kz/api-deleteCard', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    user_id: userData.userId,
                    id: id
                })
            });

            const responseJson = await response.json();

            console.log("responseJson: ", responseJson);

            if (responseJson.success) {
                Alert.alert("Сообщение", "Карта удалена успешно");
                await fetchData();
            }
        } catch (error) {
            console.log("delete card error: ", error);
        }
    }

    return (
        <View style={styles.background}>
            <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                <SimpleLineIcons style={styles.menuIconContainer} name="arrow-left" size={18} color="#412300" />
                <Text style={styles.title}>Личный кабинет</Text>
            </TouchableOpacity>
            <View style={{ paddingHorizontal: 24 }}>
                <View style={styles.infoContainer}>
                    <View style={styles.photoContainer}>
                        <Image source={{ uri: `https://amanat-global.garcom.kz/api-photoUsers/${userData.photo}` }} style={styles.photo} />
                        <TouchableOpacity onPress={updatePhoto} style={styles.editPhoto}>
                            <MaterialIcons name="mode-edit-outline" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.infoText}>{userData.fullname} {userData.surname}</Text>
                </View>
                <View style={styles.field}>
                    <Text style={styles.titleInfo}>Номер телефона</Text>
                    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }} onPress={() => navigate.navigate('EditPhone', { userId: userData.userId })}>
                        <Text style={styles.info}>{userData.phone}</Text>
                        <SimpleLineIcons name="arrow-right" size={16} color="#FF8800" />
                    </TouchableOpacity>
                </View>
                {userData.typeOfAccount === 'Driver' && (
                    <TouchableOpacity onPress={() => navigate.navigate('EditVehicle', { vehicle: driverInfo.typeOfVehicle, userId: userData.userId })} style={styles.field}>
                        <Text style={styles.titleInfo}>Вид транспорта</Text>
                        <Text style={styles.info}>{driverInfo.typeOfVehicle}</Text>
                    </TouchableOpacity>
                )}
                {bankCards.map((card, index) => (
                    <View style={styles.field} key={index}>
                        <Text style={styles.titleInfo}>Карта {index + 1}</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                            <Text style={styles.info}>{card.typeOfBank} {card.numberOfCard.slice(-4)}</Text>
                            <TouchableOpacity disabled={!card.card_id} onPress={() => deleteCard(card.id)}>
                                <Feather name={card.card_id ? "trash-2" : "clock"} size={18} color="#FF8800" />
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </View>
            <View style={[styles.buttonsContainer, { marginBottom: insets.bottom }]}>
                <TouchableOpacity onPress={addBankCard} style={styles.addCardButton}>
                    <Text style={styles.buttonText}>Добавить карту</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                    <Text style={styles.exitButton}>Выйти</Text>
                </TouchableOpacity>
            </View>
            <StatusBar translucent />
        </View>
    );
};

export default CabinetScreen;
