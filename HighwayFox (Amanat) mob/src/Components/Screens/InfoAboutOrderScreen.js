import { Entypo, Feather, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/InfoAboutOrderStyle';

function InfoAboutOrderScreen() {
    const navigate = useNavigation();

    return (
        <View style={styles.background}>
            <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                <SimpleLineIcons style={{ left: -70 }} name="arrow-left" size={18} color="#412300" />
                <Text style={styles.title}>Информация о заказе</Text>
            </TouchableOpacity>
            <Text style={styles.contentTitle}>Данные о грузе</Text>
            <View style={{ paddingHorizontal: 24 }}>
                <View style={styles.boxesContainer}>
                    <View style={styles.box}>
                        <Text style={styles.boxInfo}>Кол-во: 12</Text>
                    </View>
                    <View style={styles.box}>
                        <Feather name="box" style={{ marginLeft: 4 }} size={16} color="#412300" />
                        <Text style={[styles.boxInfo, { marginLeft: 6 }]}>12м3</Text>
                    </View>
                    <View style={styles.box}>
                        <Entypo name="ruler" size={16} color="#000" />
                        <Text style={[styles.boxInfo, { marginLeft: 6 }]}>12см в.</Text>
                        <Text style={[styles.boxInfo, { marginLeft: 6 }]}>12см ш.</Text>
                        <Text style={[styles.boxInfo, { marginLeft: 6 }]}>12см д.</Text>
                    </View>
                </View>

            </View>
            <StatusBar translucent={true} backgroundColor="transparent" />
        </View>
    );
};

export default InfoAboutOrderScreen;
