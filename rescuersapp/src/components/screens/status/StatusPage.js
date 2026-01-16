import { } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import UserStorage from '../../../store/UserStorage';
import styles from '../../../styles/StatusScreenStyle';
import { useTheme } from '../../../themes/ThemeProvider';
import IncidentsInfo from '../../ui/IncidentsInfo';
import WarningModal from '../../ux/modals/WarningModal';
import Navbar from '../../ux/Navbar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function StatusScreen() {
    const { t } = useTranslation();
    const { colors } = useTheme();
    const navigation = useNavigation();
    const [status, setStatus] = useState();
    const [userData, setUserData] = useState(null);
    const [userId, setUserId] = useState();
    const insets = useSafeAreaInsets();

    useEffect(() => {
        fetchUserData();
    }, [userData]);

    const fetchUserData = async () => {
        try {
            const userId = await UserStorage.getUserId();
            if (userId) {
                setUserId(userId);
                const response = await fetch(`https://spasateli.kz/api/user/info/${userId}`);
                const responseJson = await response.json();
                if (responseJson.success) {
                    setUserData(responseJson.user[0]);
                    setStatus(responseJson.user[0].shiftStatus);
                }
            }
        } catch (error) {
            console.log("fetchUserData", error)
        }
    }

    const updateStatus = async (status) => {
        try {
            const response = await fetch(`https://spasateli.kz/api/user/change-shift/${userId}/${status}`);
            const responseJson = await response.json();
            if (responseJson.success) {
                setStatus(status);
            }
        } catch (error) {
            console.log("updateStatus error", error);
        }
    }

    return (
        <View style={[styles.background, { backgroundColor: colors.background }]}>
            <Navbar position='relative' title={t("my-status-screen.title")} isLogo={true} />
            <View style={styles.container}>
                <Text style={[styles.title, { color: colors.thinText }]}>{t("my-status-screen.chooise-status")}</Text>
                <View style={styles.statusContainer}>
                    <TouchableOpacity
                        disabled={status === 'off-shift'}
                        onPress={() => updateStatus("off-shift")}
                        style={status === 'off-shift' ? [styles.statusButton, { opacity: 0.5 }] : styles.statusButton}
                    >
                        <Text style={styles.statusText}>{t("my-status-screen.off-shift")}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        disabled={status === 'on-shift'}
                        onPress={() => updateStatus("on-shift")}
                        style={status === 'on-shift' ? [styles.statusButton, { opacity: 0.5 }] : styles.statusButton}
                    >
                        <Text style={styles.statusText}>{t("my-status-screen.on-shift")}</Text>
                    </TouchableOpacity>
                </View>
                <IncidentsInfo />
            </View>
            <View style={[styles.buttonsContainer, { paddingBottom: insets.bottom }]}>
                <TouchableOpacity onPress={() => navigation.navigate("MapIncidents")} style={styles.button}>
                    <Text style={styles.buttonText}>{t("my-status-screen.map")}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("Journal")} style={[styles.button, { backgroundColor: '#7D8F9D' }]}>
                    <Text style={styles.buttonText}>{t("my-status-screen.journal")}</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <Image style={styles.footer} source={require('../../../images/footer.png')} />
            </View>
            <WarningModal modalVisible={userData?.isVerify === 0 ? true : false} />
        </View>
    )
};

export default StatusScreen;