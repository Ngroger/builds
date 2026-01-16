import { Text, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import createStyles from '../../../styles/DeleteAccount';
import { useTheme } from '../../../theme/ThemeProvider';
import { useNavigation } from '@react-navigation/native';

function WarningModal({ onClose }) {
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const navigation = useNavigation();
    return (
        <BlurView experimentalBlurMethod='dimezisBlurView' intensity={20} tint='dark' style={styles.blurContainer}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton} />
            <View style={styles.container}>
                <View style={{ padding: 16 }}>
                    <Text style={styles.title}>Предупреждение</Text>
                    <Text style={styles.subtitle}>Вы не авторизованы в системе. Дабы воспользоваться всем функционалом приложения Вам нужно будет зарегистрироваться либо авторизовться</Text>
                </View>
                <View style={styles.buttonsContainers}>
                    <View style={{ padding: 12, justifyContent: 'center', alignItems: 'center', flex: 1, borderRightColor: colors.thinText, borderRightWidth: 1 }}>
                        <TouchableOpacity onPress={() => navigation.navigate("Главная")}>
                            <Text style={{ fontSize: 20, fontFamily: 'Manpore', color: colors.text, textAlign: 'center' }}>На главную</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ padding: 12, justifyContent: 'center', alignItems: 'center', flex: 1 }}>
                        <TouchableOpacity onPress={() => navigation.navigate("WelcomeScreen")}>
                            <Text style={{ fontSize: 20, fontFamily: 'Manpore', color: colors.text }}>Войти</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </BlurView>
    )
};

export default WarningModal;