import { AntDesign } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useState, useEffect } from 'react';
import {
    Modal,
    Text,
    TouchableOpacity,
    View, 
    Keyboard,
    TouchableWithoutFeedback,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import MaskInput from 'react-native-mask-input';
import UserStorage from '../../../store/UserStorage';
import createStyles from '../../../styles/BankCardsScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';
import WebViewModal from './WebView';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function AddBankCard({ modalVisible, onClose }) {
    const [cardNumber, onChangeCardNumber] = useState();
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [isLoad, setIsLoad] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isFailure, setIsFailure] = useState(false);
    const [url, setUrl] = useState(null);
    const [isOpenWebView, setIsOpenWebView] = useState(false);
    const [message, setMessage] = useState('');
    const insets = useSafeAreaInsets();
    const [isOpenKeyboard, setIsOpenKeyboard] = useState(false);
    const [keyboardHackKey, setKeyboardHackKey] = useState(0);

    useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
            setIsOpenKeyboard(true);
        });
        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
            setKeyboardHackKey(prev => prev + 1);
            setIsOpenKeyboard(false);
        });

        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    const addCard = async _ => {
        try {
            const userId = await UserStorage.getUserId();
            if (userId) {
                setIsLoad(true);
                setIsSuccess(false);
                setIsFailure(false);

                const response = await fetch('https://synqar.kz/api/user/addBankCard', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ bank_number: cardNumber, user_id: userId })
                });

                const responseJson = await response.json();

                console.log("responseJson: ", responseJson);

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
            setIsLoad(false);
            setIsFailure(true);
            console.log("add card: ", error);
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
        return "Сохранить";
    };

    const handleButtonPress = () => {
        if (isSuccess) {
            onClose();
        } else {
            addCard();
        }
    };

    const customMarginBottom = Platform.OS === 'android' ? (isOpenKeyboard ? 20 : insets.bottom + 20) : 20;

    return (
        <>
            <Modal
                statusBarTranslucent={true}
                animationType="fade"
                transparent={true}
                visible={modalVisible}
            >
                <TouchableOpacity
                    onPress={onClose}
                    style={{
                        position: 'absolute',
                        zIndex: 100,
                        width: '100%',
                        height: '100%'
                    }}
                >
                    <BlurView
                        experimentalBlurMethod='dimezisBlurView'
                        tint='dark'
                        intensity={5}
                        style={styles.backgroundBlur}
                    />
                </TouchableOpacity>

                { isOpenKeyboard && 
                    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                        <View style={styles.closeKeyboardBtn}/>
                    </TouchableWithoutFeedback>
                }

                <KeyboardAvoidingView key={keyboardHackKey} behavior={'padding'} style={[styles.containerModal]}>
                    <Text style={[styles.modalTitle, { color: colors.text }]}>Добавление карты</Text>

                    <View style={styles.field}>
                        <MaskInput
                            value={cardNumber}
                            onChangeText={(masked) => onChangeCardNumber(masked)}
                            style={[styles.input, { color: colors.text }]}
                            keyboardType='number-pad'
                            placeholderTextColor={colors.thinText}
                            placeholder="Введите номер карты"
                            mask={[
                                /\d/, /\d/, /\d/, /\d/, ' ',
                                /\d/, /\d/, /\d/, /\d/, ' ',
                                /\d/, /\d/, /\d/, /\d/, ' ',
                                /\d/, /\d/, /\d/, /\d/
                            ]}
                        />
                        {cardNumber && (
                            <TouchableOpacity
                                onPress={() => onChangeCardNumber()}
                                style={styles.clearButton}
                            >
                                <AntDesign name='close' color="#FFF" size={14} />
                            </TouchableOpacity>
                        )}
                    </View>

                    <TouchableOpacity
                        disabled={isLoad}
                        onPress={handleButtonPress}
                        style={[
                            styles.button,
                            getButtonStyle(),
                            { marginBottom: customMarginBottom }
                        ]}
                    >
                        <Text style={styles.buttonText}>{getButtonText()}</Text>
                    </TouchableOpacity>

                    {message && <Text style={styles.error}>{message}</Text>}
                </KeyboardAvoidingView>
            </Modal>

            <WebViewModal
                url={url}
                modalVisible={isOpenWebView}
                onClose={() => setIsOpenWebView(false)}
                type='card'
                onSuccess={() => setIsSuccess(true)}
                onFailure={() => setIsFailure(false)}
            />
        </>
    );
};

export default AddBankCard;
