import { Text, View, TextInput, TouchableOpacity, Modal } from 'react-native';
import createStyles from '../../../styles/ChooiseEntityStyle';
import { AntDesign } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useState } from 'react';
import MaskInput from 'react-native-mask-input';
import { useTheme } from '../../../theme/ThemeProvider';

function ChooiseEntity({ setEntity, entity, modalVisible, onClose }) {
    const { colors } = useTheme();
    const styles = createStyles(colors);

    const selectEntity = (entity) => {
        setEntity("entity", entity);
        onClose();
    }

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}
        >
            <TouchableOpacity onPress={onClose} style={{ position: 'absolute', zIndex: 100, width: '100%', height: '100%' }}>
                <BlurView experimentalBlurMethod='dimezisBlurView' tint='dark' intensity={5} style={styles.backgroundBlur}/>
            </TouchableOpacity>
            <View style={styles.containerModal}>
                <Text style={styles.modalTitle}>Выберите лицо</Text>
                <TouchableOpacity onPress={() => selectEntity("")} style={styles.chooise}>
                    <Text style={styles.choiseTitle}>Не выбрано</Text>
                    <View style={styles.selector}>
                        { entity === '' && <View style={styles.dot}/> }
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => selectEntity("ИП")} style={styles.chooise}>
                    <Text style={styles.choiseTitle}>ИП</Text>
                    <View style={styles.selector}>
                        { entity === 'ИП' && <View style={styles.dot}/> }
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => selectEntity("ТОО")} style={styles.chooise}>
                    <Text style={styles.choiseTitle}>ТОО</Text>
                    <View style={styles.selector}>
                        { entity === 'ТОО' && <View style={styles.dot}/> }
                    </View>
                </TouchableOpacity>
            </View>
        </Modal>
    )
};

export default ChooiseEntity;