import { AntDesign, SimpleLineIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../styles/SettingsScreenStyle';
import { updateUserInfo } from '../../userStorage';

function SettingsScreen() {
    const navigate = useNavigation();
    const route = useRoute();
    const { userData } = route.params;
    const [fullname, onChangeFullname] = useState('');
    const [surname, onChangeSurname] = useState('');
    const [isSaveFullname, setIsSaveFullname] = useState(false);
    const [isSaveSurname, setIsSaveSurname] = useState(false);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        if (fullname !== '' && fullname !== null) {
            setIsSaveFullname(true);
        } else {
            setIsSaveFullname(false);
        }

        if (surname !== '' && surname !== null) {
            setIsSaveSurname(true);
        } else {
            setIsSaveSurname(false);
        }
    }, [fullname, surname]);

    const changeFullname = () => {
        fetch(`https://amanat-global.garcom.kz/api-updateUserName/${userData.userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ fullname }),
        })
            .then(response => {
                if (response.ok) {
                    updateUserInfo('fullname', fullname); // Обновление данных в AsyncStorage
                    setIsSaveFullname(false);
                    onChangeFullname('');
                } else {
                    console.error('Error updating fullname:', response.statusText);
                }
            })
            .catch(error => {
                console.error('Error updating fullname:', error);
            });
    };

    const changeSurname = () => {
        fetch(`https://amanat-global.garcom.kz/api-updateUserLastname/${userData.userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ lastname: surname }),
        })
            .then(response => {
                if (response.ok) {
                    updateUserInfo('surname', surname); // Обновление данных в AsyncStorage
                    setIsSaveSurname(false);
                    onChangeSurname('');
                } else {
                    console.error('Error updating surname:', response.statusText);
                }
            })
            .catch(error => {
                console.error('Error updating surname:', error);
            });
    };

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem('userInfo'); // Удаление данных пользователя из хранилища
            navigate.navigate('Registration'); // Перенаправление на экран регистрации
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    return (
        <View style={styles.background}>
            <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigate.goBack()}>
                    <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
                </TouchableOpacity>
                <Text style={styles.title}>Настройки</Text>
            </TouchableOpacity>
            <View style={{ marginTop: 80, paddingHorizontal: 24 }}>
                <View style={styles.field}>
                    <TextInput value={fullname} onChangeText={onChangeFullname} style={styles.input} placeholder={`${userData.fullname}`} />
                    {isSaveFullname && (
                        <TouchableOpacity onPress={changeFullname}>
                            <AntDesign name="save" size={24} color="#412300" />
                        </TouchableOpacity>
                    )}
                </View>
                <View style={[styles.field, { marginTop: 16 }]}>
                    <TextInput value={surname} onChangeText={onChangeSurname} style={styles.input} placeholder={`${userData.surname}`} />
                    {isSaveSurname && (
                        <TouchableOpacity onPress={changeSurname}>
                            <AntDesign name="save" size={24} color="#412300" />
                        </TouchableOpacity>
                    )}
                </View>
            </View>
            <TouchableOpacity onPress={() => handleLogout()} style={{ position: 'absolute', zIndex: 100, bottom: insets.bottom, width: '100%' }}>
                <Text style={{ fontSize: 20, color: '#ff0000', fontWeight: '300', textAlign: 'center' }}>Удалить аккаунт</Text>
            </TouchableOpacity>
            <StatusBar translucent={true} backgroundColor="transparent" />
        </View>
    )
};

export default SettingsScreen;
