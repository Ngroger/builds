import { AntDesign } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";

function ImageTools({ onClose, takePicture, pickPicture }) {
    const insets = useSafeAreaInsets();
    return (
        <View style={{ width: '100%', height: '100%', position: 'absolute', zIndex: 1000, backgroundColor: 'rgba(0, 0, 0, 0.25)' }}>
            <View style={{ width: '100%', position: 'absolute', zIndex: 1001, bottom: 0, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 16, backgroundColor: '#FFF', paddingBottom: insets.bottom }}>
                <TouchableOpacity onPress={onClose}>
                    <AntDesign name="close" size={24} color="#000" />
                </TouchableOpacity>
                <TouchableOpacity onPress={pickPicture}>
                    <Text style={{ fontSize: 24, textAlign: 'center', paddingVertical: 6, color: '#412300' }}>Выбрать фото из галереи</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={takePicture}>
                    <Text style={{ fontSize: 24, textAlign: 'center', paddingVertical: 6, color: '#412300' }}>Сделать фото</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
};

export default ImageTools;