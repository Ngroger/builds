import createStyles from '../../styles/ReviewStyle';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Text, TouchableOpacity, Image, View } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

function Review({ data }) {
    const { colors } = useTheme();
    const styles = createStyles(colors);
    return (
        <View style={styles.review}>
            <View style={styles.reviewHeader}>
                <View style={{ flexDirection: 'row', display: 'flex', aligndatas: 'center' }}>
                    <Image source={{ uri: `https://synqar.kz/api/user/profileImage/${data.photo}` }} style={styles.reviewImage}/>
                    <View style={{ marginLeft: 6 }}>
                        <Text style={styles.fullname}>{data.fullname}</Text>
                        <Text style={styles.date}>{new Date(data.date).toLocaleDateString()}</Text>
                    </View>
                </View>
                <View style={{ flexDirection: 'row', display: 'flex', aligndatas: 'center' }}>
                    <FontAwesome name="star" size={24} color="#0F3DF3" />
                    <Text style={styles.rate}>{data.rate.toFixed(1)}</Text>
                </View>
            </View>
            <Text style={styles.reviewDescription}>{data.content}</Text>
        </View>
    )
};

export default Review;