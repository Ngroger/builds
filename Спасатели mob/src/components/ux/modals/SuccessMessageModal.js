import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/modals/SuccessMessageModalStyle';
import { useTheme } from '../../../themes/ThemeProvider';

function SuccessModal({ incidentId, modalVisible, closeModal, onRoute }) {
    const { colors } = useTheme();
    const { t } = useTranslation();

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
                    <Text style={[styles.title, { color: colors.text }]}>{t("success-modal.title")}</Text>
                    <Text style={[styles.description, { color: colors.text }]}>{t("success-modal.subtitle")} №{incidentId}</Text>
                    <TouchableOpacity onPress={() => onRoute()} style={[styles.button, { borderTopWidth: 1, borderColor: colors.thinText }]}>
                        <Text style={[styles.buttonText, { color: colors.text }]}>ОК</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
};

export default SuccessModal;