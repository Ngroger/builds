import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import MaskInput from 'react-native-mask-input';
import styles from '../../styles/AddBankCardStyle';
import WebViewModal from '../ui/modals/WebViewModal';

function AddBankCardScreen() {
    const navigate = useNavigation();
    const route = useRoute();
    const { userId } = route.params;
    const [numberOfCard, onChangeNumberOfCard] = useState();
    const [url, setUrl] = useState();
    const [isOpenWebView, setIsOpenWebView] = useState(false);
    const [isLoad, setIsLoad] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isFailure, setIsFailure] = useState(false);

    function determineBank(cardNumber) {
        // Проверяем, если номер карты пустой или не является строкой
        if (!cardNumber || typeof cardNumber !== 'string') {
            return "Invalid card number";
        }

        // Получаем первый символ номера карты
        var firstDigit = cardNumber.charAt(0);

        // Определяем банк на основе первого символа
        switch (firstDigit) {
            case '3':
                return "American Express";
            case '4':
                return "Visa";
            case '5':
                return "Mastercard";
            default:
                return "Unknown bank";
        }
    }

    const addBankCard = async () => {
        try {
            setIsLoad(true);
            const response = await fetch('https://amanat-global.garcom.kz/api-addBankCard', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    numberOfCard: numberOfCard,
                    userId: userId,
                    typeOfBank: determineBank(numberOfCard)
                }),
            });

            const responseJson = await response.json();
            console.log("responseJson: ", responseJson);

            if (responseJson.success) {
                setIsLoad(false);
                setUrl(responseJson.redirect_url);
                setIsOpenWebView(true);
            } else {
                setIsLoad(false);
                setUrl();
                setIsOpenWebView(false);
            }

        } catch (error) {
            console.log('add bank card error: ', error);
        }
    };


    return (
        <View style={styles.background}>
            <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigate.goBack()}>
                    <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
                </TouchableOpacity>
                <Text style={styles.title}>Добавить карту</Text>
            </TouchableOpacity>
            <View style={{ marginTop: 64, height: '100%', paddingHorizontal: 24, alignItems: 'center' }}>
                <View style={styles.inputField}>
                    {/* <TextInput keyboardType='numeric'onChangeText={onChangeNumberOfCard} maxLength={16} style={styles.input} placeholder='Номер карты' placeholderTextColor='#ABA9B9' /> */}
                    <MaskInput
                        placeholder="Номер карты"
                        placeholderTextColor="#ABA9B9"
                        value={numberOfCard}
                        keyboardType="numeric"
                        style={styles.input}
                        onChangeText={(masked, unmasked) => {
                            // Проверка на максимальное количество символов
                            if (masked.length <= 19) {
                                onChangeNumberOfCard(masked);
                            }

                        }}
                        mask={[
                            /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/
                        ]}
                    />
                </View>
                {!isSuccess && !isFailure && (
                    <TouchableOpacity disabled={isLoad} onPress={addBankCard} style={styles.addCardButton}>
                        <Text style={styles.buttonText}>
                            {isLoad ? 'В обработке' : 'Подтвердить'}
                        </Text>
                    </TouchableOpacity>
                )}
                {isSuccess && (
                    <TouchableOpacity onPress={() => navigate.navigate('Main')} style={[styles.addCardButton, { backgroundColor: '#4cd455' }]}>
                        <Text style={styles.buttonText}>
                            Успех
                        </Text>
                    </TouchableOpacity>
                )}
                {isFailure && (
                    <TouchableOpacity onPress={addBankCard} style={[styles.addCardButton, { backgroundColor: '#eb4034' }]}>
                        <Text style={styles.buttonText}>
                            Произошла ошибка. Повторить
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
            <WebViewModal
                url={url}
                modalVisible={isOpenWebView}
                onClose={() => setIsOpenWebView(false)}
                type='card'
                onSuccess={() => setIsSuccess(true)}
                onFailure={() => setIsFailure(false)}
            />
            <StatusBar translucent={true} backgroundColor='transparent' />
        </View>
    )
};

export default AddBankCardScreen;