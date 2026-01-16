import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Linking, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/ContactScreenStyle';
import { useTheme } from '../../themes/ThemeProvider';
import call from 'react-native-phone-call';

function ContactScreen() {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const { colors } = useTheme()

    const makeCall = (phone) => {
        const args = {
            number: phone,
            prompt: false,
            skipCanOpen: true
        };

        call(args).catch(console.error);
    };

    return (
        <SafeAreaView style={[styles.background, { backgroundColor: colors.background }]}>
            <View style={styles.navbar}>
                <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.goBack, { backgroundColor: colors.card }]}>
                        <MaterialIcons name="arrow-left" size={20} color="rgba(225, 55, 55, 1)" />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: colors.text }]}>{t("menu-list.contacts")}</Text>
                </View>
            </View>
            <View style={styles.container}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={[styles.address, { color: colors.text }]}>{t("contacts.address")}</Text>
                    <FontAwesome name="map-marker" size={24} color="rgba(125, 143, 157, 1)" />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex', marginVertical: 4 }}>
                    <TouchableOpacity onPress={() => makeCall('+8(702)5111511')}>
                        <Text style={[styles.number, { color: colors.thinText }]}>+8 (702) 511 1511</Text>
                    </TouchableOpacity>
                    <Text style={[styles.company, { color: colors.thinText }]}>{t("contacts-screen.urgent-help")}</Text>
                </View>
                <TouchableOpacity onPress={() => Linking.openURL('mailto:Info@batyssp.kz')}>
                    <Text style={[styles.mail, { color: colors.text }]}>Info@batyssp.kz</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => Linking.openURL('https://batyssp.kz/')}>
                    <Text style={styles.site}>https://batyssp.kz</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
};

export default ContactScreen;