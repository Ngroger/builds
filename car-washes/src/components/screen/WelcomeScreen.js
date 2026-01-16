import { useNavigation } from '@react-navigation/native';
import { Image, Platform, Text, TouchableOpacity, View } from 'react-native';
import backgroundOne from '../../images/WelcomeBackground.png';
import backgroundTwo from '../../images/WelcomeBackground2.png';
import createStyles from '../../styles/WelcomeScreen';
import { useTheme } from '../../theme/ThemeProvider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function WelcomeScreen() {
    const navigation = useNavigation();
    const { dark, colors } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaInsets();

    const customBottom = insets.bottom + (Platform.OS === 'android' && 16)

    return (
        <View>
            <Image style={styles.backgroundImage} source={dark ? backgroundOne : backgroundTwo} />
            <View style={styles.container}>
                <Text style={styles.title}>Чистота в движении:{'\n'}найди свою автомойку</Text>
                <Text style={styles.subtitle}>Найдите ближайшую мойку и сделайте свой автомобиль блестящим в пару кликов!</Text>
                <TouchableOpacity onPress={() => navigation.navigate("Registration")} style={styles.buttonReg}>
                    <Text style={styles.buttonRegText}>Регистрация</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("AuthScreen")} style={[styles.buttonSkip, { marginBottom: customBottom }]}>
                    <Text style={styles.buttonSkipText}>Войти</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
};

export default WelcomeScreen;