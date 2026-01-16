import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { Text, View } from 'react-native';
import MaskInput from 'react-native-mask-input';
import styles from "../../../styles/PhoneConfirm";

function PhoneConfirm() {
    const navigation = useNavigation();
    const [phone, onChangePhone] = useState('');

    const handleSendCode = (cleanedPhoneNumber) => {
        // // Теперь вы можете отправить cleanedPhoneNumber на сервер
        // // Например, с использованием fetch или библиотеки axios
        // fetch('https://amanat-global.garcom.kz/api-send-code', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify({
        //         phoneNumber: cleanedPhoneNumber,
        //     }),
        // })
        // .then(response => response.json())
        // .then(data => {
        //     console.log(data);
        //     navigation.navigate('PhoneConfirmCode', { phone: cleanedPhoneNumber });
        // })
        // .catch(error => {
        //     console.error('Error:', error);
        //     // Обработка ошибки
        // });
        navigation.navigate('PhoneConfirmCode', { phone: cleanedPhoneNumber });
    };

    return (
        <View style={styles.background}>
            <Text style={styles.title}>Телефон</Text>
            <Text style={styles.subtitle}>Введите ваш номер телефона, чтобы войти или зарегистрироваться</Text>
            <View style={styles.inputField}>
                <Text style={styles.codeOfPhone}>+7</Text>
                <MaskInput
                    placeholder="(xxx) xxx xx xx"
                    placeholderTextColor="#ABA9B9"
                    value={phone}
                    keyboardType="numeric"
                    style={styles.input}
                    onChangeText={(masked, unmasked) => {
                        onChangePhone(masked)
                        if (unmasked.length === 10) {
                            handleSendCode(unmasked);
                        }
                    }}
                    mask={['(', /\d/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, ' ', /\d/, /\d/, ' ', /\d/, /\d/]}
                />
            </View>
            <Text style={styles.info}>Регистрируясь, вы принимаете <Text style={{ textDecorationLine: 'underline' }}>условия использования</Text> и <Text style={{ textDecorationLine: 'underline' }}>политику конфидициальности</Text></Text>
        </View>
    )
};

export default PhoneConfirm;