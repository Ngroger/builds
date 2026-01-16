import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from 'react-native';
import {
    CodeField,
    useBlurOnFulfill,
    useClearByFocusCell
} from 'react-native-confirmation-code-field';
import styles from '../../../styles/PhoneConfirmCodeStyle';

function PhoneConfirmCode({ route }) {
    const navigation = useNavigation();
    const { phone } = route.params;
    const [value, setValue] = useState('');
    const ref = useBlurOnFulfill({ value, cellCount: 4 });
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
        value,
        setValue,
    });

    useEffect(() => {
        if (value.length === 4) {
            // Пользователь ввел полный код
            onFulfill(value);
        } else {

        }
    }, [value]);

    const onFulfill = (code) => {
        // Теперь вы можете отправить cleanedPhoneNumber на сервер
        // Например, с использованием fetch или библиотеки axios
        fetch('https://amanat-global.garcom.kz/api-send-code', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                phoneNumber: phone,
                userCode: code
            }),
        })
            .then(response => response.json())
            .then(data => {
                navigation.navigate('Registration');
            })
            .catch(error => {
                console.error('Error:', error);
                // Обработка ошибки
            });
    };

    return (
        <View style={styles.background}>
            <Text style={styles.title}>Подтвердите номер</Text>
            <Text style={styles.subtitle}>Введите код, отправленный на +7{phone}</Text>
            <CodeField
                ref={ref}
                {...props}
                value={value}
                onChangeText={setValue}
                cellCount={4}
                rootStyle={styles.codeFieldRoot}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                renderCell={({ index, symbol, isFocused }) => (
                    <View style={styles.cellContainer} onLayout={getCellOnLayoutHandler(index)}>
                        <Text
                            key={index}
                            style={[styles.cell, isFocused && styles.focusCell]}
                        >
                            {symbol}
                        </Text>
                        {!symbol && <View style={styles.dot} />}
                    </View>
                )}
            />
            <Text style={[styles.subtitle, { color: '#CAC9D3' }]}>Повторная отправка доступна через 40с</Text>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBackToPhone}>
                <Text style={styles.backToPhone}>Изменить номер телефона</Text>
            </TouchableOpacity>
        </View>
    )
};

export default PhoneConfirmCode;