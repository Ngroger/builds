import { Feather, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, CommonActions } from '@react-navigation/native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { useEffect, useRef, useState } from 'react';
import { Animated, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MaskInput from 'react-native-mask-input';
import UserStorage from '../../store/UserStorage';
import createStyles from '../../styles/RegistrationScreenStyle';
import { useTheme } from '../../theme/ThemeProvider';

// 🧠 Настройка поведения пушей (обязательно с SDK 44+)
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
    }),
});

function RegistrationScreen() {
    const [step, setStep] = useState(1);
    const [data, setData] = useState({
        fullname: '',
        surname: '',
        phoneNumber: '',
        email: '',
        password: '',
        confirmPassword: '',
        referalCode: '',
        expoPushToken: '',
    });

    const [isHiddenPassword, setIsHiddenPassword] = useState(true);
    const [isHiddenConfirmPassword, setIsHiddenConfirmPassword] = useState(true);
    const [message, setMessage] = useState();
    const [notification, setNotification] = useState(null);

    const fadeAnim = useRef(new Animated.Value(1)).current;
    const navigation = useNavigation();
    const { colors } = useTheme();
    const styles = createStyles(colors);

    // ⚠️ Новый способ хранения listener-ов
    const notificationListener = useRef(null);
    const responseListener = useRef(null);

    useEffect(() => {
        registerForPushNotificationsAsync()
        .then(token => {
            if (token) {
            setData(prev => ({ ...prev, expoPushToken: token }));
            }
        })
        .catch(err => console.log('Push token error:', err));

        notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
        setNotification(notification);
        });

        responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
        console.log('Notification response:', response);
        });

        return () => {
        notificationListener.current?.remove();
        responseListener.current?.remove();
        };
    }, []);

    async function registerForPushNotificationsAsync() {
        if (!Device.isDevice) {
        alert('Push notifications require a physical device.');
        return null;
        }

        const { status: existingStatus } = await Notifications.getPermissionsAsync();
        let finalStatus = existingStatus;

        if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
        }

        if (finalStatus !== 'granted') {
        alert('Failed to get push token!');
        return null;
        }

        if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
            name: 'default',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#FF231F7C',
        });
        }

        const tokenData = await Notifications.getExpoPushTokenAsync();
        return tokenData.data;
    }

    async function schedulePushNotification() {
        await Notifications.scheduleNotificationAsync({
        content: {
            title: 'Добро пожаловать',
            body: 'Вы успешно зарегистрировались',
            data: { type: 'registration' },
        },
        trigger: { seconds: 2 },
        });
    }

    const handleOnChange = (name, value) => {
        setData(prev => ({ ...prev, [name]: value }));
    };

    const animateStep = (newStep) => {
        Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
        }).start(() => {
        setStep(newStep);
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
        }).start();
        });
    };

    const checkAccount = async () => {
        try {
        const res = await fetch('https://synqar.kz/api/user/checkUser', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone: data.phoneNumber, email: data.email }),
        });
        const json = await res.json();
        if (json.success) {
            setMessage(null);
            animateStep(2);
        } else {
            setMessage(json.message);
        }
        } catch (err) {
        console.log('Check account error:', err);
        }
    };

    const reg = async () => {
        if (data.password !== data.confirmPassword) {
        return setMessage('Введенные пароли не совпадают');
        }

        if (data.password.length < 8) {
        return setMessage('Пароль должен быть выше 8 символов');
        }

        const payload = {
            name: data.fullname,
            surname: data.surname,
            phone_number: data.phoneNumber,
            email: data.email,
            password: data.password,
            push_token: data.expoPushToken,
            referal_code: data.referalCode || null,
        };

        try {
        const res = await fetch('https://synqar.kz/api/user/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        const json = await res.json();
        if (json.success) {
            await UserStorage.saveUserId(json.userId);
            await schedulePushNotification();

            navigation.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: 'Главная' }],
            })
            );
        } else {
            setMessage(json.message);
        }
        } catch (err) {
        console.log('Registration error:', err);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.background}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
        >
            <View style={step === 1 ? styles.header : [styles.header, { flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }]}>
                {step === 2 && (
                    <TouchableOpacity onPress={() => (animateStep(1), setMessage())} style={[styles.buttonBack]}>
                        <SimpleLineIcons name="arrow-left" size={24} color="black" />
                    </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => navigation.navigate("Лист")}>
                    <Text style={styles.skipText}>Пропустить</Text>
                </TouchableOpacity>
            </View>
            <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
                <Text style={styles.title}>Регистрация</Text>
                {step === 1 && (
                    <>
                        <View style={styles.fieldsContainer}>
                            <View style={[styles.field, { width: '48%' }]}>
                                <TextInput value={data.fullname} onChangeText={(text) => handleOnChange('fullname', text)} placeholderTextColor={colors.thinText} style={styles.input} placeholder='Имя' />
                            </View>
                            <View style={[styles.field, { width: '48%' }]}>
                                <TextInput value={data.surname} onChangeText={(text) => handleOnChange('surname', text)} placeholderTextColor={colors.thinText} style={styles.input} placeholder='Фамилия' />
                            </View>
                        </View>
                        <View style={styles.field}>
                            <MaskInput
                                value={data.phoneNumber}
                                onChangeText={(text) => handleOnChange('phoneNumber', text)}
                                keyboardType="numeric"
                                placeholderTextColor={colors.thinText}
                                style={styles.input}
                                placeholder='Ваш номер телефона'
                                mask={['+', '7', ' ', '(', /\d/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, ' ', /\d/, /\d/, ' ', /\d/, /\d/]}
                            />
                        </View>
                        <View style={styles.field}>
                            <TextInput value={data.email} onChangeText={(text) => handleOnChange('email', text)} placeholderTextColor={colors.thinText} style={styles.input} placeholder='Email' />
                        </View>
                        <Text style={styles.error}>{message}</Text>
                        <TouchableOpacity disabled={(!data.fullname || !data.surname || !data.phoneNumber || !data.email)} onPress={() => checkAccount()} style={(!data.fullname || !data.surname || !data.phoneNumber || !data.email) ? [styles.buttonNext, { opacity: 0.5 }] : styles.buttonNext}>
                            <Text style={styles.buttonNextText}>Далее</Text>
                        </TouchableOpacity>
                        <Text style={styles.argeement}>Нажимая кнопку “Далее” вы принимаете{'\n'} условия <Text style={{ color: colors.text }} onPress={() => navigation.navigate('PrivacyPolicy')}>Политики конфиденциальности</Text></Text>
                    </>
                )}
                {step === 2 && (
                    <>
                        <View style={[styles.field, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', display: 'flex' }]}>
                            <TextInput
                                secureTextEntry={isHiddenPassword}
                                value={data.password}
                                onChangeText={(text) => handleOnChange('password', text)}
                                placeholderTextColor={colors.thinText}
                                style={styles.input}
                                placeholder='Введите пароль'
                            />
                            <TouchableOpacity onPress={() => setIsHiddenPassword(!isHiddenPassword)}>
                                <Feather name={isHiddenPassword ? "eye" : "eye-off"} size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </View>
                        <View style={[styles.field, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', display: 'flex' }]}>
                            <TextInput
                                secureTextEntry={isHiddenConfirmPassword}
                                value={data.confirmPassword}
                                onChangeText={(text) => handleOnChange('confirmPassword', text)}
                                placeholderTextColor={colors.thinText}
                                style={styles.input}
                                placeholder='Подтвердите пароль'
                            />
                            <TouchableOpacity onPress={() => setIsHiddenConfirmPassword(!isHiddenConfirmPassword)}>
                                <Feather name={isHiddenConfirmPassword ? "eye" : "eye-off"} size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.field}>
                            <TextInput value={data.referalCode} onChangeText={(text) => handleOnChange('referalCode', text)} placeholderTextColor={colors.thinText} style={styles.input} placeholder='Реферальный код (необязательно)' />
                        </View>
                        <Text style={styles.error}>{message}</Text>
                        <TouchableOpacity disabled={!data.confirmPassword || !data.password} onPress={reg} style={!data.confirmPassword || !data.password ? [styles.buttonNext, { opacity: 0.5 }] : styles.buttonNext}>
                            <Text style={styles.buttonNextText}>Зарегистрироваться</Text>
                        </TouchableOpacity>
                    </>
                )}
            </Animated.View>
            <View style={styles.login}>
                <Text style={styles.haveAccount}>Зарегистрированы?</Text>
                <TouchableOpacity onPress={() => navigation.navigate("AuthScreen")} style={{ marginLeft: 4 }}>
                    <Text style={styles.loginButtonText}>Войти</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

export default RegistrationScreen;
