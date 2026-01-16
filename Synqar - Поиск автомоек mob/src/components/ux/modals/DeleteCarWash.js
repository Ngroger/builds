import { Modal, Text, Image, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import createStyles from '../../../styles/DeleteAccount';
import { useTheme } from '../../../theme/ThemeProvider';

function DeleteCarWash({ onClose, accept }) {
    const { colors } = useTheme();
    const styles = createStyles(colors);

    return (
        <BlurView experimentalBlurMethod='dimezisBlurView' intensity={20} tint='dark' style={styles.blurContainer}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}/>
            <View style={styles.container}>
                <View style={{ padding: 16 }}>
                    <Text style={styles.title}>Вы уверены, что хотите{'\n'}удалить объявление?</Text>
                    <Text style={styles.subtitle}>Это действие необратимо и объявление будет удалено навсегда. Нажмите 'Удалить' для подтверждения или 'Отмена' для отмены.</Text>
                </View>
                <View style={styles.buttonsContainers}>
                    <View style={{ padding: 12, justifyContent: 'center', alignItems: 'center', flex: 1, borderRightColor: colors.thinText, borderRightWidth: 1 }}>
                        <TouchableOpacity onPress={accept}>
                            <Text style={{ fontSize: 20, fontFamily: 'Manpore', color: 'rgba(255, 100, 100, 1)' }}>Удалить</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ padding: 12, justifyContent: 'center', alignItems: 'center', flex: 1 }}>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={{ fontSize: 20, fontFamily: 'Manpore', color: colors.text }}>Отмена</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </BlurView>
    )
};

export default DeleteCarWash;