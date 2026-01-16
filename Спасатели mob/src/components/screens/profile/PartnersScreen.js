import { Image, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/PartnersScreenStyle';

import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../../themes/ThemeProvider';

// images
import sony_dark from '../../../images/partners/sony-dark.png';
import uber_dark from '../../../images/partners/uber-dark.png';
import unspash_dark from '../../../images/partners/unsplash-dark.png';

import sony_light from '../../../images/partners/sony-light.png';
import uber_light from '../../../images/partners/uber-light.png';
import unspash_light from '../../../images/partners/unsplash-light.png';

import { verticalScale } from 'react-native-size-matters';
import { StatusBar } from 'expo-status-bar';

function PartnersScreen() {
    const { t } = useTranslation();
    const { colors, dark } = useTheme();
    const navigation = useNavigation();

    const sony = dark ? sony_light : sony_dark;
    const unsplash = dark ? unspash_light : unspash_dark;
    const uber = dark ? uber_light : uber_dark;

    return (
        <SafeAreaView style={[styles.background, { backgroundColor: colors.background }]}>
            <View style={styles.navbar}>
                <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.goBack, { backgroundColor: colors.card }]}>
                        <MaterialIcons name="arrow-left" size={20} color="rgba(225, 55, 55, 1)" />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: colors.text }]}>{t("menu-list.partners")}</Text>
                </View>
            </View>
            <View style={styles.container}>
                <Text style={[styles.text, { color: colors.text }]}>{t("parnters-screen.description")}</Text>
                <View style={styles.partnersContainer}>
                    <View style={styles.partnerContainer}>
                        <View style={[styles.partner, { backgroundColor: colors.card }]}>
                            <Image style={{ height: verticalScale(35), width: verticalScale(35), resizeMode: 'contain' }} source={sony} />
                        </View>
                        <View style={{ marginLeft: 12, flex: 1 }}>
                            <Text style={[styles.partnerTitle, { color: colors.text }]}>Sony Corporation</Text>
                            <Text style={[styles.partnerSubtitle, { color: colors.text }]}>
                                {t("parnters-screen.sony")}
                            </Text>
                        </View>
                    </View>
                    <View style={styles.partnerContainer}>
                        <View style={[styles.partner, { backgroundColor: colors.card }]}>
                            <Image style={{ height: verticalScale(35), width: verticalScale(35), resizeMode: 'center' }} source={unsplash} />
                        </View>
                        <View style={{ marginLeft: 12, flex: 1 }}>
                            <Text style={[styles.partnerTitle, { color: colors.text }]}>Unsplash</Text>
                            <Text style={[styles.partnerSubtitle, { color: colors.text }]}>
                                {t("parnters-screen.unsplash")}
                            </Text>
                        </View>
                    </View>
                    <View style={styles.partnerContainer}>
                        <View style={[styles.partner, { backgroundColor: colors.card }]}>
                            <Image style={{ height: verticalScale(35), width: verticalScale(35), resizeMode: 'contain' }} source={uber} />
                        </View>
                        <View style={{ marginLeft: 12, flex: 1 }}>
                            <Text style={[styles.partnerTitle, { color: colors.text }]}>Uber</Text>
                            <Text style={[styles.partnerSubtitle, { color: colors.text }]}>
                                {t("parnters-screen.uber")}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
            <View style={styles.footer}>
                <Image style={styles.footer} source={require('../../../images/footer.png')} />
            </View>
            <StatusBar style={dark ? 'light' : 'dark'}/>
        </SafeAreaView>
    )
};

export default PartnersScreen;
