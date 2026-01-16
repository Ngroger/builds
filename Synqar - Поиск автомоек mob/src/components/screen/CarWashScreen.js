import { AntDesign, Feather, FontAwesome, FontAwesome6, Ionicons, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { useContext, useEffect, useState } from 'react';
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Swiper from 'react-native-swiper';
import { RouteContext } from '../../context/RouteContext';
import darkMapStyle from '../../json/darkMapStyle.json';
import UserStorage from '../../store/UserStorage';
import createStyles from '../../styles/CarWashScreenStyle';
import { useTheme } from '../../theme/ThemeProvider';
import ReviewsContainer from '../ux/ReviewsContainer';
import AboutOwner from '../ux/modals/AboutOwner';
import InfoModal from '../ux/modals/InfoModal';
import WarningNotification from '../ux/modals/WarningNotification';
import WriteReview from '../ux/modals/WriteReview';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Location from 'expo-location';

function CarWashScreen() {
    const {
        selectedAd,
        setSelectedAd,
        toggleRoute,
        myCoordinates,
        fetchAddress,
        setIsOpenModal,
        fetchOSRMRoute,
        setMyCoordinates
    } = useContext(RouteContext);

    const navigation = useNavigation();
    const [isOpenAboutOwner, setIsOpenAboutOwner] = useState(false);
    const route = useRoute();
    const { data } = route.params;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isOpenModalReview, setIsOpenModalReview] = useState(false);
    const { dark, colors } = useTheme();
    const styles = createStyles(colors);
    const [isFavorite, setIsFavorite] = useState(null);
    const [isShowWarning, setIsShowWarning] = useState(false);
    const [isOpenSale, setIsOpenSale] = useState(() => Object.keys(data.sales).length > 0);
    const [isLoad, setIsLoad] = useState(false);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        fetchIsFavorite();
    }, [isFavorite]);

    const fetchIsFavorite = async () => {
        try {
            const userId = await UserStorage.getUserId();
            if (userId) {
                const response = await fetch(`https://synqar.kz/api/user/isFavourite/${userId}/${data.info.washId}`);

                const responseJson = await response.json();

                if (responseJson.success) {
                    setIsFavorite(responseJson.isFavourite);
                }
            }
        } catch (error) {
            console.log("fetch isFavorite error: ", error);
        }
    };

    const toggleChangeFavorite = async () => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            setIsShowWarning(false);
            try {
                const endpoint = isFavorite ? 'deleteFavourite' : 'addFavourite';
                console.log(`https://synqar.kz/api/user/${endpoint}/${userId}/${data.info.washId}`);
                const response = await fetch(`https://synqar.kz/api/user/${endpoint}/${userId}/${data.info.washId}`);

                const responseJson = await response.json();

                if (responseJson.success) {
                    setIsFavorite(!isFavorite);
                }

            } catch (error) {
                console.log("add favorite error: ", error)
            }
        } else {
            setIsShowWarning(true);
        }
    };

    const copy = (url) => {
        Clipboard.setString(url);
        Alert.alert('Сообщение', 'Ссылка скопирована в буфер обмена!');
    };

    const goToRoute = async _ => {
        try {
            setIsLoad(true);
            setSelectedAd(data);

            // Получаем координаты
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') throw new Error("Permission denied");

            let location = await Location.getCurrentPositionAsync({});
            const myLat = location.coords.latitude;
            const myLon = location.coords.longitude;

            // Строим маршрут напрямую без ожидания selectedAd
            await fetchOSRMRoute(
                myLat,
                myLon,
                data.location.latitude,
                data.location.longitude
            );

            // Обновляем координаты и другие состояния
            setMyCoordinates({ latitude: myLat, longitude: myLon });
            toggleRoute();
            setIsOpenModal(true);
            navigation.navigate("Главная");
        } catch (error) {
            console.log('Route Error:', error);
        } finally {
            setIsLoad(false);
        }
    };

    function applyDiscount(services, sales) {
        return services.map(service => {
            const discount = sales.find(sale => sale.service === service.title);
            if (discount) {
                const discountedPrice = service.price - (service.price * discount.percent / 100);
                return {
                    ...service,
                    price: discountedPrice, // Округляем до 2 знаков после запятой
                    oldPrice: service.price, // Сохраняем старую цену
                    hasDiscount: true // Добавляем флаг, что скидка была применена
                };
            }
            return {
                ...service,
                hasDiscount: false // Если скидки нет, возвращаем сервис без изменений
            };
        });
    };

    // Получаем обновленные данные
    const updatedServices = applyDiscount(data.services, data.sales);

    return (
        <View style={styles.background}>
            <View style={[styles.header, { paddingTop: insets.top }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonHeader}>
                    <SimpleLineIcons name='arrow-left' color='rgba(16, 16, 16, 1)' size={24} />
                </TouchableOpacity>
                <Text style={styles.title}>{data.info.title}</Text>
                <TouchableOpacity onPress={() => toggleChangeFavorite()} style={styles.buttonHeader}>
                    <AntDesign name={isFavorite ? 'heart' : 'hearto'} color={isFavorite ? "#0F3DF3" : '#161616'} size={24} />
                </TouchableOpacity>
            </View>
            <View style={{ height: '45%', width: '100%' }}>
                <Swiper
                    activeDotStyle={{ backgroundColor: '#FFF', width: 14 }}
                    dotStyle={{ backgroundColor: colors.thinText }}
                    paginationStyle={{ paddingBottom: 12 }}
                    style={styles.wrapper}
                    loop={false}
                    onIndexChanged={(index) => setCurrentIndex(index)}
                >
                    {data.previews.map((item, index) => (
                        <View key={index} style={styles.slide}>
                            <Image source={{ uri: `https://synqar.kz/api/washes/previewImage/${item}` }} style={styles.image} />
                        </View>
                    ))}
                </Swiper>
                <View style={styles.sliderCounter}>
                    <Text style={styles.sliderCount}>{currentIndex + 1}/{data.previews.length}</Text>
                </View>
            </View>
            <View style={styles.container}>
                <ScrollView>
                    <View style={{ padding: 16, paddingBottom: 100 }}>
                        <View style={styles.containerHeader}>
                            <View style={{ width: '100%', flexDirection: 'row', display: 'flex', borderBottomWidth: 1, borderBottomColor: colors.thinText }}>
                                <View style={{ padding: 12, flex: 1 }}>
                                    <Text style={styles.washTitle}>{data.info.title}</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex', marginTop: 2 }}>
                                        <FontAwesome name="map-marker" size={24} color="#0F3DF3" />
                                        <Text style={styles.address}>{data.location.address}</Text>
                                    </View>
                                </View>
                                <View style={{ padding: 12, borderLeftWidth: 1, borderLeftColor: colors.thinText, alignItems: 'center', justifyContent: 'center' }}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex', marginTop: 2 }}>
                                        <FontAwesome name="star" size={24} color="#0F3DF3" />
                                        <Text style={styles.rate}>{data.reviews.totalRate}</Text>
                                    </View>
                                    <Text style={styles.totalComments}>({data.reviews.totalReviews})</Text>
                                </View>
                            </View>
                            <View style={{ width: '100%', flexDirection: 'row', display: 'flex' }}>
                                <View style={{ padding: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                                        <Text style={styles.price}>
                                            {data.contactInfo.minPrice}
                                            <FontAwesome6 name="tenge-sign" size={14} color="#0F3DF3" />
                                            - {data.contactInfo.maxPrice}
                                            <FontAwesome6 name="tenge-sign" size={14} color="#0F3DF3" />
                                        </Text>
                                        <Text style={styles.check}>Средний чек</Text>
                                    </View>
                                    <TouchableOpacity onPress={() => copy(data.contactInfo.qrCodeUrl)} style={[styles.buttonLink, { backgroundColor: colors.card }]}>
                                        <Feather name="link-2" size={18} color={colors.thinText} />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                        <View style={{ marginVertical: 6 }}>
                            <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', display: 'flex', justifyContent: 'space-between' }}>
                                <Text style={styles.infoTitle}>Услуги</Text>
                            </View>
                            {updatedServices.map((item, index) => (
                                <View key={index} style={styles.service}>
                                    <Text style={styles.serviceTitle}>{item.title}</Text>
                                    <Text style={styles.servicePrice}>
                                        от{' '}
                                        {item.hasDiscount ? (
                                            <>
                                                <Text>{item.price} тг{' '}</Text>
                                                <Text style={{ textDecorationLine: 'line-through', color: colors.thinText, marginRight: 6 }}>
                                                    {item.oldPrice} тг
                                                </Text>
                                            </>
                                        ) : (
                                            <Text>{item.price} тг</Text>
                                        )}
                                    </Text>
                                </View>
                            ))}
                        </View>
                        <View style={{ marginVertical: 6 }}>
                            <Text style={styles.infoTitle}>Местоположение</Text>
                            <MapView
                                customMapStyle={dark ? darkMapStyle : []}
                                style={styles.map}
                                initialRegion={{
                                    latitude: data.location.latitude ? parseFloat(data.location.latitude) : 43.238949,
                                    longitude: data.location.longitude ? parseFloat(data.location.longitude) : 76.889709,
                                    latitudeDelta: 0.3,
                                    longitudeDelta: 0.3,
                                }}
                            >
                                {data.location.latitude && data.location.longitude && (
                                    <Marker
                                        coordinate={{
                                            latitude: parseFloat(data.location.latitude),
                                            longitude: parseFloat(data.location.longitude),
                                        }}
                                    >
                                        <View style={styles.marker}>
                                            <View style={styles.dot} />
                                        </View>
                                    </Marker>
                                )}
                            </MapView>
                            <Text style={styles.address}>{data.location.address}</Text>
                        </View>
                        <View style={{ marginVertical: 6 }}>
                            <Text style={styles.infoTitle}>Доп.информация</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', display: 'flex', marginTop: 8 }}>
                                <Text style={styles.infoText}>Владелец</Text>
                                <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                                    <Text style={[styles.infoText, { color: colors.thinText }]}>{data.contactInfo.owner_name}</Text>
                                    <TouchableOpacity onPress={() => setIsOpenAboutOwner(true)} style={{ marginLeft: 6 }}>
                                        <Ionicons name="information-circle-outline" size={20} color={colors.thinText} />
                                    </TouchableOpacity>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', display: 'flex', marginTop: 8 }}>
                                <Text style={styles.infoText}>Время работы</Text>
                                <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                                    <Text style={[styles.infoText, { color: colors.thinText }]}>
                                        {new Date(data.contactInfo.time_work_from).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                                        {new Date(data.contactInfo.time_work_to).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </Text>
                                    <View style={{ marginLeft: 6, backgroundColor: '#3AFF71', width: 6, height: 6, borderRadius: 100 }} />
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', display: 'flex', marginTop: 8 }}>
                                <Text style={styles.infoText}>Контактный номер</Text>
                                <Text style={[styles.infoText, { color: colors.thinText }]}>{data.contactInfo.contact_phone}</Text>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', display: 'flex', marginTop: 8 }}>
                                <Text style={styles.infoText}>Способ оплаты</Text>
                                <Text style={[styles.infoText, { color: colors.thinText, width: '65%', textAlign: 'right' }]}>{data.contactInfo.payment_methods}</Text>
                            </View>
                        </View>
                        <ReviewsContainer
                            reviews={data.reviews}
                            openModal={() => setIsOpenModalReview(true)}
                            title={data.info.title}
                            washId={data.info.washId}
                        />
                        <TouchableOpacity 
                            disabled={isLoad}
                            onPress={() => goToRoute()} 
                            style={styles.button}
                        >
                            <Text style={styles.buttonText}>
                                { isLoad ? 'Маршрутизация...' : 'Проложить маршрут' }
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>

            {isOpenAboutOwner && <AboutOwner info={data.contactInfo} onClose={() => setIsOpenAboutOwner(false)} />}
            <WriteReview
                modalVisible={isOpenModalReview}
                onClose={() => setIsOpenModalReview(false)}
                washId={data.info.washId}
            />
            {isShowWarning &&
                <WarningNotification
                    onClose={() => setIsShowWarning(false)}
                    title="Предупреждение"
                    description="Для того, чтоб добавить автомойку в избранное, нужно авторизоваться"
                />
            }
            {isOpenSale &&
                <InfoModal
                    title={data.sales[0].title}
                    description={data.sales[0].description}
                    onClose={() => setIsOpenSale(false)}
                />
            }
        </View>
    )
};

export default CarWashScreen;

{/* {data.previews.map((item, index) => (
                        <View key={index} style={styles.slide}>
                            <Image source={{ uri: `https://synqar.kz/api/washes/previewImage/${item}` }} style={styles.image} />
                        </View>
                    ))} */}