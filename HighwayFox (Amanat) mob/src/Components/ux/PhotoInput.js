import { Text, View, Image, TouchableOpacity} from 'react-native';
import { AntDesign, Entypo } from '@expo/vector-icons';
import styles from '../../styles/QuestionnaireDriverStyle'

function PhotoInput({ photo, title, state, select }) {
    return (
        <>
            { photo === null ? (
                <View style={[styles.inputField, { justifyContent: 'center', alignItems: 'center', padding: 42, borderRadius: 32 }]}>
                    <TouchableOpacity onPress={() => select(state)} style={styles.pickPhoto}>
                        <Entypo name="plus" size={32} color="#FFF" />
                    </TouchableOpacity>
                    <Text style={styles.pickPhotoText}>{title}</Text>
                </View>
            ) : (
                <View style={styles.imageContainer}>
                    <Image source={{ uri: photo }} style={styles.image}/>
                    <TouchableOpacity onPress={() => (state(null))} style={styles.deletePhoto}>
                        <AntDesign name="close" size={32} color="#FFF" />
                    </TouchableOpacity>
                </View>
            ) }
        </>
    )
};

export default PhotoInput;