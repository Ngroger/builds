import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import MaskInput from 'react-native-mask-input';
import styles from '../../styles/QuestionnaireDriverStyle';
import { updateUserInfo } from '../../userStorage';

function EditPhoneScreen() {
    const navigate = useNavigation();
    const route = useRoute();
    const { userId } = route.params;
    const [phone, onChangePhone] = useState();

    const confrimChangePhone = async () => {
        const url = `https://amanat-global.garcom.kz/api-updatePhone/${userId}/${phone}`;

        try {
            const response = await fetch(url, {
                method: 'PUT'
            });

            if (!response.ok) {
                throw new Error('Ошибка сети: ' + response.status);
            }

            const data = await response.text();
            updateUserInfo('phone', phone)
                .then(() => {
                    Alert.alert("Сообщение", "Ваш номер телефона успешно изменён. Перезайдите в приложение")
                })
                .catch(error => {
                    console.error('Error updating user info:', error);
                });
            navigate.goBack(); // Возвращение на экран CabinetScreen
            return data;
        } catch (error) {
            console.error('Ошибка при обновлении номера:', error);
            throw error;
        }
    }

    return (
        <View style={styles.background}>
            <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigate.goBack()}>
                    <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
                </TouchableOpacity>
                <Text style={styles.title}>Изменить телефон</Text>
            </TouchableOpacity>
            <View style={{ paddingHorizontal: 24, height: '100%' }}>
                <Text style={styles.subtitle}>Введите новый номер телефона</Text>
                <View style={[styles.inputField, { marginTop: 20 }]}>
                    <MaskInput
                        placeholder="Hомер телефона"
                        placeholderTextColor="#ABA9B9"
                        value={phone}
                        keyboardType="numeric"
                        style={styles.input}
                        onChangeText={(masked, unmasked) => {
                            // Проверка на максимальное количество символов
                            if (masked.length <= 20) {
                                onChangePhone(masked);
                            }

                        }}
                        mask={[
                            '+', /\d/, ' ', '(', /\d/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, ' ', /\d/, /\d/, ' ', /\d/, /\d/
                        ]}
                    />
                </View>
                <TouchableOpacity onPress={confrimChangePhone} style={[styles.acceptButton, { marginTop: 24, padding: 24 }]}>
                    <Text style={styles.buttonText}>Подтвердить</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
};

export default EditPhoneScreen;