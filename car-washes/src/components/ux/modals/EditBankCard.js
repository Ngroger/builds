import { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, Modal, Keyboard, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import createStyles from '../../../styles/BankCardsScreenStyle';
import { AntDesign } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import MaskInput from 'react-native-mask-input';
import { useTheme } from '../../../theme/ThemeProvider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function EditBankCard({ modalVisible, onClose, cardNumber, cardId, userId }) {
    const [editCardNumber, onChangeCardNumber] = useState(cardNumber || null);
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [isOpenKeyboard, setIsOpenKeyboard] = useState(false);
    const insets = useSafeAreaInsets();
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

    const deleteCard = async _ => {
        try {
            const response = await fetch('https://synqar.kz/api/user/deleteCard', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    card_id: cardId,
                    user_id: userId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                onClose();
            }
        } catch (error) {
            console.log("delete card error: ", error)
        }
    };

    const saveEditCard = async _ => {
        try {
            const response = await fetch('https://synqar.kz/api/user/editCard', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    new_card_number: editCardNumber,
                    card_id: cardId,
                    user_id: userId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                onClose();
            }
        } catch (error) {
            console.log("save edit card error: ", error)
        }
    };

    const customMarginBottom = Platform.OS === 'android' ? (isOpenKeyboard ? 20 : insets.bottom + 20) : 20;

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}
        >
            <TouchableOpacity onPress={onClose} style={{ position: 'absolute', zIndex: 100, width: '100%', height: '100%' }}>
                <BlurView experimentalBlurMethod='dimezisBlurView' tint='dark' intensity={5} style={styles.backgroundBlur}/>
            </TouchableOpacity>

            { isOpenKeyboard && 
                <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                    <View style={styles.closeKeyboardBtn}/>
                </TouchableWithoutFeedback>
            }

            <KeyboardAvoidingView key={keyboardHackKey} behavior={'padding'} style={styles.containerModal}>
                <Text style={styles.modalTitle}>Редактирование карты</Text>
                <View style={styles.field}>
                    <MaskInput
                        value={editCardNumber}
                        onChangeText={(masked) => onChangeCardNumber(masked)}
                        style={styles.input}
                        keyboardType='number-pad'
                        placeholderTextColor='#FFF'
                        placeholder="Введите номер карты"
                        mask={[/\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, /\d/]}
                    />
                    { editCardNumber && (
                        <TouchableOpacity onPress={() => onChangeCardNumber('')} style={styles.clearButton}>
                            <AntDesign name='close' color="#FFF" size={14}/>
                        </TouchableOpacity>
                    ) }
                </View>
                { editCardNumber !== cardNumber && editCardNumber?.length === 19 && (
                    <TouchableOpacity style={styles.button} onPress={[saveEditCard, { marginBottom: customMarginBottom }]}>
                        <Text style={styles.buttonText}>Сохранить</Text>
                    </TouchableOpacity>
                ) }
                <TouchableOpacity style={[styles.button, { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#FF6464' }]} onPress={deleteCard}>
                    <Text style={[styles.buttonText, { color: '#FF6464' }]}>Удалить</Text>
                </TouchableOpacity>
            </KeyboardAvoidingView>
        </Modal>
    );
};

export default EditBankCard;
