import { Feather } from '@expo/vector-icons';
import { useNavigation, CommonActions } from '@react-navigation/native';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { useEffect, useRef, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View, Platform } from 'react-native';
import UserStorage from '../../store/UserStorage';
import createStyles from '../../styles/RegistrationScreenStyle';
import { useTheme } from '../../theme/ThemeProvider';

// Настройка поведения пушей (нужно один раз)
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
    }),
});

function AuthScreen() {
    const [data, setData] = useState({ login: "", password: "" });
    const [isHiddenPassword, setIsHiddenPassword] = useState(true);
    const [message, setMessage] = useState();
    const [expoPushToken, setExpoPushToken] = useState(null);

    const navigation = useNavigation();
    const { colors } = useTheme();
    const styles = createStyles(colors);

    const notificationListener = useRef();
    const responseListener = useRef();

    useEffect(() => {
        registerForPushNotificationsAsync()
            .then(token => {
                if (token) setExpoPushToken(token);
            })
            .catch(e => console.log("push token error", e));

            notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
            });

            responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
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

    const auth = async () => {
        try {
            const response = await fetch('https://synqar.kz/api/user/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                login: data.login,
                password: data.password,
                push_token: expoPushToken || null,
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                setMessage();
                await UserStorage.saveUserId(responseJson.userId);
                navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [{ name: 'Главная' }]
                })
                );
            } else {
                setMessage(responseJson.message);
            }

        } catch (error) {
            console.log("auth error", error);
        }
    };

    const handleOnChange = (name, text) => {
        setData(prevData => ({
        ...prevData,
        [name]: text
        }));
    };

    return (
        <View style={styles.background}>
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.navigate("Лист")}>
            <Text style={styles.skipText}>Пропустить</Text>
            </TouchableOpacity>
        </View>
        <View style={styles.container}>
            <Text style={styles.title}>Вход</Text>
            <View style={styles.field}>
            <TextInput
                value={data.login}
                onChangeText={(text) => handleOnChange('login', text)}
                placeholderTextColor={colors.thinText}
                style={styles.input}
                placeholder='Email'
            />
            </View>
            <View style={[styles.field, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
            <TextInput
                secureTextEntry={isHiddenPassword}
                value={data.password}
                onChangeText={(text) => handleOnChange('password', text)}
                placeholderTextColor={colors.thinText}
                style={styles.input}
                placeholder='Пароль'
            />
            <TouchableOpacity onPress={() => setIsHiddenPassword(!isHiddenPassword)}>
                <Feather name={isHiddenPassword ? "eye" : "eye-off"} size={24} color={colors.thinText} />
            </TouchableOpacity>
            </View>
            <View style={{ width: '100%', alignItems: 'flex-end' }}>
            <TouchableOpacity onPress={() => navigation.navigate("RecoveryPass")}>
                <Text style={styles.recoveryPass}>Забыли пароль?</Text>
            </TouchableOpacity>
            </View>
            <Text style={styles.error}>{message}</Text>
            <TouchableOpacity
            onPress={auth}
            disabled={!data.login || !data.password}
            style={!data.login || !data.password ?
                [styles.buttonNext, { opacity: 0.5 }] :
                styles.buttonNext
            }
            >
            <Text style={styles.buttonNextText}>Войти</Text>
            </TouchableOpacity>
        </View>
        <View style={styles.login}>
            <Text style={styles.haveAccount}>Нет аккаунта?</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Registration")} style={{ marginLeft: 4 }}>
            <Text style={styles.loginButtonText}>Зарегистрироваться</Text>
            </TouchableOpacity>
        </View>
        </View>
    );
}

export default AuthScreen;
