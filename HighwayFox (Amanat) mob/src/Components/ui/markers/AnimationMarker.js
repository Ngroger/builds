import { FontAwesome5 } from '@expo/vector-icons';
import { View } from 'react-native';
import { Marker } from 'react-native-maps';

function AnimationMarker({ coordinate }) {
    return (
        <Marker
            coordinate={coordinate}
            anchor={{ x: 0.5, y: 0.5 }}
        >
            <View style={{ width: 36, height: 36, borderRadius: 100, backgroundColor: '#FF8800', borderWidth: 2, borderColor: '#FFF', justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 10000 }}>
                <FontAwesome5 name="box" size={16} color="#FFF" />
            </View>
        </Marker>
    )
};

export default AnimationMarker;