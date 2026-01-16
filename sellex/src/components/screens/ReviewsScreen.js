import { Entypo, Foundation, MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUnauth } from '../../context/UnauthProvider';
import { getUserData } from '../../store/userDataManager';
import styles from '../../styles/ReviewsScreenStyles';
import ImagePreview from '../ux/popup/ImagePreview';
import WriteReview from '../ux/popup/WriteReview';

const API = 'https://aqtas.garcom.kz/api';

export default function ReviewsScreen({ route }) {
    const navigation = useNavigation();
    const { product, id } = route.params;
    const [isShowImagePreview, setShowImagePreview] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isShowWriteReview, setShowWriteReview] = useState(false);

    const [likes, setLikes] = useState({}); // { [reviewId]: 'like' | 'dislike' }
    const [activeCategory, setActiveCategory] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [reviewsData, setReviews] = useState([]);

    const { openModal } = useUnauth();
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();

    const categories = [
        { id: 1, name: t('reviews-screen.positive-rate'), value: '5' }, // оставляю твой маппинг
        { id: 2, name: t('reviews-screen.negative-rate'), value: '1' },
        { id: 3, name: '5 ★', value: '5' },
        { id: 4, name: '4 ★', value: '4' },
        { id: 5, name: '3 ★', value: '3' },
        { id: 6, name: '2 ★', value: '2' },
        { id: 7, name: '1 ★', value: '1' }
    ];

    // ===== Helpers =====
    const likesKeyForUser = async () => {
        const u = await getUserData();
        const userId = u?.userId ? String(u.userId) : 'guest';
        return `reviews_likes_${userId}`; // персистим подсветку для юзера
    };

    const loadLikesFromStorage = async () => {
        try {
            const key = await likesKeyForUser();
            const raw = await AsyncStorage.getItem(key);
            if (raw) setLikes(JSON.parse(raw));
            else setLikes({});
        } catch (e) {
            // похуй, просто без подсветки
        }
    };

    const saveLikesToStorage = async (next) => {
        try {
            const key = await likesKeyForUser();
            await AsyncStorage.setItem(key, JSON.stringify(next));
        } catch { }
    };

    const fetchAllReviews = async () => {
        setIsLoading(true);
        try {
            const resp = await fetch(`${API}/products/${id}/reviews`);
            const data = await resp.json();
            setReviews(Array.isArray(data) ? data : []);
        } catch (e) {
            // лог
        } finally {
            setIsLoading(false);
        }
    };

    const fetchFilteredReviews = async (stars) => {
        setIsLoading(true);
        try {
            const resp = await fetch(`${API}/products/${id}/reviews/${stars}`);
            const data = await resp.json();
            setReviews(Array.isArray(data) ? data : []);
        } catch (e) {
            // лог
        } finally {
            setIsLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            // при заходе: тянем отзывы и локальную подсветку
            fetchAllReviews();
            loadLikesFromStorage();
        }, [id])
    );

    // ===== Derived =====
    const totalRating = reviewsData.reduce((s, r) => s + (Number(r.stars) || 0), 0);
    const averageRating =
        reviewsData.length > 0 ? (totalRating / reviewsData.length).toFixed(1) : '0.0';

    const starsRender = (countStar) =>
        Array(countStar)
            .fill()
            .map((_, idx) => <Entypo key={idx} name="star" size={20} color="#FFD600" />);

    const starsRatePercentage = (stars) => {
        const total = reviewsData.length || 1;
        const count = reviewsData.filter((r) => Number(r.stars) === Number(stars)).length;
        const pct = (count / total) * 100;
        return pct === 0 ? 2 : pct;
    };

    // ===== UI Handlers =====
    const toggleWriteReview = async () => {
        const userData = await getUserData();
        if (userData) setShowWriteReview((v) => !v);
        else openModal(t('unauth-modal.title'), t('unauth-modal.description-reviews'));
    };

    const toggleShowImagePreview = () => setShowImagePreview((v) => !v);

    const handleImagePreview = (imageUrl) => {
        setSelectedImage(imageUrl);
        toggleShowImagePreview();
    };

    const handleGoBack = () => navigation.goBack();

    const handleCategoryClick = async (categoryId) => {
        if (activeCategory === categoryId) {
            setActiveCategory(null);
            await fetchAllReviews();
            return;
        }
        setActiveCategory(categoryId);
        const stars = categories.find((c) => c.id === categoryId)?.value;
        if (stars) await fetchFilteredReviews(stars);
    };

    // ===== Like/Dislike with optimistic update & persistence =====
    const applyOptimistic = (reviewId, nextState) => {
        // nextState: 'like' | 'dislike' | null (null = сняли реакцию)
        setReviews((prev) =>
            prev.map((r) => {
                if (r.id !== reviewId) return r;
                const prevState = likes[reviewId] || null;

                let like = Number(r.like) || 0;
                let dislike = Number(r.dislike) || 0;

                // снимаем предыдущую реакцию, если была
                if (prevState === 'like') like = Math.max(0, like - 1);
                if (prevState === 'dislike') dislike = Math.max(0, dislike - 1);

                // ставим новую
                if (nextState === 'like') like += 1;
                if (nextState === 'dislike') dislike += 1;

                return { ...r, like, dislike };
            })
        );

        const nextLikes = { ...likes };
        if (nextState) nextLikes[reviewId] = nextState;
        else delete nextLikes[reviewId];
        setLikes(nextLikes);
        saveLikesToStorage(nextLikes);
    };

    const like = async (reviewId) => {
        const current = likes[reviewId] || null;
        const next = current === 'like' ? null : 'like'; // клик по лайку снимает лайк
        applyOptimistic(reviewId, next);

        try {
            if (next === 'like') await axios.post(`${API}/likeReview/${reviewId}`);
            else await axios.post(`${API}/unreactReview/${reviewId}`); // если есть такой эндпоинт; если нет — забей
        } catch {
            // откат если надо — по-хорошему тянуть свежие данные
            fetchAfterError();
        }
    };

    const dislike = async (reviewId) => {
        const current = likes[reviewId] || null;
        const next = current === 'dislike' ? null : 'dislike'; // клик по дизлайку снимает дизлайк
        applyOptimistic(reviewId, next);

        try {
            if (next === 'dislike') await axios.post(`${API}/dislikeReview/${reviewId}`);
            else await axios.post(`${API}/unreactReview/${reviewId}`); // если нет — можно дернуть fetchAllReviews()
        } catch {
            fetchAfterError();
        }
    };

    const fetchAfterError = async () => {
        // на случай ошибок — подтянуть правду с бэка, чтобы не было рассинхрона
        if (activeCategory) {
            const stars = categories.find((c) => c.id === activeCategory)?.value;
            if (stars) await fetchFilteredReviews(stars);
        } else {
            await fetchAllReviews();
        }
        // лайки (подсветка) остаются локальными — это ок, она уже сохранена
    };

    return (
        <View style={{ backgroundColor: '#FFF' }}>
            <View style={{ width: '100%', height: '100%' }}>
                <View style={styles.header}>
                    <TouchableOpacity
                        style={[styles.titleContainer, { marginTop: Platform.OS === 'android' && 36 }]}
                        onPress={handleGoBack}
                    >
                        <MaterialIcons name="arrow-back-ios" size={24} color="black" />
                        <Text style={styles.title}>{t('reviews-screen.title')}</Text>
                    </TouchableOpacity>

                    <View style={styles.categoriesContainer}>
                        <ScrollView style={styles.categories} horizontal>
                            {categories.map((category) => (
                                <TouchableOpacity
                                    key={category.id}
                                    style={activeCategory === category.id ? styles.categoryActive : styles.category}
                                    onPress={() => handleCategoryClick(category.id)}
                                >
                                    <Text
                                        style={
                                            activeCategory === category.id ? styles.categoryTextActive : styles.categoryText
                                        }
                                    >
                                        {category.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                </View>

                <View style={styles.container}>
                    {isLoading && (
                        <View style={styles.noDataContainer}>
                            <Text style={styles.noDataText}>{t('reviews-screen.load')}</Text>
                        </View>
                    )}

                    {!isLoading && (
                        <>
                            {reviewsData.length > 0 ? (
                                <ScrollView style={{ paddingHorizontal: 20 }}>
                                    <View style={styles.reviewsStats}>
                                        <Text style={{ fontFamily: 'Cambria', fontSize: 20 }}>
                                            {reviewsData.length} {t('reviews-screen.marks')}
                                        </Text>
                                        <Text style={{ fontFamily: 'Cambria', marginLeft: 10, fontSize: 20 }}>
                                            {reviewsData.length} {t('reviews-screen.marks')}
                                        </Text>
                                    </View>

                                    <View style={styles.starsContainer}>
                                        <Text style={[styles.title, { fontSize: 36 }]}>{averageRating}/5</Text>
                                        <View style={{ alignItems: 'flex-end', marginTop: 10, right: 20 }}>
                                            {[5, 4, 3, 2, 1].map((star) => (
                                                <View
                                                    key={star}
                                                    style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}
                                                >
                                                    {starsRender(star)}
                                                    <View style={{ width: '50%', marginLeft: 10 }}>
                                                        <View
                                                            style={{
                                                                width: `${starsRatePercentage(star)}%`,
                                                                backgroundColor: '#FFD600',
                                                                height: 3
                                                            }}
                                                        />
                                                    </View>
                                                </View>
                                            ))}
                                        </View>
                                    </View>

                                    {reviewsData.map((review) => (
                                        <View key={review.id}>
                                            <View style={styles.imagesPreview}>
                                                {[1, 2, 3].map((n) => {
                                                    const key = `photoReview${n}`;
                                                    const photo = review[key];
                                                    if (!photo) return null;
                                                    const uri = { uri: `${API}/images/imageReviews/${photo}` };
                                                    return (
                                                        <TouchableOpacity
                                                            key={key}
                                                            onPress={() => handleImagePreview(uri)}
                                                            style={{ marginLeft: 10 }}
                                                        >
                                                            <Image source={uri} style={styles.imageReview} />
                                                        </TouchableOpacity>
                                                    );
                                                })}
                                            </View>

                                            <View style={styles.review}>
                                                <View style={styles.reviewInfo}>
                                                    <View style={{ display: 'flex', flexDirection: 'row' }}>
                                                        <Image
                                                            style={styles.imageReviewer}
                                                            source={{
                                                                uri: `${API}/images/photoUsers/${review.photoReviewer}`
                                                            }}
                                                        />
                                                        <View style={{ marginLeft: 10 }}>
                                                            <Text style={styles.reviwerName}>{review.nameReviewer}</Text>
                                                            <Text style={styles.reviewerDate}>
                                                                {new Date(review.date).toLocaleDateString('ru-RU', {
                                                                    day: 'numeric',
                                                                    month: 'numeric',
                                                                    year: 'numeric',
                                                                    hour: '2-digit',
                                                                    minute: '2-digit'
                                                                })}
                                                            </Text>
                                                        </View>
                                                    </View>

                                                    <View style={{ flexDirection: 'row', display: 'flex' }}>
                                                        {Array(review.stars)
                                                            .fill()
                                                            .map((_, idx) => (
                                                                <Entypo key={idx} name="star" size={20} color="#FFD600" />
                                                            ))}
                                                    </View>
                                                </View>

                                                <Text style={styles.reviewDescription}>{review.description}</Text>

                                                <View style={styles.additionalInfo}>
                                                    <View style={{ display: 'row', flexDirection: 'row' }}>
                                                        <View>
                                                            {review.size && (
                                                                <Text style={styles.firstInfo}>{t('reviews-screen.size')}</Text>
                                                            )}
                                                            {review.color && (
                                                                <Text style={styles.firstInfo}>{t('reviews-screen.color')}</Text>
                                                            )}
                                                        </View>
                                                        <View style={{ left: 10 }}>
                                                            {review.size && (
                                                                <Text style={styles.secondInfo}>{review.size}</Text>
                                                            )}
                                                            {review.color && (
                                                                <Text style={styles.secondInfo}>{review.color}</Text>
                                                            )}
                                                        </View>
                                                    </View>

                                                    <View style={styles.likeContainer}>
                                                        <TouchableOpacity
                                                            onPress={() => dislike(review.id)}
                                                            style={styles.likeCounter}
                                                        >
                                                            <Text style={styles.likeCount}>{review.dislike}</Text>
                                                            <Foundation
                                                                name="dislike"
                                                                size={24}
                                                                color={likes[review.id] === 'dislike' ? '#FB851E' : '#BDBDBD'}
                                                            />
                                                        </TouchableOpacity>

                                                        <TouchableOpacity
                                                            onPress={() => like(review.id)}
                                                            style={[styles.likeCounter, { marginLeft: 10 }]}
                                                        >
                                                            <Text style={styles.likeCount}>{review.like}</Text>
                                                            <Foundation
                                                                name="like"
                                                                size={24}
                                                                color={likes[review.id] === 'like' ? '#FB851E' : '#BDBDBD'}
                                                            />
                                                        </TouchableOpacity>
                                                    </View>
                                                </View>
                                            </View>
                                        </View>
                                    ))}
                                </ScrollView>
                            ) : (
                                <View style={styles.noDataContainer}>
                                    <Text style={styles.noDataText}>{t('reviews-screen.no-reviews')}</Text>
                                </View>
                            )}
                        </>
                    )}

                    <View style={[styles.buttonContainer]}>
                        <TouchableOpacity onPress={toggleWriteReview} style={styles.writeReviewButton}>
                            <Text style={styles.writeReviewButtonText}>
                                {t('reviews-screen.write-review-btn')}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {isShowImagePreview && (
                    <ImagePreview image={selectedImage} onClose={toggleShowImagePreview} />
                )}

                <WriteReview
                    onClose={async () => {
                        setShowWriteReview(false);
                        // после отправки отзыва — подтянем свежие
                        await fetchAllReviews();
                    }}
                    productId={id}
                    product={product}
                    modalVisible={isShowWriteReview}
                />
            </View>
        </View>
    );
}
