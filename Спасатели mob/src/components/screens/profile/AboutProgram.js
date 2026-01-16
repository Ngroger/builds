import { useTranslation } from 'react-i18next';
import { Image, Text, View, SafeAreaView, Linking, TouchableOpacity } from 'react-native';
import styles from '../../../styles/AboutProgramScreenStyle';
import { useTheme } from '../../../themes/ThemeProvider';
import Navbar from '../../ux/Navbar';
import { moderateScale } from 'react-native-size-matters';

function AboutProgramScreen() {
    const { t } = useTranslation();
    const { colors } = useTheme();

    return (
        <SafeAreaView style={[styles.background, { backgroundColor: colors.background }]}>
            <Navbar title={t("profile-screen.about-programm")} isLogo={false} />
            <View style={styles.container}>
                <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[styles.version, { color: colors.thinText }]}>{t("about-programm-screen.version")}: 1.2.0</Text>
                </View>
                <View style={styles.logoContainer}>
                    <Image style={styles.logo} source={require("../../../images/logo.png")} />
                </View>
                <Text style={[styles.subtitle, { color: colors.text }]}>{t("about-programm-screen.description")}</Text>
                <View style={{ marginTop: 32 }}>
                    <Text style={{ color: colors.text, fontFamily: 'NotoSans', fontSize: moderateScale(16) }}>{t("about-programm-screen.contact-information")}</Text>
                    <TouchableOpacity onPress={() => Linking.openURL('tel:+87025111511')}>
                        <Text style={[styles.text, { color: colors.thinText }]}>+8 (702) 511 1511</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('mailto:Info@batyssp.kz')}>
                        <Text style={[styles.text, { color: colors.thinText }]}>Info@batyssp.kz</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => Linking.openURL('https://batyssp.kz')}>
                        <Text style={[styles.text, { color: 'rgba(10, 49, 255, 1)' }]}>batyssp.kz</Text>
                    </TouchableOpacity>
                </View>
            </View>

        </SafeAreaView>
    )
};

export default AboutProgramScreen;