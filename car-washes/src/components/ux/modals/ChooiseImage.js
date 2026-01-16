import { Text, View, TextInput, TouchableOpacity, Modal } from 'react-native';
import createStyles from '../../../styles/ChooiseEntityStyle';
import { AntDesign } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useState } from 'react';
import MaskInput from 'react-native-mask-input';
import { useTheme } from '../../../theme/ThemeProvider';

function ChooiseImage({ modalVisible, onClose, pickImage, takeImage }) {
    const { colors } = useTheme();
    const styles = createStyles(colors);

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
                <Text style={styles.modalTitle}>Выберите способ</Text>
                <TouchableOpacity onPress={takeImage} style={styles.chooise}>
                    <Text style={styles.choiseTitle}>Сделать фотографию</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={pickImage} style={styles.chooise}>
                    <Text style={styles.choiseTitle}>Выбрать фотографию</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    )
};

export default ChooiseImage;