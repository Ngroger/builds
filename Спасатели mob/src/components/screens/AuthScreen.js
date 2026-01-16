import { Feather, Fontisto, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, KeyboardAvoidingView, SafeAreaView, Text, TextInput, TouchableOpacity, View, TouchableWithoutFeedback, Keyboard } from 'react-native';
import MaskInput from 'react-native-mask-input';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import UserStorage from '../../store/UserStorage';
import styles from '../../styles/AuthScreenStyles';

function AuthScreen() {
    const [isHidden, setIsHidden] = useState(true);
    const [data, setData] = useState({
        login: "",
        password: ""
    });
    const navigation = useNavigation();
    const [message, setMessage] = useState();
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
    
    useEffect(() => {
        const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
            setIsKeyboardVisible(true);
        });
        const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
            setIsKeyboardVisible(false);
        });

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);

    const handleChangeInput = (name, value) => {
        setData(prevData => ({
            ...prevData,
            [name]: value
        }));
    }

    const auth = async () => {
        try {
            const response = await fetch('https://spasateli.kz/api/user/login', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ phone: data.login, password: data.password })
            });

            const responseJson = await response.json();
            if (responseJson.success) {
                await UserStorage.saveUserId(responseJson.userId);
                navigation.navigate("MainScreen", { slug: 'urgent-call', type: 'Актуальный' });
            } else {
                setMessage(responseJson.message);
            }
        } catch (error) {
            
        }
    }

    return (
        <SafeAreaView
            style={styles.background}
        >
            { isKeyboardVisible && (
                <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                    <View style={styles.closeKeyboardBtn}/>
                </TouchableWithoutFeedback>
            ) }
            <TouchableOpacity onPress={() => navigation.navigate('SelectLanguage')} style={styles.goBack}>
                <MaterialIcons name="arrow-left" size={32} color="rgba(225, 55, 55, 1)" />
            </TouchableOpacity>
            <Image style={styles.navbar} source={require('../../images/navbar.png')} />
            <KeyboardAvoidingView behavior='position' enabled={false} style={styles.container}>
                <Text style={styles.title}>{t("auth-screen.title")}</Text>
                <Text style={styles.description}>{t("auth-screen.subtitle")}</Text>
                <View style={styles.field}>
                    <Text style={styles.fieldTitle}>{t("auth-screen.phone-title")}</Text>
                    <View style={styles.fieldContainer}>
                        <MaskInput
                            keyboardType='numeric'
                            value={data.login}
                            style={styles.input}
                            onChangeText={(masked, unmasked) => {
                                handleChangeInput("login", unmasked)
                            }}
                            mask={['+', /\d/, '(', /\d/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]}
                        />
                        <Feather name="phone-call" size={24} color="#7D8F9D" />
                    </View>
                </View>
                <View style={styles.field}>
                    <Text style={styles.fieldTitle}>{t("auth-screen.password-title")}</Text>
                    <View style={styles.fieldContainer}>
                        <TextInput
                            secureTextEntry={isHidden}
                            placeholder={t("auth-screen.password-placeholder")}
                            style={styles.input}
                            value={data.password}
                            onChangeText={(text) => handleChangeInput("password", text)}
                        />
                        <TouchableOpacity onPress={() => setIsHidden(!isHidden)}>
                            <Fontisto name={isHidden ? "locked" : "unlocked"} size={24} color="#7D8F9D" />
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={{ width: '100%', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                    <TouchableOpacity onPress={() => navigation.navigate("Recovery")}>
                        <Text style={{ fontSize: 18, color: 'rgba(31, 31, 31, 1)', paddingVertical: 8 }}>{t("auth-screen.pass-recovery")}</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.error}>{message}</Text>
                <TouchableOpacity disabled={!data.login || !data.password} onPress={() => auth()} style={!data.login || !data.password ? [styles.button, { opacity: 0.5 }] : styles.button}>
                    <Text style={styles.buttonText}>{t("auth-screen.login-button")}</Text>
                </TouchableOpacity>
            </KeyboardAvoidingView>
            <Image style={styles.footer} source={require('../../images/footer.png')} />
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingBottom: insets.bottom,
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    zIndex: 10000
                }}
            >
                <Text style={{ fontSize: 16, fontFamily: 'NotoSans', color: 'rgba(31, 31, 31, 1)' }}>{t("auth-screen.account")}</Text>
                <TouchableOpacity onPress={() => navigation.navigate("RegScreen")} style={{ marginLeft: 4 }}>
                    <Text style={{ fontSize: 16, fontFamily: 'NotoSans', color: 'rgba(225, 55, 55, 1)' }}>{t("auth-screen.create-button")}</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
};

export default AuthScreen;