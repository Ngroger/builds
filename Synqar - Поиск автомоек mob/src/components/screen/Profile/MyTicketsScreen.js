import { AntDesign, Ionicons, SimpleLineIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import UserStorage from '../../../store/UserStorage';
import createStyles from '../../../styles/MyTicketsScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';
import InfoModal from '../../ux/modals/InfoModal';
import WebViewModal from '../../ux/modals/WebView';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function MyTicketsScreen() {
    const navigation = useNavigation();
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [isOpenInfoModal, setIsOpenInfoModal] = useState(false);
    const [isLoad, setIsLoad] = useState(false);
    const [isLoadScreen, setIsLoadScreen] = useState(false);
    const [subscription, setSubscription] = useState(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isFailure, setIsFailure] = useState(false);
    const [url, setUrl] = useState(null);
    const [isOpenWebView, setIsOpenWebView] = useState(false);
    const [message, setMessage] = useState('');
    const insets = useSafeAreaInsets();

    useFocusEffect(
        useCallback(() => {
            fetchSubscription();
        }, [])
    );

    const fetchSubscription = async _ => {
        try {
            const userId = await UserStorage.getUserId();

            if (userId) {
                setIsLoadScreen(true)
                const response = await fetch(`https://synqar.kz/api/user/subscription/${userId}`, {
                    method: 'GET'
                });

                const responseJson = await response.json();

                if (responseJson.success) {
                    setIsLoadScreen(false);
                    setSubscription(responseJson.subscription);
                }
            }
        } catch (error) {
            console.log("fetch subscription error: ", error);
        } finally {
            setIsLoadScreen(false);
        }
    }

    const buySubscription = async _ => {
        try {
            const userId = await UserStorage.getUserId();

            if (userId) {
                setIsLoad(true);
                const response = await fetch('https://synqar.kz/api/user/subscription', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        user_id: userId
                    })
                });

                const responseJson = await response.json();

                if (responseJson.success) {
                    setIsLoad(false);
                    setMessage('');
                    setUrl(responseJson.redirect_url);
                    setIsOpenWebView(true);
                } else {
                    setIsLoad(false);
                    setIsFailure(true);
                    setUrl(null);
                    setIsOpenWebView(false);
                    setMessage(responseJson.message);
                }
            }
        } catch (error) {
            console.log("buy subscription error: ", error);
        }
    };

    const getButtonStyle = () => {
        if (isSuccess) return { backgroundColor: 'green' };
        if (isFailure) return { backgroundColor: 'red' };
        if (isLoad) return { backgroundColor: '#0F3DF3' };
        return {};
    };

    const getButtonText = () => {
        if (isSuccess) return "Успешно";
        if (isFailure) return "Произошла ошибка";
        if (isLoad) return "В обработке";
        return "Купить абонемент";
    };

    const handleButtonPress = () => {
        if (isSuccess) {
            navigation.goBack();
        } else {
            buySubscription();
        }
    };

    const onCloseModal = _ => {
        if (isSuccess) {
            Alert.alert("Абонемент куплен успешно", "Транзакция будет обрабатываться в течении 2-3 минут. После этого Вам будет доступен абонемент");
            setIsOpenWebView(false);
        } else setIsOpenWebView(false);
    }

    return (
        <View style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Профиль</Text>
                    <Text style={styles.subtitle}>Мои абонементы</Text>
                </View>
                <TouchableOpacity onPress={() => setIsOpenInfoModal(true)} style={styles.buttonInfo}>
                    <AntDesign name="question" size={24} color="black" />
                </TouchableOpacity>
            </View>
            {isLoadScreen && (
                <View style={{ flex: 1, width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={styles.noTicketsTitle}>Это может занять немного времени</Text>
                </View>
            )}
            {!isLoadScreen && (
                <>
                    {subscription ? (
                        <View style={styles.ticketContainer}>
                            <View style={styles.ticket}>
                                <View style={styles.ticketHeader}>
                                    <View style={styles.icon}>
                                        <View style={styles.circle} />
                                        <View style={[styles.circle, { backgroundColor: 'rgba(255, 255, 255, 0.5)', position: 'absolute', zIndex: 10, height: '75%', width: '75%' }]} />
                                        <View style={[styles.circle, { backgroundColor: 'rgba(255, 255, 255, 1)', position: 'absolute', zIndex: 10, height: '50%', width: '50%' }]} />
                                        <Ionicons style={{ position: 'absolute', zIndex: 100 }} size={36} color='#0F3DF3' name='checkmark-sharp' />
                                    </View>
                                    <Text style={styles.price}>{subscription?.amount}тг</Text>
                                </View>
                                <View style={styles.ticketBottom}>
                                    <View style={styles.ticketInfo}>
                                        <Text style={styles.infoTxt}>№ Квитанции</Text>
                                        <Text style={[styles.infoTxt, { fontFamily: 'ManporeBold' }]}>{subscription?.id}</Text>
                                    </View>
                                    <View style={styles.ticketInfo}>
                                        <Text style={styles.infoTxt}>Владелец</Text>
                                        <Text style={[styles.infoTxt, { fontFamily: 'ManporeBold' }]}>{subscription?.fullname}</Text>
                                    </View>
                                    <View style={styles.ticketInfo}>
                                        <Text style={styles.infoTxt}>Дата покупки</Text>
                                        <Text style={[styles.infoTxt, { fontFamily: 'ManporeBold' }]}>{new Date(subscription?.created_at).toLocaleDateString()}</Text>
                                    </View>
                                    <View style={styles.ticketInfo}>
                                        <Text style={styles.infoTxt}>Срок годности</Text>
                                        <Text style={[styles.infoTxt, { fontFamily: 'ManporeBold' }]}>{new Date(subscription?.finished_at).toLocaleDateString()}</Text>
                                    </View>
                                    <View style={styles.ticketInfo}>
                                        <Text style={styles.infoTxt}>Сервис</Text>
                                        <Text style={[styles.infoTxt, { fontFamily: 'ManporeBold' }]}>“SynQar - Поиск автомоек”</Text>
                                    </View>
                                </View>

                            </View>
                        </View>
                    ) : (
                        <>
                            <View style={{ flex: 1, width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={styles.noTicketsTitle}>У Вас пока нет абонемента</Text>
                                <Text style={styles.noTicketsSubtitle}>Здесь будет отображаться чек купленного абонемента</Text>
                            </View>
                            <View style={[styles.buttonContainer, { position: 'static' }]}>
                                <TouchableOpacity onPress={() => handleButtonPress()} style={[styles.button, getButtonStyle(), { marginBottom: insets.bottom }]}>
                                    <Text style={styles.buttonText}>{getButtonText()}</Text>
                                </TouchableOpacity>
                                {message && <Text style={styles.error}>{message}</Text>}
                            </View>
                        </>
                    )}
                </>
            )}

            {isOpenInfoModal && <InfoModal onClose={() => setIsOpenInfoModal(false)} title="Информация" description="На сервисе 'SynQar - Поиск Автомоек' действует система абонементов. Купленный абонемент на сервис позволят использовать скидки на услуги автомоек, которые зарегистрированны на сервисе. Дабы использовать скидку нужно показать владельцу чек купленного абонемента. Стоимость месячного абонемента составляет 5,000 тенге" />}
            <WebViewModal
                url={url}
                modalVisible={isOpenWebView}
                onClose={() => onCloseModal()}
                type='card'
                onSuccess={() => setIsSuccess(true)}
                onFailure={() => setIsFailure(false)}
            />
        </View>
    )
};

export default MyTicketsScreen;