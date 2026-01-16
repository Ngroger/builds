import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from '../../../styles/UncorrectDataStyle';
import { BlurView } from 'expo-blur';
import { Ionicons, FontAwesome5, Entypo } from '@expo/vector-icons';

function UnccorrectData({ onClose }) {
    return (
        <BlurView intensity={10} style={styles.background}>
            <View style={styles.container}>
                <Text style={styles.title}>При создании заказа были указаны некорректные данные</Text>
                <Text style={styles.subtitle}>Необходимо доплатить недостающую часть от стоимости заказа</Text>
                <View style={styles.costContainer}>
                    <Text style={styles.costTitle}>Стоимость</Text>
                    <Text style={styles.cost}>15 000Т</Text>
                </View>
                <TouchableOpacity style={styles.buttonConfirm}>
                    <Text style={styles.buttonConfirmText}>Доплатить</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{marginTop: 16}}>
                    <Text style={styles.arbitration}>Арбитраж</Text>
                </TouchableOpacity>
            </View>
        </BlurView>
    )
};

export default UnccorrectData;