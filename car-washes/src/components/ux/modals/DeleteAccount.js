import { Modal, Text, Image, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import styles from '../../../styles/DeleteAccount';
import { useNavigation } from '@react-navigation/native';

function DeleteAccount({ onClose, accept }) {
    const navigation = useNavigation();

    return (
        <BlurView experimentalBlurMethod='dimezisBlurView' intensity={20} tint='dark' style={styles.blurContainer}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}/>
            <View style={styles.container}>
                <View style={{ padding: 16 }}>
                    <Text style={styles.title}>Вы уверены, что хотите{'\n'}удалить аккаунт?</Text>
                    <Text style={styles.subtitle}>Удаление аккаунта приведет к потере всех ваших данных и настроек. Это действие необратимо. Для подтверждения нажмите 'Удалить', чтобы отменить действие, нажмите 'Отмена'.</Text>
                </View>
                <View style={styles.buttonsContainers}>
                    <View style={{ padding: 12, justifyContent: 'center', alignItems: 'center', flex: 1, borderRightColor: 'rgba(61, 61, 61, 1)', borderRightWidth: 1 }}>
                        <TouchableOpacity onPress={accept}>
                            <Text style={{ fontSize: 20, fontFamily: 'Manpore', color: 'rgba(255, 100, 100, 1)' }}>Удалить</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ padding: 12, justifyContent: 'center', alignItems: 'center', flex: 1 }}>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={{ fontSize: 20, fontFamily: 'Manpore', color: 'rgba(255, 255, 255, 1)' }}>Отмена</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </BlurView>
    )
};

export default DeleteAccount;