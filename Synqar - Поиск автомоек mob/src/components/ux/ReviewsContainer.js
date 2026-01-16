import createStyles from '../../styles/CarWashScreenStyle';
import { useNavigation } from '@react-navigation/native';
import { Text, TouchableOpacity, View } from 'react-native';
import Review from './Review';
import { useTheme } from '../../theme/ThemeProvider';

function ReviewsContainer({ reviews, openModal, title, washId }) {
    const navigation = useNavigation();
    const { colors } = useTheme();
    const styles = createStyles(colors);

    return (
        <>
            { reviews.items.length > 0 ? (
                <View style={{ marginVertical: 6 }}>
                    <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', display: 'flex', justifyContent: 'space-between' }}>
                        <Text style={styles.infoTitle}>Отзывы</Text>
                        <TouchableOpacity onPress={() => navigation.navigate("ReviewsScreen", { title: title, reviews: reviews, washId: washId })}>
                            <Text style={[styles.infoTitle, { opacity: 0.5, fontSize: 16 }]}>Смотреть все</Text>
                        </TouchableOpacity>
                    </View>
                    { reviews.items.map((item, index) => (
                        <Review data={item} key={index}/>
                    )) }
                </View>
            ) : (
                <View style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: 6, width: '100%', marginBottom: 24 }}>
                    <Text style={{ fontSize: 20, color: colors.text, fontFamily: 'ManporeSemibold' }}>Нет отзывов</Text>
                    <Text style={{ fontSize: 16, color: colors.text, fontFamily: 'Manpore', textAlign: 'center', width: '80%', marginVertical: 6 }}>Будьте первым, кто оставит отзыв о данном товаре. Поделитесь своим мнением и помогите другим пользователям сделать выбор!</Text>
                    <TouchableOpacity onPress={openModal}  style={[styles.button, { borderRadius: 12, padding: 12 }]}>
                        <Text style={styles.buttonText}>Оставить отзыв</Text>
                    </TouchableOpacity>
                </View>
            ) }
        </>
    )
};

export default ReviewsContainer;