import { Entypo } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useState } from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/FinishModalStyle';

function FinishModal({ onClose, photoDriver, clientId, driverId, orderId, offSearching, offDriving, cleanOrder }) {
    const [rating, setRating] = useState(0);
    const [comment, onChangeComment] = useState('');

    // Функция для обновления оценки при нажатии на звезду
    const handleStarPress = (value) => {
        setRating(value);
    };

    const finishOrder = async () => {
        const apiUrl = `https://amanat-global.garcom.kz/api-finishOrder/${clientId}/${driverId}`;
        const requestBody = {
            status: 'Завершено',
            rate: rating,
            comment: comment,
            orderId: orderId
        };

        try {
            const response = await fetch(apiUrl, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });

            console.log("requestBody: ", requestBody);

            if (response.ok) {
                onClose();
                offSearching();
                offDriving();
                cleanOrder();
            } else {
                console.error('Failed to finish order:', response.statusText);
            }
        } catch (error) {
            console.error('Error finishing order:', error);
        }
    };



    return (
        <BlurView intensity={10} style={styles.background}>
            <View style={styles.container}>
                <Image style={{ width: 150, height: 150, borderRadius: 26, marginVertical: 32 }} source={{ uri: photoDriver }} />
                <Text style={{ fontSize: 20, fontWeight: '500', color: '#412300' }}>Оцените водителя</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 16 }}>
                    {[1, 2, 3, 4, 5].map((index) => (
                        <TouchableOpacity style={{ margin: 4 }} key={index} onPress={() => handleStarPress(index)}>
                            <Entypo name="star" size={42} color={index <= rating ? '#ffc123' : '#dfdee7'} />
                        </TouchableOpacity>
                    ))}
                </View>
                <TextInput value={comment} onChangeText={onChangeComment} multiline style={{ backgroundColor: '#FFF', padding: 24, width: '100%', marginTop: 16, marginBottom: 16, borderRadius: 36, fontSize: 20, fontWeight: '300', height: 150, textAlignVertical: "top", borderWidth: 0.5, borderColor: '#FF8800' }} placeholder='Ваш комментарий ...' placeholderTextColor='#aba9b9' />
                <TouchableOpacity onPress={finishOrder} style={styles.buttonConfirm}>
                    <Text style={styles.buttonConfirmText}>Готово</Text>
                </TouchableOpacity>
            </View>
        </BlurView>
    )
};

export default FinishModal;