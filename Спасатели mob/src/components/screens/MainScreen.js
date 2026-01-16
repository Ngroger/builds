import { FontAwesome6 } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
import styles from '../../styles/MainScreen';
import { useTheme } from '../../themes/ThemeProvider';
import OnlineCounter from '../../utils/OnlineCounter';
import Navbar from '../ux/Navbar';
import { verticalScale } from 'react-native-size-matters';

function MainScreen() {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const { colors } = useTheme();
    const route = useRoute();
    const { slug, type } = route.params;

    return (
        <SafeAreaView style={[styles.background, { backgroundColor: colors.background }]}>
            <Navbar title={t(`menu-list.${slug}`)} isLogo={false} />
            <View style={styles.container}>
                <OnlineCounter />
                <View style={styles.buttonHelpContainer}>
                    <View style={styles.shadow} />
                    <TouchableOpacity onPress={() => navigation.navigate("SelectSituationScreen", { type: type })} style={{ width: verticalScale(160), height: verticalScale(160), position: 'absolute', zIndex: 10000 }}>
                        <LinearGradient
                            colors={['#FF545C', '#E13737', '#E02424']}
                            start={[0, 0]}  // верхняя часть
                            end={[0, 1]}    // нижняя часть
                            style={styles.buttonHelp}
                        >
                            <Text style={styles.needHelp}>{t("urgent-call-screen.need-help")}</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate("TechSupportScreen")} style={[styles.goBack, { zIndex: 10000, backgroundColor: colors.card }]}>
                <FontAwesome6 name="headphones" size={16} color="rgba(225, 55, 55, 1)" />
            </TouchableOpacity>
            <View style={styles.footer}>
                <Image style={styles.footer} source={require('../../images/footer.png')} />
            </View>
        </SafeAreaView>
    )
};

export default MainScreen;