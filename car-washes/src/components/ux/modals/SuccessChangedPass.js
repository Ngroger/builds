import { Modal, Text, Image, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import styles from '../../../styles/DeleteAccount';

function SuccessChangedPass({ onClose }) {
    return (
        <BlurView experimentalBlurMethod='dimezisBlurView' intensity={20} tint='dark' style={styles.blurContainer}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}/>
            <View style={styles.container}>
                <View style={{ padding: 16 }}>
                    <Text style={styles.title}>Пароль успешно изменён</Text>
                    <Text style={styles.subtitle}>Вы успешно изменили свой пароль. При следующей авторизации у вас запросится новый пароль</Text>
                </View>
                <View style={styles.buttonsContainers}>
                    <View style={{ padding: 12, justifyContent: 'center', alignItems: 'center', flex: 1 }}>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={{ fontSize: 20, fontFamily: 'Manpore', color: 'rgba(255, 255, 255, 1)' }}>Принять</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </BlurView>
    )
};

export default SuccessChangedPass;