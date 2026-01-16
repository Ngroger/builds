import { Ionicons, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useMemo, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View, SafeAreaView, Platform } from 'react-native';
import UserStorage from '../../store/UserStorage';
import createStyles from '../../styles/ReviewsScreenStyle';
import { useTheme } from '../../theme/ThemeProvider';
import WarningNotification from '../ux/modals/WarningNotification';
import WriteReview from '../ux/modals/WriteReview';
import Review from '../ux/Review';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function ReviewsScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { title, reviews, washId } = route.params;
    const [isOpenModal, setIsOpenModal] = useState(false);
    const { colors, dark } = useTheme();
    const styles = createStyles(colors);
    const [isShowWarning, setIsShowWarning] = useState(false);
    const insets = useSafeAreaInsets();

    // Вычисляем количество отзывов для каждого рейтинга
    const reviewCounts = useMemo(() => {
        const counts = [0, 0, 0, 0, 0];
        reviews.items.forEach(review => {
            if (review.rate >= 1 && review.rate <= 5) {
                counts[5 - review.rate]++;
            }
        });
        return counts;
    }, [reviews.items]);

    const renderItem = ({ item }) => (
        <Review data={item} />
    );

    const openWriteReviewModal = async () => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            setIsShowWarning(false);
            setIsOpenModal(true);
        } else {
            setIsShowWarning(true);
        }
    }

    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Отзывы</Text>
                    <Text style={styles.subtitle}>{title}</Text>
                </View>
            </View>
            <View style={styles.container}>
                <View style={styles.rateContainer}>
                    <View style={styles.rateHeader}>
                        <Text style={styles.totalRate}>
                            {reviews.totalRate}/
                            <Text style={{ fontSize: 16 }}>5</Text>
                        </Text>
                        <Text style={{ fontSize: 16, color: colors.text, fontFamily: 'Manpore', opacity: 0.5 }}>{reviews.totalReviews} (отзывов)</Text>
                    </View>
                    <View style={styles.starContainer}>
                        {[1, 2, 3, 4, 5].map((item, index) => (
                            <TouchableOpacity onPress={() => handleChangeData("rate", item)} key={index}>
                                <Ionicons
                                    name="star"
                                    style={index > 0 && { marginLeft: 4 }}
                                    size={24}
                                    color={reviews.totalRate >= item ? "#0F3DF3" : colors.thinText}
                                />
                            </TouchableOpacity>
                        ))}
                    </View>
                    {[5, 4, 3, 2, 1].map((item, index) => (
                        <View key={index} style={styles.graphContainer}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                                {[1, 2, 3, 4, 5].map((star, indexStar) => (
                                    <Ionicons
                                        key={index * 10 + indexStar}
                                        style={indexStar > 0 && { marginLeft: 4 }}
                                        name="star"
                                        size={18}
                                        color={indexStar < item ? "#0F3DF3" : colors.thinText}
                                    />
                                ))}
                            </View>
                            <View style={styles.graph}>
                                <View style={[styles.line, { width: `${(reviewCounts[5 - item] / reviews.totalReviews) * 100}%` }]} />
                            </View>
                            <Text style={{ fontSize: 18, color: colors.thinText, fontFamily: 'Manpore' }}>{reviewCounts[5 - item]}</Text>
                        </View>
                    ))}
                </View>
                <FlatList
                    style={{ marginTop: 6 }}
                    data={reviews.items}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingBottom: 120 }}
                />
            </View>
            <View style={[styles.buttonContainer, { marginBottom: insets.bottom }]}>
                <TouchableOpacity onPress={openWriteReviewModal} style={styles.button}>
                    <Text style={styles.buttonText}>Оставить отзыв</Text>
                </TouchableOpacity>
            </View>

            <WriteReview
                modalVisible={isOpenModal}
                onClose={() => setIsOpenModal(false)}
                washId={washId}
            />
            {isShowWarning &&
                <WarningNotification
                    onClose={() => setIsShowWarning(false)}
                    title="Предупреждение"
                    description="Для того, чтоб оставить отзыв нужно авторизоваться"
                />
            }
            <StatusBar style={dark ? 'light' : 'dark'}/>
        </SafeAreaView>
    )
};

export default ReviewsScreen;
