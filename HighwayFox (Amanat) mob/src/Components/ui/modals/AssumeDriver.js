import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from '../../../styles/AssumeDriverStyle';
import { BlurView } from 'expo-blur';
import { Ionicons, FontAwesome5, Entypo } from '@expo/vector-icons';

function AssumeDriver({ onClose }) {
    return (
        <BlurView intensity={10} style={styles.background}>
            <View style={styles.container}>
                <View style={styles.photo}/>
                <Text style={styles.title}>Оцените водителя</Text>
                <View style={styles.ratingContainer}>
                    <TouchableOpacity>
                        <Entypo name="star" style={{ marginRight: 10 }} size={48} color="#FFC123" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Entypo name="star" style={{ marginRight: 10 }} size={48} color="#FFC123" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Entypo name="star" style={{ marginRight: 10 }} size={48} color="#FFC123" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Entypo name="star" style={{ marginRight: 10 }} size={48} color="#DFDEE7" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Entypo name="star" style={{ marginRight: 10 }} size={48} color="#DFDEE7" />
                    </TouchableOpacity>
                </View>
                <View style={styles.inputField}>
                    <TextInput multiline style={styles.input} placeholder='Ваш комментарий...' placeholderTextColor='#ABA9B9' />
                </View>
                <TouchableOpacity style={styles.buttonConfirm}>
                    <Text style={styles.buttonConfirmText}>Подтвердить</Text>
                </TouchableOpacity>
            </View>
        </BlurView>
    )
};

export default AssumeDriver;