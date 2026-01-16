import { Feather, FontAwesome, Fontisto, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as DocumentPicker from 'expo-document-picker';
import mime from 'mime';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, KeyboardAvoidingView, Text, TextInput, TouchableOpacity, View, Keyboard, TouchableWithoutFeedback, Platform, SafeAreaView } from 'react-native';
import MaskInput from 'react-native-mask-input';
import UserStorage from '../../store/UserStorage';
import styles from '../../styles/RegScreenStyle';

function RegScreen() {
    const [step, setStep] = useState(1);
    const [isCheckbox, setIsCheckbox] = useState();
    const [isPasswordHidden, setIsPasswordHidden] = useState(true);
    const [isConfirmPasswordHidden, setIsConfirmPasswordHidden] = useState(true);
    const navigation = useNavigation();
    const [data, setData] = useState({
        type: "",
        name: "",
        surname: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
        certificate: null,
        certificateName: ""
    });
    const [message, setMessage] = useState();
    const { t } = useTranslation();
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

    const selectTypeOfAccount = (type) => {
        handleChangeInput("type", type);
        setStep(2);
    }

    const checkUser = async () => {
        console.log("checkuser");
        try {
            const response = await fetch("https://spasateli.kz/api/user/check", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email: data.email, phone: data.phone })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                console.log(responseJson.success);
                setMessage();
                setStep(3);
            } else {
                setMessage(responseJson.message)
            }
        } catch (error) {
            console.log("CheckUser Error", error);
        }
    }

    const reg = async () => {
        if (data.password === data.confirmPassword) {
            if (data.confirmPassword.length > 8) {

                const formData = new FormData();
                formData.append("type", data.type);
                formData.append("name", data.name);
                formData.append("surname", data.surname);
                formData.append("phone", data.phone);
                formData.append("email", data.email);
                formData.append("password", data.password);
                formData.append("pushToken", 'NULL');
                if (data.type === 'Спасатель') {
                    const mimeType = mime.getType(data.certificate) || 'application/octet-stream';
                    formData.append('certificate', {
                        uri: data.certificate,
                        name: data.certificateName,
                        type: mimeType
                    });
                }

                console.log("formData: ", formData);

                try {
                    const response = await fetch("https://spasateli.kz/api/user/signup", {
                        method: 'POST',
                        body: formData
                    });

                    const responseJson = await response.json();

                    console.log(responseJson);

                    if (responseJson.success) {
                        console.log(responseJson);
                        await UserStorage.saveUserId(responseJson.userId);
                        navigation.navigate("MainScreen", { slug: 'urgent-call', type: 'Актуальный' });
                    }
                } catch (error) {
                    console.log(error);
                }
            } else {
                setMessage("Пароль должен быть выше 8 символов");
            }
        } else {
            setMessage("Введенные пароли не совпадают");
        }
    };

    const selectFile = async () => {
        try {
            const res = await DocumentPicker.getDocumentAsync({
                type: [
                    'application/pdf',
                    'image/png',
                    'image/jpeg',
                    'application/msword',
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                ],
            });
            console.log("file: ", res.assets[0].uri);
            console.log("res.type: ", res);
            if (!res.canceled) {
                console.log("file: ", res.assets[0].uri);
                console.log("res selectFile: ", res);
                setData(prevData => ({
                    ...prevData,
                    certificate: res.assets[0].uri,
                    certificateName: res.assets[0].name
                }));
                // Добавьте логику для обработки выбранного файла, например, загрузку на сервер
            }
        } catch (err) {
            console.log('Unknown error: ', err);
        }
    };

    const agreeTxt = () => {
        return (
            <Text style={{ fontFamily: 'NotoSans', color: 'rgba(31, 31, 31, 0.3)', fontSize: 14, marginLeft: 6 }}>
                {t('reg-screen.agree')}{' '}
                { data.type === 'Спасатель' && (
                    <>
                        <Text onPress={() => navigation.navigate('RescuerCode')} style={{ color: '#e13737' }}>
                            {t('profile-screen.rescuer-code')}
                        </Text>
                        {', '}
                    </>
                ) }
                <Text onPress={() => navigation.navigate('Offer')} style={{ color: '#e13737' }}>
                    {t('profile-screen.offer-agreement')}
                </Text>
                {' и '}
                <Text onPress={() => navigation.navigate('UsagePolicy')} style={{ color: '#e13737' }}>
                    {t('profile-screen.usage-policy')}
                </Text>
                .
            </Text>
        )
    }

    return (
        <SafeAreaView style={styles.background}>
            <Image style={styles.navbar} source={require('../../images/navbar.png')} />
            <TouchableOpacity onPress={() => navigation.navigate('AuthScreen')} style={styles.goBack}>
                <MaterialIcons name="arrow-left" size={32} color="rgba(225, 55, 55, 1)" />
            </TouchableOpacity>
            { isKeyboardVisible && (
                <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                    <View style={styles.closeKeyboardBtn}/>
                </TouchableWithoutFeedback>
            ) }
            <KeyboardAvoidingView behavior={ Platform.OS === 'android' ? 'position' : 'padding' } style={styles.container}>
                {step === 1 && (
                    <>
                        <Text style={styles.title}>{t("auth-screen.title")}</Text>
                        <Text style={styles.description}>{t("auth-screen.subtitle")}</Text>
                        <TouchableOpacity onPress={() => selectTypeOfAccount("Очевидец")} style={styles.button}>
                            <Text style={styles.buttonText}>{t("reg-screen.eyewitness")}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => selectTypeOfAccount("Спасатель")} style={[styles.button, { marginTop: 12 }]}>
                            <Text style={styles.buttonText}>{t("reg-screen.rescuer")}</Text>
                        </TouchableOpacity>
                    </>
                )}
                {step === 2 && (
                    <>
                        <View style={styles.stepsContainer}>
                            <View style={styles.activeStep}>
                                <View style={styles.activeDot} />
                            </View>
                            <View style={styles.line} />
                            <View style={styles.step}>
                                <View style={styles.dot} />
                            </View>
                            {data.type === 'Спасатель' && (
                                <>
                                    <View style={styles.line} />
                                    <View style={styles.step}>
                                        <View style={styles.dot} />
                                    </View>
                                </>
                            )}
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex', justifyContent: 'space-between' }}>
                            <View style={[styles.field, { width: '48%' }]}>
                                <Text style={styles.fieldTitle}>{t("reg-screen.name")}</Text>
                                <View style={styles.fieldContainer}>
                                    <TextInput
                                        name="name"
                                        value={data.name}
                                        onChangeText={(text) => handleChangeInput("name", text)}
                                        style={styles.input}
                                        placeholder={t("reg-screen.name-placeholder")}
                                    />
                                </View>
                            </View>
                            <View style={[styles.field, { width: '48%' }]}>
                                <Text style={styles.fieldTitle}>{t("reg-screen.surname")}</Text>
                                <View style={styles.fieldContainer}>
                                    <TextInput
                                        name="surname"
                                        value={data.surname}
                                        onChangeText={(text) => handleChangeInput("surname", text)}
                                        style={styles.input}
                                        placeholder={t("reg-screen.surname-placeholder")}
                                    />
                                </View>
                            </View>
                        </View>
                        <View style={styles.field}>
                            <Text style={styles.fieldTitle}>{t("reg-screen.phone-title")}</Text>
                            <View style={styles.fieldContainer}>
                                <MaskInput
                                    keyboardType='numeric'
                                    name="phone"
                                    value={data.phone}
                                    style={[styles.input, { width: '80%' }]}
                                    onChangeText={(masked, unmasked) => {
                                        handleChangeInput("phone", unmasked)
                                    }}
                                    mask={['+', /\d/, '(', /\d/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]}
                                />
                                <Feather name="phone-call" size={24} color="#7D8F9D" />
                            </View>
                        </View>
                        <View style={styles.field}>
                            <Text style={styles.fieldTitle}>{t("reg-screen.email-title")}</Text>
                            <View style={styles.fieldContainer}>
                                <TextInput
                                    style={[styles.input, { width: '80%' }]}
                                    placeholder={t("reg-screen.email-placeholder")}
                                    name="email"
                                    value={data.email}
                                    onChangeText={(text) => handleChangeInput("email", text)}
                                />
                                <Feather name="mail" size={24} color="#7D8F9D" />
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex', paddingVertical: 12 }}>
                            <TouchableOpacity onPress={() => setIsCheckbox(!isCheckbox)} style={isCheckbox ? styles.activeCheckbox : styles.checkBox}>
                                <Ionicons name="checkmark" size={16} color="rgba(255, 255, 255, 1)" />
                            </TouchableOpacity>
                            {agreeTxt()}
                        </View>
                        <Text style={styles.errorMessage}>{message}</Text>
                        <TouchableOpacity disabled={!data.name || !data.surname || !data.phone || !isCheckbox} onPress={() => checkUser()} style={!data.name || !data.surname || !data.phone || !isCheckbox ? [styles.button, { marginTop: 12, opacity: 0.5 }] : [styles.button, { marginTop: 12 }]}>
                            <Text style={styles.buttonText}>{t("reg-screen.next-button")}</Text>
                        </TouchableOpacity>
                    </>
                )}
                {step === 3 && (
                    <>
                        <View style={styles.stepsContainer}>
                            <View style={styles.step}>
                                <View style={styles.dot} />
                            </View>
                            <View style={styles.line} />
                            <View style={styles.activeStep}>
                                <View style={styles.activeDot} />
                            </View>
                            {data.type === 'Спасатель' && (
                                <>
                                    <View style={styles.line} />
                                    <View style={styles.step}>
                                        <View style={styles.dot} />
                                    </View>
                                </>
                            )}
                        </View>
                        <View style={styles.field}>
                            <Text style={styles.fieldTitle}>{t("reg-screen.password")}</Text>
                            <View style={styles.fieldContainer}>
                                <TextInput
                                    name="password"
                                    value={data.password}
                                    onChangeText={(text) => handleChangeInput("password", text)}
                                    secureTextEntry={isPasswordHidden}
                                    placeholder={t("reg-screen.password-placeholder")}
                                    style={[styles.input, { width: '80%' }]}
                                />
                                <TouchableOpacity onPress={() => setIsPasswordHidden(!isPasswordHidden)}>
                                    <Fontisto name={isPasswordHidden ? "locked" : "unlocked"} size={24} color="#7D8F9D" />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <View style={styles.field}>
                            <Text style={styles.fieldTitle}>{t("reg-screen.confirm-pass")}</Text>
                            <View style={styles.fieldContainer}>
                                <TextInput
                                    name="confirmPassword"
                                    value={data.confirmPassword}
                                    onChangeText={(text) => handleChangeInput("confirmPassword", text)}
                                    secureTextEntry={isConfirmPasswordHidden}
                                    placeholder={t("reg-screen.confirm-pass-placeholder")}
                                    style={[styles.input, { width: '80%' }]}
                                />
                                <TouchableOpacity onPress={() => setIsConfirmPasswordHidden(!isConfirmPasswordHidden)}>
                                    <Fontisto name={isConfirmPasswordHidden ? "locked" : "unlocked"} size={24} color="#7D8F9D" />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <Text style={[styles.errorMessage, { paddingVertical: 12 }]}>{message}</Text>
                        <TouchableOpacity disabled={!data.password || !data.confirmPassword} onPress={() => data.type === 'Спасатель' ? setStep(4) : reg()} style={!data.password || !data.confirmPassword ? [styles.button, { marginTop: 0, opacity: 0.5 }] : [styles.button, { marginTop: 0 }]}>
                            <Text style={styles.buttonText}>{data.type === 'Спасатель' ? `${t("reg-screen.next-button")}` : `${t("reg-screen.reg-button")}`}</Text>
                        </TouchableOpacity>
                    </>
                )}
                {step === 4 && (
                    <>
                        <View style={styles.stepsContainer}>
                            <View style={styles.step}>
                                <View style={styles.dot} />
                            </View>
                            <View style={styles.line} />
                            <View style={styles.dot}>
                                <View style={styles.dot} />
                            </View>
                            {data.type === 'Спасатель' && (
                                <>
                                    <View style={styles.line} />
                                    <View style={styles.activeStep}>
                                        <View style={styles.activeDot} />
                                    </View>
                                </>
                            )}
                        </View>
                        <View style={styles.fileContainer}>
                            <TouchableOpacity onPress={() => selectFile()} style={styles.fileButton}>
                                <MaterialIcons name="file-download" size={24} color="#FFF" />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.field}>
                            <Text style={styles.fieldTitle}>{t("reg-screen.certificate")}</Text>
                            <View style={styles.fieldContainer}>
                                <Text style={[styles.input, { width: '80%' }]}>{data.certificateName ? data.certificateName : `${t("reg-screen.certificate-placeholder")}`}</Text>
                                <FontAwesome name="file-text-o" size={24} color="#7D8F9D" />
                            </View>
                        </View>
                        <Text style={[styles.errorMessage, { paddingVertical: 12 }]}>{message}</Text>
                        <TouchableOpacity disabled={!data.password || !data.confirmPassword} onPress={() => reg()} style={!data.password || !data.confirmPassword ? [styles.button, { marginTop: 0, opacity: 0.5 }] : [styles.button, { marginTop: 0 }]}>
                            <Text style={styles.buttonText}>{t("reg-screen.reg-button")}</Text>
                        </TouchableOpacity>
                    </>
                )}
            </KeyboardAvoidingView>
            <Image style={styles.footer} source={require('../../images/footer.png')} />

        </SafeAreaView>
    )
};

export default RegScreen