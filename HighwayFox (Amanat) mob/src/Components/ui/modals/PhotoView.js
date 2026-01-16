import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { AntDesign } from '@expo/vector-icons';
import { PinchGestureHandler, State } from 'react-native-gesture-handler';
import styles from '../../../styles/PhotoViewStyle';

function PhotoView({ onClose, photoUrl }) {
    const [scale, setScale] = React.useState(1);

    const onPinchEvent = React.useCallback((event) => {
        setScale(event.nativeEvent.scale);
    }, []);

    const onPinchStateChange = React.useCallback((event) => {
        if (event.nativeEvent.oldState === State.ACTIVE) {
            setScale(Math.max(1, scale));
        }
    }, [scale]);

    return (
        <BlurView intensity={10} style={styles.background}>
            <TouchableOpacity onPress={onClose} style={{ margin: 32, position: 'absolute', zIndex: 10, backgroundColor: '#FFF', borderRadius: 100, padding: 6 }}>
                <AntDesign name="close" size={24} color="#000" />
            </TouchableOpacity>
            <PinchGestureHandler onGestureEvent={onPinchEvent} onHandlerStateChange={onPinchStateChange}>
                <Image source={{ uri: photoUrl }} style={[styles.image, { transform: [{ scale }] }]} />
            </PinchGestureHandler>
        </BlurView>
    );
}

export default PhotoView;
