import { View, Text, TextInput, TouchableOpacity, Animated } from 'react-native';
import createStyles from '../../styles/RegistrationScreenStyle';
import { useState, useRef } from 'react';
import { Feather, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeProvider';

import {
    CodeField,
    Cursor,
    useBlurOnFulfill,
    useClearByFocusCell,
} from 'react-native-confirmation-code-field';

const CELL_COUNT = 6;

function RecoveryPassScreen() {
    const [data, setData] = useState({
        email: "",
        code: "",
        newPassword: "",
        confirmPassword: ""
    });
    const [isHiddenNewPassword, setIsHiddenNewPassword] = useState(true);
    const [isHiddenConfrimPassword, setIsHiddenConfirmPassword] = useState(true);
    const navigation = useNavigation();
    const [step, setStep] = useState(1);
    const [value, setValue] = useState('');
    const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
        value,
        setValue,
    });
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [message, setMessage] = useState();



    const handleOnChange = (name, text) => {
        setData(prevData => ({
            ...prevData,
            [name]: text
        }));
    };

    const sendMail = async () => {
        try {
            const response = await fetch('https://synqar.kz/api/user/send-mail', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: data.email
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                setMessage();
                setStep(2);
            } else {
                setMessage(responseJson.message);
            }

        } catch (error) {
            console.log('send mail error: ', error);
        }
    };

    const sendCode = async () => {
        try {
            const response = await fetch('https://synqar.kz/api/user/verify-code', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    recoveryCode: data.code
                })
            });
            const responseJson = await response.json();

            if (responseJson.success) {
                setMessage();
                setStep(3)
            } else {
                setMessage(responseJson.message);
            }

        } catch (error) {
            console.log('send code error: ', error);
        }
    };

    const recoveryPass = async () => {
        try {
            if (data.newPassword === data.confirmPassword) {
                if (data.newPassword.length > 10) {
                    const response = await fetch('https://synqar.kz/api/user/recovery-pass', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            email: data.email,
                            newPassword: data.newPassword
                        })
                    });

                    const responseJson = await response.json();

                    if (responseJson.success) {
                        setMessage();
                        navigation.navigate('AuthScreen');
                    } else {
                        setMessage(responseJson.message);
                    }
                } else {
                    setMessage('Пароль должен быть свыше 10 символов');
                }
            } else {
                setMessage('Пароли не соответствуют')
            }
        } catch (error) {
            console.log('recovery pass error: ', error);
        }
    }

    return (
        <View style={styles.background}>
            <View style={[styles.header, { flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }]}>
                <TouchableOpacity onPress={() => step === 1 ? navigation.navigate("AuthScreen") : setStep(1)} style={[styles.buttonBack]}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
            </View>
            <View style={styles.container}>
                {step === 1 && (
                    <>
                        <Text style={styles.title}>Введите почту для входа</Text>
                        <Text style={styles.subtitle}>Для авторизации мы отправим код на ваш email или телефон</Text>
                        <View style={styles.field}>
                            <TextInput value={data.email} onChangeText={(text) => handleOnChange('email', text)} placeholderTextColor={colors.thinText} style={styles.input} placeholder='Email' />
                        </View>
                        {message && <Text style={[styles.error, { marginBottom: 0 }]}>{message}</Text>}
                        <TouchableOpacity disabled={!data.email} onPress={() => sendMail()} style={!data.email ? [styles.buttonNext, { opacity: 0.5, marginTop: 16 }] : [styles.buttonNext, { marginTop: 16 }]}>
                            <Text style={styles.buttonNextText}>Далее</Text>
                        </TouchableOpacity>
                    </>
                )}
                {step === 2 && (
                    <>
                        <Text style={styles.title}>Введите код подтверждения</Text>
                        <Text style={styles.subtitle}>Мы отпавили код на почту: {'\n'}{data.email}</Text>
                        <CodeField
                            ref={ref}
                            {...props}
                            value={data.code}
                            onChangeText={(text) => handleOnChange('code', text)}
                            cellCount={CELL_COUNT}
                            rootStyle={styles.codeFieldRoot}
                            textContentType="oneTimeCode"
                            testID="my-code-input"
                            renderCell={({ index, symbol, isFocused }) => (
                                <Text
                                    key={index}
                                    style={[styles.cell, isFocused && styles.focusCell]}
                                    onLayout={getCellOnLayoutHandler(index)}>
                                    {symbol || (isFocused ? <Cursor /> : null)}
                                </Text>
                            )}
                        />
                        {message && <Text style={[styles.error, { marginBottom: 0 }]}>{message}</Text>}
                        <TouchableOpacity onPress={() => sendCode()} style={[styles.buttonNext, { marginTop: 16 }]}>
                            <Text style={styles.buttonNextText}>Далее</Text>
                        </TouchableOpacity>
                    </>
                )}
                {step === 3 && (
                    <>
                        <Text style={styles.title}>Измените пароль</Text>
                        <Text style={styles.subtitle}>Теперь вы можете изменить пароль</Text>
                        <View style={[styles.field, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', display: 'flex' }]}>
                            <TextInput
                                secureTextEntry={isHiddenNewPassword}
                                value={data.newPassword}
                                onChangeText={(text) => handleOnChange('newPassword', text)}
                                placeholderTextColor={colors.thinText}
                                style={styles.input}
                                placeholder='Введите пароль'
                            />
                            <TouchableOpacity onPress={() => setIsHiddenNewPassword(!isHiddenNewPassword)}>
                                <Feather name={isHiddenNewPassword ? "eye" : "eye-off"} size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </View>
                        <View style={[styles.field, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', display: 'flex' }]}>
                            <TextInput
                                secureTextEntry={isHiddenConfrimPassword}
                                value={data.confirmPassword}
                                onChangeText={(text) => handleOnChange('confirmPassword', text)}
                                placeholderTextColor={colors.thinText}
                                style={styles.input}
                                placeholder='Подтвердите пароль'
                            />
                            <TouchableOpacity onPress={() => setIsHiddenConfirmPassword(!isHiddenConfrimPassword)}>
                                <Feather name={isHiddenConfrimPassword ? "eye" : "eye-off"} size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </View>
                        {message && <Text style={[styles.error, { marginBottom: 0 }]}>{message}</Text>}

                        <TouchableOpacity onPress={() => recoveryPass()} style={[styles.buttonNext, { marginTop: 16 }]}>
                            <Text style={styles.buttonNextText}>Сохранить</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>
            <View style={styles.login}>
                <Text style={styles.haveAccount}>Нет аккаунта?</Text>
                <TouchableOpacity onPress={() => navigation.navigate("Registration")} style={{ marginLeft: 4 }}>
                    <Text style={styles.loginButtonText}>Зарегистрироваться</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
};

export default RecoveryPassScreen;