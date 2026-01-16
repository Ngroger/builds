import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import styles from '../../../styles/MessageModalStyle';
import { BlurView } from 'expo-blur';
import { Ionicons, FontAwesome5, Entypo, AntDesign  } from '@expo/vector-icons';
import { useEffect, useState } from 'react';

function MessageModal({ onClose, title }) {
    return (
        <View style={styles.background}>
            <View style={styles.container}>
                <TouchableOpacity onPress={onClose}>
                    <AntDesign name="close" size={24} color="#000" />
                </TouchableOpacity>
                <Text style={styles.title}>{title}</Text>
            </View>
        </View>
    )
};

export default MessageModal;