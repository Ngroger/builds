import { Text, View, TextInput, TouchableOpacity, Modal, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import createStyles from '../../../styles/WriteReviewStyle';
import { BlurView } from 'expo-blur';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import UserStorage from '../../../store/UserStorage';
import { useTheme } from '../../../theme/ThemeProvider';
import { SafeAreaView } from 'react-native-safe-area-context';

function WriteReview({ modalVisible, onClose, washId }) {
    const [data, setData] = useState({ rate: 0, comment: "" });
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const { colors } = useTheme();
    const styles = createStyles(colors);

    const sendReview = async () => {
        try {
            setIsLoading(true);
            const userId = await UserStorage.getUserId();
            const response = await fetch('https://synqar.kz/api/washes/writeReview', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: data.comment,
                    rate: data.rate,
                    wash_id: washId,
                    user_id: userId
                })
            });

            const responseJson = await response.json();
            setIsLoading(false);
            setIsSuccess(responseJson.success);
        } catch (error) {
            setIsLoading(false);
            setIsSuccess(false);
            console.log("send review error: ", error);
        }
    };

    const handleChangeData = (name, value) => {
        setData(prev => ({ ...prev, [name]: value }));
    };

    const RateRender = () => (
        [1, 2, 3, 4, 5].map((item, index) => (
            <TouchableOpacity onPress={() => handleChangeData("rate", item)} key={index}>
                <Ionicons
                    name="star"
                    style={index > 0 && { marginLeft: 8 }}
                    size={36}
                    color={data.rate >= item ? "#0F3DF3" : colors.thinText}
                />
            </TouchableOpacity>
        ))
    );

    return (
        <Modal
            animationType="fade"
            transparent
            visible={modalVisible}
        >
            <TouchableOpacity onPress={onClose} style={{ position: 'absolute', zIndex: 100, width: '100%', height: '100%' }}>
                <BlurView experimentalBlurMethod='dimezisBlurView' tint='dark' intensity={5} style={styles.backgroundBlur} />
            </TouchableOpacity>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1, position: 'absolute', zIndex: 100, bottom: 0, width: '100%' }}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
            >
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <View style={styles.containerModal}>
                        <Text style={styles.modalTitle}>Оставить отзыв</Text>
                        <View style={styles.rateContainer}>
                            <RateRender />
                        </View>
                        <View style={[styles.field, { height: 140 }]}>
                            <TextInput
                                style={[styles.commentInput, { color: colors.text }]}
                                placeholderTextColor={colors.thinText}
                                placeholder="Оставьте ваш комментарий..."
                                multiline
                                value={data.comment}
                                onChangeText={(text) => handleChangeData("comment", text)}
                            />
                        </View>
                        {isSuccess ? (
                            <TouchableOpacity onPress={onClose} style={[styles.button, { borderRadius: 100, marginTop: 16, backgroundColor: '#3ad11f', borderWidth: 0 }]}>
                                <Text style={styles.buttonText}>Готово</Text>
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity onPress={sendReview} style={[styles.button, { borderRadius: 100, marginTop: 16, backgroundColor: '#0F3DF3' }]}>
                                {isLoading ? (
                                    <ActivityIndicator size="large" color="#FFF" />
                                ) : (
                                    <Text style={styles.buttonText}>Оставить отзыв</Text>
                                )}
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

export default WriteReview;
