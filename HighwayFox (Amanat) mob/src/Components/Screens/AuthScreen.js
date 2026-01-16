import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Keyboard, SafeAreaView, Text, TouchableWithoutFeedback, View } from 'react-native';
import MaskInput from 'react-native-mask-input';
import styles from '../../styles/AuthScreenStyle';
import Password from '../ux/Password';

function AuthScreen() {
  const [phoneNumber, onChangePhoneNumber] = useState('');
  const [step, setStep] = useState(0);
  const [type, setType] = useState();
  const [isShowKeyboard, setIsShowKeyboard] = useState(false);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setIsShowKeyboard(true);
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setIsShowKeyboard(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  useEffect(() => {
    if (phoneNumber.length === 18) checkUser();
  }, [phoneNumber]);

  const checkUser = async () => {
    try {
      const response = await fetch('https://amanat-global.garcom.kz/api-checkUser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phoneNumber: phoneNumber
        })
      });

      const responseJson = await response.json();

      console.log("responseJson: ", responseJson);

      if (responseJson.success) {
        setStep(1);
        setType('auth')
      } else if (responseJson.message === 'User Not Found') {
        setStep(1);
        setType('reg');
      } else {
        console.warn('Unexpected response:', responseJson);
      }
    } catch (error) {
      console.error("Check user error:", error.message || error);
    }
  };

  return (
    <SafeAreaView style={styles.background}>
      {isShowKeyboard &&
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <View style={styles.closeKeyboardBtn} />
        </TouchableWithoutFeedback>
      }
      <View style={styles.container}>
        {step === 0 && (
          <>
            <Text style={styles.title}>Номер телефона</Text>
            <Text style={styles.description}>
              Введите ваш номер телефона, {'\n'}
              чтобы войти или зарегистрироваться
            </Text>
            <View style={styles.inputField}>
              <MaskInput
                style={styles.input}
                placeholder='+7 (xxx) xxx xx xx'
                value={phoneNumber}
                onChangeText={(masked, unmasked) => {
                  onChangePhoneNumber(masked);
                }}
                keyboardType='numeric'
                mask={['+', /\d/, ' ', '(', /\d/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, ' ', /\d/, /\d/, ' ', /\d/, /\d/]}
              />
            </View>
          </>
        )}
        {step === 1 &&
          <Password
            phoneNumber={phoneNumber}
            goBack={() => setStep(0)}
            type={type}
          />
        }
      </View>
      <StatusBar style='dark' />
    </SafeAreaView>
  )
};

export default AuthScreen;