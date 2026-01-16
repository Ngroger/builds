import { Text, View, TouchableOpacity, Modal } from 'react-native';
import styles from '../../../styles/modals/FilterStyle';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../../themes/ThemeProvider';
import { useEffect, useState } from 'react';
import UserStorage from '../../../store/UserStorage';

function NotificationSettings({ modalVisible, closeModal }) {
    const {t} = useTranslation();
    const { colors } = useTheme();
    const [isPush, setIsPush] = useState(true);

    useEffect(() => {
        fetchUserData();
    }, []);

    const fetchUserData = async () => {
        try {
            const userId = await UserStorage.getUserId();
            if (userId) {
                const response = await fetch(`https://spasateli.kz/api/user/info/${userId}`);

                const responseJson = await response.json();
                

                if (responseJson.success) {
                    const is_push = responseJson.user[0].is_push === 1 ? true : false;
                    console.log('is_push: ', is_push);
                    setIsPush(is_push);
                }
            }
        } catch (error) {
            console.log("fetchUserData", error)
        }
    };

    const toggleChangePush = async (status) => {
        try {
            const userId = await UserStorage.getUserId();
            if (userId) {
                console.log('userId: ', userId);
                console.log('status: ', status);
                const response = await fetch(`https://spasateli.kz/api/user/push/${status}/${userId}`);

                const responseJson = await response.json();
                console.log('toggleChangePush: ', responseJson)

                if (responseJson.success) {
                    setIsPush(!isPush);
                }
            }
        } catch (error) {
            console.log("fetchUserData", error)
        }
    }

    return (
        <Modal
            animationType='fade'
            transparent={true}
            visible={modalVisible}
            onRequestClose={closeModal}
        >
            <View style={styles.background}>
                <TouchableOpacity style={styles.buttonBack} onPress={closeModal} />
                <View style={[styles.container, { backgroundColor: colors.background }]}>
                    <Text style={[styles.title, { color: colors.text }]}>{t("notification-modal.title")}</Text>
                    <TouchableOpacity onPress={() => toggleChangePush(0)} style={[styles.selectorContainer, { borderColor: colors.thinText }]}>
                        <Text style={[styles.selectorText, { color: colors.text }]}>{t("notification-modal.off")}</Text>
                        <View style={[styles.selector, { borderColor: colors.thinText }]}>
                            { !isPush && <View style={styles.dot}/> }
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => toggleChangePush(1)} style={[styles.selectorContainer, { borderBottomWidth: 0 }]}>
                        <Text style={[styles.selectorText, { color: colors.text }]}>{t("notification-modal.on")}</Text>
                        <View style={[styles.selector, { borderColor: colors.thinText }]}>
                            { isPush && <View style={styles.dot}/> }
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
};

export default NotificationSettings;