import { AntDesign } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useState, useEffect } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Keyboard,
    TouchableWithoutFeedback
} from 'react-native';
import createStyles from '../../../styles/BankCardsScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function AddStateNumber({ modalVisible, onClose, userId, openNeedSubscription }) {
    const [stateNumber, onChangeStateNumber] = useState();
    const { colors } = useTheme();
    const styles = createStyles(colors);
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

    const addNumber = async () => {
        try {
            const response = await fetch('https://synqar.kz/api/user/addNumber', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    state_number: stateNumber,
                    user_id: userId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                onClose();
            } else {
                if (responseJson.isSubscription) {
                    onClose();
                    openNeedSubscription();
                }
            }
        } catch (error) {
            console.log("add card: ", error);
        }
    };

    const customMarginBottom = Platform.OS === 'android' ? (isOpenKeyboard ? 20 : insets.bottom + 20) : 20;


    return (
        <Modal
            statusBarTranslucent={true}
            animationType="fade"
            transparent={true}
            visible={modalVisible}
        >
            <TouchableOpacity
                onPress={onClose}
                style={{ position: 'absolute', zIndex: 100, width: '100%', height: '100%' }}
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

            <KeyboardAvoidingView key={keyboardHackKey} behavior={'padding'} style={styles.containerModal}>
                <Text style={[styles.modalTitle, { color: colors.text }]}>Добавить гос.номер авто</Text>
                <View style={styles.field}>
                    <TextInput
                        value={stateNumber}
                        onChangeText={(text) => onChangeStateNumber(text.toUpperCase())}
                        style={[styles.input, { color: colors.text }]}
                        placeholderTextColor={colors.thinText}
                        placeholder="Введите номер авто"
                        maxLength={8}
                    />
                    {stateNumber && (
                        <TouchableOpacity
                            onPress={() => onChangeStateNumber()}
                            style={styles.clearButton}
                        >
                            <AntDesign name='close' color="#FFF" size={14} />
                        </TouchableOpacity>
                    )}
                </View>
                <TouchableOpacity
                    onPress={addNumber}
                    style={[styles.button, { marginBottom: customMarginBottom }]}
                >
                    <Text style={styles.buttonText}>Сохранить</Text>
                </TouchableOpacity>
            </KeyboardAvoidingView>
        </Modal>
    );
}

export default AddStateNumber;
