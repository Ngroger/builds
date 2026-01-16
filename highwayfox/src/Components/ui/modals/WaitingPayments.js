import { Entypo } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import styles from '../../../styles/WaitingPaymentsStyle';

function WaitingPayments({ onClose }) {
    const [seconds, setSeconds] = useState(10); // старт 10 сек

    useEffect(() => {
        if (seconds <= 0) return;

        const timer = setInterval(() => {
            setSeconds((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [seconds]);

    // Форматируем в 00:09 стиль
    const formatTime = (value) => {
        return `00:${value < 10 ? '0' + value : value}`;
    };

    return (
        <BlurView intensity={10} style={styles.background}>
            <View style={styles.container}>
                <Entypo name="time-slot" size={56} color="#FF8800" />
                <Text style={styles.status}>Ожидание оплаты</Text>
                <Text style={styles.desctiptionStatus}>Ожидаем оплаты со стороны заказчика</Text>
                <Text style={styles.countdown}>{formatTime(seconds)}</Text>
            </View>
        </BlurView>
    );
}

export default WaitingPayments;
