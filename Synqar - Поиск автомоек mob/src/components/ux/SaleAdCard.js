import { useNavigation } from "@react-navigation/native"
import { Text, View, TouchableOpacity, Image } from 'react-native';
import createStyles from '../../styles/MyAdsScreenStyle';
import { FontAwesome } from '@expo/vector-icons';
import { useTheme } from "../../theme/ThemeProvider";
import styles from "../../styles/ProfileScreenStyles";

function SaleAdCard({ data }) {
    const navigation = useNavigation();
    const { info, location, previews, contactInfo } = data;
    const { colors } = useTheme();
    const styles = createStyles(colors);

    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: `https://synqar.kz/api/washes/previewImage/${previews[0]}` }} style={styles.previewImage} />
            </View>
            <View style={styles.info}>
                <Text style={[styles.cardTitle, { color: colors.text }]}>{info.title}</Text>
                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                    <Text style={styles.cardTitle}>
                        {new Date(contactInfo.time_work_from).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - 
                        {new Date(contactInfo.time_work_to).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                    <View style={{ backgroundColor: '#3AFF71', width: 6, height: 6, borderRadius: 100, marginLeft: 6 }} />
                </View>
            </View>
            <View style={styles.info}>
                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                    <FontAwesome name="map-marker" size={24} color="#0F3DF3" />
                    <Text style={[styles.cardTitle, { marginLeft: 6 }]}>{location.address}</Text>
                </View>
            </View>
            <View style={styles.info}>
                { info.isSale ? (
                    <TouchableOpacity onPress={() => navigation.navigate("EditSale", { ad: data })} style={[styles.button, { backgroundColor: 'transparent' }]}>
                        <Text style={[styles.buttonText, { color: colors.text }]}>Редактировать</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity onPress={() => navigation.navigate("AddSaleScreen", { ad: data })} style={[styles.button, { backgroundColor: '#0F3DF3' }]}>
                        <Text style={styles.buttonText}>Добавить</Text>
                    </TouchableOpacity>
                ) }
            </View>
        </View>
    )
};

export default SaleAdCard;
