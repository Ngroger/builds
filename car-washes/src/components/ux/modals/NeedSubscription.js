import { Modal, Text, Image, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import createStyles from '../../../styles/DeleteAccount';
import { useTheme } from '../../../theme/ThemeProvider';

function NeedSubscription({ onClose }) {
    const { colors } = useTheme();
    const styles = createStyles(colors);
    return (
        <BlurView experimentalBlurMethod='dimezisBlurView' intensity={20} tint='dark' style={styles.blurContainer}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}/>
            <View style={styles.container}>
                <View style={{ padding: 16 }}>
                    <Text style={styles.title}>Лимит на гос.номера</Text>
                    <Text style={styles.subtitle}>Вы достигли лимита по гос.номера. Вы сможете добавить больше номеров по подписке</Text>
                </View>
                <View style={styles.buttonsContainers}>
                    <View style={{ padding: 12, justifyContent: 'center', alignItems: 'center', flex: 1 }}>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={{ fontSize: 20, fontFamily: 'Manpore', color: colors.text }}>Принять</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </BlurView>
    )
};

export default NeedSubscription;