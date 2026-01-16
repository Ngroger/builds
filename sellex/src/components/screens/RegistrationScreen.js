import { useNavigation } from '@react-navigation/native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StatusBar } from 'expo-status-bar';
import {
    Animated,
    Easing,
    Image,
    Keyboard,
    Platform,
    Text,
    TouchableOpacity,
    View,
    TouchableWithoutFeedback
} from 'react-native';
import { useEffect, useRef, useState } from 'react';
import { toggleIsNewUser } from '../../store/NewUserStorage';
import styles from '../../styles/RegistrationScreenStyle';
import CodeConfrim from '../ux/CodeConfrim';
import ConfrimPassword from '../ux/ConfrimPassword';
import Registration from '../ux/Registration';
import SelectLanguage from '../ux/selectLanguage';

export default function RegistrationScreen() {
    const navigation = useNavigation();
    const [userData, setUserData] = useState({
        fullname: '',
        surname: '',
        phoneNumber: '',
        email: '',
        password: '',
        isBussinesAccount: false,
    });

    const [currentStep, setCurrentStep] = useState('SelectLanguage');

    const translateY = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', () => {
            Animated.timing(translateY, {
                toValue: -150, // сколько вверх — настрой под дизайн
                duration: 100,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }).start();
        });

        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
            Animated.timing(translateY, {
                toValue: 0,
                duration: 100,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }).start();
        });

        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    const updateUserDetails = (newUserData) => {
        setUserData(newUserData);
    };

    const goToNextStep = (nextStep) => {
        setCurrentStep(nextStep);
    };

    const skip = async () => {
        await toggleIsNewUser(false);
        navigation.navigate('MainTabs');
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={{ flex: 1, backgroundColor: '#000' }}>
                <Animated.View
                    style={[styles.container, { transform: [{ translateY }] }]}
                >
                    <Image style={styles.logo} source={require('../../img/logo_white.png')} />

                    <TouchableOpacity onPress={skip} style={styles.skipButton}>
                        <Text style={styles.skipButtonText}>Пропустить</Text>
                        <MaterialIcons name="keyboard-arrow-right" size={24} color="#FFF" />
                    </TouchableOpacity>

                    {currentStep === 'SelectLanguage' && (
                        <SelectLanguage onNextStep={() => goToNextStep('Registration')} />
                    )}
                    {currentStep === 'Registration' && (
                        <Registration
                            userData={userData}
                            updateUserDetails={updateUserDetails}
                            onNextStep={() => goToNextStep('ConfirmPassword')}
                        />
                    )}
                    {currentStep === 'ConfirmPassword' && (
                        <ConfrimPassword
                            userData={userData}
                            updateUserDetails={updateUserDetails}
                            onNextStep={() => goToNextStep('CodeConfirm')}
                        />
                    )}
                    {currentStep === 'CodeConfirm' && (
                        <CodeConfrim userData={userData} />
                    )}

                    <StatusBar style="dark" />
                </Animated.View>
            </View>
        </TouchableWithoutFeedback>
    );
}
