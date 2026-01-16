import { 
    Text, 
    View, 
    TextInput, 
    TouchableOpacity, 
    Modal,
    Keyboard,
    TouchableWithoutFeedback,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import createStyles from '../../../styles/BankCardsScreenStyle';
import { AntDesign } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useState, useEffect } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';
import { useSafeAreaFrame } from 'react-native-safe-area-context';

function EditStateNumber({ modalVisible, onClose, stateNumber, stateNumberId, userId }) {
    const [editStateNumber, onChangeEditStateNumber] = useState(stateNumber || '');
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaFrame();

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
    
    const deleteCard = async _ => {
        try {
            const response = await fetch('https://synqar.kz/api/user/deleteNumber', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    state_id: stateNumberId,
                    user_id: userId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                onClose();
            }
        } catch (error) {
            console.log("delete number error: ", error)
        }
    };

    const saveEditCard = async _ => {
        try {
            const response = await fetch('https://synqar.kz/api/user/editNumber', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    new_state_number: editStateNumber,
                    state_id: stateNumberId,
                    user_id: userId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                onClose();
            }
        } catch (error) {
            console.log("save edit number error: ", error)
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
                <Text style={styles.modalTitle}>Редактировать гос.номер авто</Text>
                <View style={styles.field}>
                    <TextInput
                        value={editStateNumber}
                        onChangeText={(text) => onChangeEditStateNumber(text.toUpperCase())}
                        style={styles.input}
                        placeholderTextColor='#FFF'
                        placeholder="Введите номер карты"
                        maxLength={8}
                    />
                    { editStateNumber && (
                        <TouchableOpacity onPress={() => onChangeEditStateNumber('')} style={styles.clearButton}>
                            <AntDesign name='close' color="#FFF" size={14}/>
                        </TouchableOpacity>
                    ) }
                </View>
                { editStateNumber !== stateNumber && editStateNumber.length === 8 &&  (
                    <TouchableOpacity style={styles.button} onPress={saveEditCard}>
                        <Text style={styles.buttonText}>Сохранить</Text>
                    </TouchableOpacity>
                ) }
                <TouchableOpacity onPress={deleteCard} style={[styles.button, { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#FF6464', marginBottom: customMarginBottom }]}>
                    <Text style={[styles.buttonText, { color: '#FF6464' }]}>Удалить</Text>
                </TouchableOpacity>
            </KeyboardAvoidingView>
        </Modal>
    )
};

export default EditStateNumber;