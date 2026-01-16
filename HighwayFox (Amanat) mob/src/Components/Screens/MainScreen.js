import { AntDesign, FontAwesome, FontAwesome5, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Image, Platform, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../styles/MainScreen/MainScreenStyles';
import { getUserInfo } from '../../userStorage';
import { formatDateRange } from '../../utils/formatDateRange';
import AnimationMarker from '../ui/markers/AnimationMarker';
import AssumeDriver from '../ui/modals/AssumeDriver';
import FinishModal from '../ui/modals/FinishModal';
import MessageModal from '../ui/modals/MessageModal';
import PhotoReport from '../ui/modals/PhotoReport';
import WebViewModal from '../ui/modals/WebViewModal';
import ClientRoute from '../ui/routes/ClientRoute';
import DriverRoute from '../ui/routes/DriverRoute';
import CancelButton from '../ux/cancelOrders';
import LeftMenu from '../ux/LeftMenu';
import UnloadButton from '../ux/UnloadButton';
import WaitingPayments from '../ui/modals/WaitingPayments';

function MainScreen() {
    const [isOpenLeftMenu, setIsOpenLeftMenu] = useState(false);
    const [isOpenWriteReview, setOpenWriteReview] = useState(false);

    const [userData, setUserData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const navigation = useNavigation();
    const [address, setAddress] = useState();
    const [totalOrders, setTotalOrders] = useState(0);
    const [state, setState] = useState({
        pickUpCords: {
            longitude: 76.9286,
            latitude: 43.2567,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421
        },
        dropLocationCords: {
            longitude: 76.9286,
            latitude: 43.2256,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421
        }
    });

    const [isDriving, setIsDriving] = useState(false);
    const [isSearching, setIsSearching] = useState(false);
    const [activeOrder, setActiveOrder] = useState([]);
    const [isPhotoReportSended, setPhotoReportSended] = useState(false);
    const [isSendedReport, setIsSenderReport] = useState(false);
    const [isFinish, setIsFinish] = useState(false);
    const [isFinishMessage, setIsFinishMessage] = useState(false);
    const [orderId, setOrderId] = useState();
    const [isWaitingPayments, setIsWaitingPayments] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [url, setUrl] = useState();
    const [isOpenWebView, setIsOpenWebView] = useState(false);
    const [photoReportId, setPhotoReportId] = useState();

    // --- FIX: контроль разрешений и подписки на геолокацию
    // 'pending' | 'granted' | 'denied'
    const [locationPermission, setLocationPermission] = useState('pending');
    const locationSub = useRef(null);
    const isMounted = useRef(true);

    const isFetchingPayment = useRef(false);
    const processedPaymentOrders = useRef(new Set());
    const insets = useSafeAreaInsets();

    const toggleOpenLeftMenu = () => setIsOpenLeftMenu(!isOpenLeftMenu);

    useEffect(() => {
        isMounted.current = true;

        // 1) Проверяем существующее разрешение
        (async () => {
            try {
                const perm = await Location.getForegroundPermissionsAsync();
                if (!isMounted.current) return;

                if (perm.status === 'granted') {
                    setLocationPermission('granted');
                    startLocationWatch(); // запускаем после разрешения
                } else {
                    // Сразу спрашиваем 1-й раз при входе
                    const req = await Location.requestForegroundPermissionsAsync();
                    if (!isMounted.current) return;

                    if (req.status === 'granted') {
                        setLocationPermission('granted');
                        startLocationWatch();
                    } else {
                        setLocationPermission('denied'); // покажем заглушку, НИЧЕГО не трогаем из Location
                    }
                }
            } catch (e) {
                // если что-то пошло не так — перестрахуемся заглушкой
                setLocationPermission('denied');
            }
        })();

        // 2) Пуллим userInfo
        const interval = setInterval(fetchUserInfo, 5000);

        return () => {
            isMounted.current = false;
            clearInterval(interval);
            stopLocationWatch();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Поиск драйвера таймер
    useEffect(() => {
        let interval = null;
        if (isSearching) {
            interval = setInterval(() => {
                setSeconds(prev => {
                    if (prev < 59) return prev + 1;
                    setMinutes(m => m + 1);
                    return 0;
                });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isSearching]);

    const resetTimer = () => {
        setMinutes(0);
        setSeconds(0);
    };

    useFocusEffect(useCallback(() => {
        if (userData) {
            userData.typeOfAccount === 'Driver'
                ? fetchActivityOrderDriver(userData.userId)
                : fetchActivityOrderClient(userData.userId);
        }
    }, [userData]));

    const fetchUserInfo = async () => {
        try {
            const userInfo = await getUserInfo();
            if (!userInfo) return;
            setUserData(userInfo);
            if (userInfo.typeOfAccount === 'Driver') {
                fetchDriverInfo(userInfo.userId);
                await fetchActivityOrderDriver(userInfo.userId);
            } else {
                fetchActivityOrderClient(userInfo.userId);
            }
        } catch (e) {
            console.error('Error getting user info:', e);
        }
    };

    const fetchDriverInfo = (id) => {
        fetch(`https://amanat-global.garcom.kz/api-getDriver/${id}`)
            .then(res => res.json())
            .then(data => fetchTotalOrderCount(data.driver.typeOfVehicle))
            .catch(e => console.error('Ошибка при загрузке данных о продуктах:', e));
    };

    const fetchActivityOrderClient = async (id) => {
        try {
            const res = await fetch(`https://amanat-global.garcom.kz/api-getActivityOrderClient/${id}`);
            const data = await res.json();

            if (data.order.length === 0) return;

            const order = data.order[0];

            if (order.status === 'Searching') {
                setIsSearching(true);
                setIsDriving(false);
            } else {
                setIsSearching(false);
                setIsDriving(true);

                setActiveOrder(data.order);

                if (order.isAcceptPhotoReport !== 1) {
                    if (order.photoReportId != null) {
                        setPhotoReportId(order.photoReportId);
                        setPhotoReportSended(true);
                    } else {
                        setPhotoReportId(null);
                        setPhotoReportSended(false);
                    }
                }

                if (order.status === 'Разгружено') {
                    setOrderId(order.orderId);
                }

                if (order.isPayed === 0 && !processedPaymentOrders.current.has(order.orderId)) {
                    processedPaymentOrders.current.add(order.orderId);
                    fetchPayment(order.orderId, order.driverId, id);
                }
            }
        } catch (e) {
            console.error("Ошибка в fetchActivityOrderClient:", e);
        }
    };

    const fetchActivityOrderDriver = async (id) => {
        try {
            const res = await fetch(`https://amanat-global.garcom.kz/api-getActivityOrderDriver/${id}`);
            const data = await res.json();

            if (data.order.length === 0) {
                setActiveOrder([]);
                setIsDriving(false);
                setIsSearching(false);
                setIsWaitingPayments(false);
                setIsFinish(false);
                setIsFinishMessage(false);
                setPhotoReportSended(false);
                setIsSenderReport(false);
                return;
            }

            const order = data.order[0];
            setActiveOrder(data.order);
            setIsDriving(true);

            if (order.status === 'Завершено') {
                setIsFinishMessage(true);
            } else {
                setIsFinishMessage(false);
            }

            setIsWaitingPayments(order.isPayed === 0);

            const update = {
                clientId: order.clientId,
                driverId: order.driverId,
                latitude: state.pickUpCords.latitude,
                longitude: state.pickUpCords.longitude,
            };

            await fetch('https://amanat-global.garcom.kz/api-updateDriverPosition', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(update),
            });

        } catch (_) {}
    };


    const fetchPayment = async (order_id, driver_id, user_id) => {
        if (isFetchingPayment.current || url) return;
        isFetchingPayment.current = true;
        try {
            const res = await fetch('https://amanat-global.garcom.kz/api-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    order_id, driver_id, client_id: user_id
                })
            });
            const json = await res.json();
            if (json.success) {
                setUrl(json.redirect_url);
                setIsOpenWebView(true);
            } else {
                setUrl(null);
            }
        } catch (e) {
            console.warn("fetch payment: ", e);
        } finally {
            isFetchingPayment.current = false;
        }
    };

    const fetchTotalOrderCount = (type) => {
        fetch(`https://amanat-global.garcom.kz/api-orders/count?typeOfVehicle=${type}`)
            .then(res => res.json())
            .then(data => setTotalOrders(data.totalCount))
            .catch(() => { });
    };

    // --- FIX: безопасный запуск/остановка слежения за локацией
    const startLocationWatch = async () => {
        try {
            // Стартуем загрузчик только когда реально начинаем слежение
            setIsLoading(true);

            // страховка от двойных подписок
            if (locationSub.current) {
                locationSub.current.remove();
                locationSub.current = null;
            }

            locationSub.current = await Location.watchPositionAsync(
                { distanceInterval: 100, accuracy: Location.Accuracy.High },
                async (location) => {
                    if (!isMounted.current) return;
                    if (!location?.coords) return;

                    const coords = {
                        latitude: location.coords.latitude,
                        longitude: location.coords.longitude,
                        latitudeDelta: 0.0922,
                        longitudeDelta: 0.0421
                    };

                    setState(prev => ({ ...prev, pickUpCords: coords }));

                    try {
                        const addr = await Location.reverseGeocodeAsync({ latitude: coords.latitude, longitude: coords.longitude });
                        const formatted = addr?.[0]
                            ? `${addr[0].street}, ${addr[0].streetNumber}, ${addr[0].city}`
                            : undefined;
                        setAddress(formatted);
                    } catch (_) { /* молчим */ }

                    // как только получили первую валидную локацию — снимаем лоадер
                    setIsLoading(false);
                }
            );
        } catch (e) {
            // если что-то пошло не так — не крашимся
            console.error('Error tracking user location:', e);
            setIsLoading(false);
        }
    };

    const stopLocationWatch = () => {
        try {
            if (locationSub.current) {
                locationSub.current.remove();
                locationSub.current = null;
            }
        } catch (_) { }
    };

    // Повторный запрос разрешения с заглушки
    const requestPermissionAgain = async () => {
        try {
            const res = await Location.requestForegroundPermissionsAsync();
            if (res.status === 'granted') {
                setLocationPermission('granted');
                startLocationWatch();
            } else {
                setLocationPermission('denied');
            }
        } catch (_) {
            setLocationPermission('denied');
        }
    };

    const startUnload = () => {
        navigation.navigate('Report', {
            clientId: activeOrder[0].clientId,
            driverId: activeOrder[0].driverId,
            showMessage: () => setIsSenderReport(true)
        });
    };

    const cancelSeaching = () => {
        setIsSearching(false);
        resetTimer();
    };

    const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    // --- РЕНДЕР ПРИОРИТЕТОВ ---
    // 1) Если user отказал — ПЕРВОЙ показываем заглушку (вообще без location-вызовов)
    if (locationPermission === 'denied') {
        return (
            <View style={{ flex: 1, backgroundColor: '#FFF', paddingHorizontal: 24, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 24, fontWeight: '600', color: '#412300', textAlign: 'center' }}>
                    Для работы приложения требуется доступ к вашей геолокации
                </Text>
                <Text style={{ marginTop: 12, fontSize: 16, color: '#6b6b6b', textAlign: 'center' }}>
                    Мы используем местоположение, чтобы показывать доступные заказы поблизости, прокладывать маршрут и обновлять позицию водителя.
                </Text>
                <TouchableOpacity
                    onPress={requestPermissionAgain}
                    style={{ marginTop: 24, backgroundColor: '#FF8800', paddingHorizontal: 20, paddingVertical: 14, borderRadius: 12 }}
                >
                    <Text style={{ color: '#FFF', fontSize: 16, fontWeight: '600' }}>Выдать доступ</Text>
                </TouchableOpacity>
                <StatusBar style='dark' />
            </View>
        );
    }

    // 2) Если уже дали разрешение и идет первичная загрузка — показываем штатный лоадер
    if (locationPermission === 'granted' && isLoading) {
        return (
            <View style={{ flex: 1, width: '100%', height: '100%', backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size='large' color='#FF8800' />
                <Text style={{ marginTop: 10, fontSize: 18, color: '#412300', fontWeight: '300' }}>Это может занять немного времени</Text>
                <StatusBar style='dark' />
            </View>
        );
    }

    // 3) Иначе — обычный экран
    return (
        <View>
            <View>
                <LinearGradient
                    colors={
                        Platform.OS === 'ios'
                            ? ['rgba(255,255,255,1)', 'rgba(255,255,255,0.0)']
                            : ['rgba(255,255,255,1)', 'transparent']
                    }
                    style={styles.navbar}
                >
                    <TouchableOpacity style={styles.menuIconContainer} onPress={toggleOpenLeftMenu}>
                        <Ionicons name="menu" size={32} color="#412300" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Главная</Text>
                </LinearGradient>

                <MapView rotateEnabled={true} style={{ width: '100%', height: '100%', overflow: 'visible' }} initialRegion={state.pickUpCords}>
                    {userData && (
                        <>
                            {userData.typeOfAccount === 'Client' && (
                                <>
                                    {isSearching ? (
                                        <AnimationMarker coordinate={state.pickUpCords} />
                                    ) : (
                                        <>
                                            {!isDriving ? (
                                                <Marker
                                                    coordinate={state.pickUpCords}
                                                    anchor={{ x: 0.5, y: 0.5 }}
                                                    image={require('../../images/icons/clientMarker.png')}
                                                />
                                            ) : (
                                                <ClientRoute activeOrder={activeOrder} />
                                            )}
                                        </>
                                    )}
                                </>
                            )}
                            {userData.typeOfAccount === 'Driver' && (
                                <>
                                    {!isDriving ? (
                                        <Marker
                                            coordinate={state.pickUpCords}
                                            anchor={{ x: 0.5, y: 0.5 }}
                                        >
                                            <View style={{ width: 35, height: 35, borderRadius: 100, backgroundColor: 'rgba(46, 151, 89, 0.1)', justifyContent: 'center', alignItems: 'center' }}>
                                                <View style={{ width: 35, height: 35, borderRadius: 100, backgroundColor: '#FF8800', borderWidth: 2, borderColor: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
                                                    <MaterialIcons name="navigation" size={14} color="#FFF" />
                                                </View>
                                            </View>
                                        </Marker>
                                    ) : (
                                        <DriverRoute coordinate={state.pickUpCords} activeOrder={activeOrder} />
                                    )}
                                </>
                            )}
                        </>
                    )}
                </MapView>

                <View style={[styles.bottomMenu, { paddingBottom: insets.bottom + 24 }]}>
                    {userData && (
                        <>
                            {userData.typeOfAccount === 'Client' && (<>
                                {!isSearching ? (<>
                                    {!isDriving ? (<>
                                        <View style={styles.locationContainer}>
                                            <View style={styles.location}>
                                                <FontAwesome name="map-marker" size={32} color="#412300" />
                                                <Text style={styles.address}>{address}</Text>
                                            </View>
                                            <MaterialCommunityIcons name="navigation-variant" size={32} color="#412300" />
                                        </View>
                                        <TouchableOpacity onPress={() => navigation.navigate('Category', { searching: setIsSearching })} style={styles.createOrderButton}>
                                            <Text style={styles.buttonText}>Создать заказ</Text>
                                        </TouchableOpacity>
                                    </>) :
                                        (<>
                                            {activeOrder.length !== 0 && (
                                                <>
                                                    <View style={{ flexDirection: 'row', display: 'flex' }}>
                                                        <Image style={{ width: 100, height: 100, borderRadius: 24 }} source={{ uri: `https://amanat-global.garcom.kz/api-photoUsers/${activeOrder[0].photoDriver}` }} />
                                                        <View style={{ marginLeft: 10 }}>
                                                            <Text style={{ fontSize: 20, fontWeight: '500' }}>{activeOrder[0].nameDriver}</Text>
                                                            <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center', marginTop: 10 }}>
                                                                <FontAwesome name="star" size={24} color="#FFC123" />
                                                                <Text style={{ fontSize: 20, fontWeight: '400', marginLeft: 6 }}>0.0</Text>
                                                            </View>
                                                            <Text style={{ fontSize: 16, fontWeight: '400', marginTop: 10 }}>{activeOrder[0].status}</Text>
                                                        </View>
                                                    </View>
                                                    <View style={styles.addressContainer}>
                                                        <View style={[styles.location, { borderBottomWidth: 0.5, paddingBottom: 10, borderBottomColor: '#dfdee7' }]}>
                                                            <View style={{ width: 40, height: 40, borderRadius: 100, backgroundColor: '#FF8800', justifyContent: 'center', alignItems: 'center' }}>
                                                                <FontAwesome5 name="box" size={16} color="#FFF" />
                                                            </View>
                                                            <Text style={[styles.address, { marginLeft: 10 }]}>{activeOrder[0].fromAddress}</Text>
                                                        </View>
                                                        <View style={[styles.location, { marginTop: 10 }]}>
                                                            <View style={{ width: 40, height: 40, borderRadius: 100, backgroundColor: '#FF8800', justifyContent: 'center', alignItems: 'center' }}>
                                                                <Ionicons name="flag" size={20} color="#FFF" />
                                                            </View>
                                                            <Text style={[styles.address, { marginLeft: 10 }]}>{activeOrder[0].toAddress}</Text>
                                                        </View>
                                                    </View>
                                                    {activeOrder[0].status === 'Разгружено' ? (
                                                        <>
                                                            <TouchableOpacity onPress={() => setIsFinish(true)} style={styles.createOrderButton}>
                                                                <Text style={styles.buttonText}>Подтвердить разгрузку</Text>
                                                            </TouchableOpacity>
                                                            <TouchableOpacity onPress={() => navigation.navigate('Help')}>
                                                                <Text style={styles.uncorrectData}>Заказ не выполнен</Text>
                                                            </TouchableOpacity>
                                                        </>
                                                    ) : (
                                                        <CancelButton activeOrder={activeOrder} cleanActivityOrders={() => setActiveOrder([])} clean={() => { setActiveOrder([]); setIsDriving(false), setIsSearching(false) }} />
                                                    )}
                                                </>
                                            )}
                                        </>)}
                                </>)
                                    : (<>
                                        <View style={{ width: '100%', padding: 0, justifyContent: 'center', alignItems: 'center' }}>
                                            <Text style={{ fontSize: 20, fontWeight: '500', color: '#412300' }}>Поиск водителя</Text>
                                            <Text style={{ fontSize: 20, fontWeight: '500', color: '#aba9b9' }}>{formattedTime}</Text>
                                        </View>
                                        <TouchableOpacity onPress={() => cancelSeaching()} style={styles.createOrderButton}>
                                            <Text style={styles.buttonText}>Отменить</Text>
                                        </TouchableOpacity>
                                    </>)}
                            </>)}

                            {userData.typeOfAccount === 'Driver' && (<>
                                {!isDriving ? (<>
                                    <View style={styles.locationContainer}>
                                        <View style={styles.location}>
                                            <FontAwesome name="map-marker" size={32} color="#412300" />
                                            <Text style={styles.address}>{address}</Text>
                                        </View>
                                        <MaterialCommunityIcons name="navigation-variant" size={32} color="#412300" />
                                    </View>
                                    {totalOrders === 0 ? (
                                        <TouchableOpacity disabled onPress={() => navigation.navigate('Orders', { driverInfo: driverInfo })} style={[styles.createOrderButton, { opacity: 0.5 }]}>
                                            <Text style={styles.buttonText}>Нет доступных заявок</Text>
                                        </TouchableOpacity>
                                    ) : (
                                        <TouchableOpacity onPress={() => navigation.navigate('Orders', { driverLongitude: state.pickUpCords.longitude, driverLatitude: state.pickUpCords.latitude })} style={styles.createOrderButton}>
                                            <Text style={styles.buttonText}>Заявок доступно ({totalOrders})</Text>
                                        </TouchableOpacity>
                                    )}
                                </>) : (<>
                                    <View style={styles.timeContainer}>
                                        <Text style={styles.titleLoad}>{activeOrder[0].status}</Text>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex', marginTop: 6 }}>
                                            <View style={{ backgroundColor: '#FF8800', width: 25, height: 25, borderRadius: 100, justifyContent: 'center', alignItems: 'center' }}>
                                                <AntDesign name="clockcircleo" size={20} color="#FFF" />
                                            </View>
                                            <Text style={styles.timeDate}>{formatDateRange(activeOrder[0].datetimeLoading, activeOrder[0].datetimeUnloading)}</Text>
                                        </View>
                                    </View>
                                    <View style={[styles.locationContainer, { borderRadius: 100, backgroundColor: '#FFF', width: '100%', padding: 14, shadowColor: "#000", shadowOffset: { width: 0, height: 2, }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5, }]}>
                                        {activeOrder[0].status === 'В пути к месту разгрузки' || activeOrder[0].status === 'Разгружено' ? (
                                            <View style={styles.location}>
                                                <View style={{ width: 40, height: 40, borderRadius: 100, backgroundColor: '#FF8800', justifyContent: 'center', alignItems: 'center' }}>
                                                    <Ionicons name="flag" size={20} color="#FFF" />
                                                </View>
                                                <Text style={[styles.address, { marginLeft: 10 }]}>{activeOrder[0].toAddress}</Text>
                                            </View>
                                        ) : (
                                            <View style={styles.location}>
                                                <View style={{ width: 40, height: 40, borderRadius: 100, backgroundColor: '#FF8800', justifyContent: 'center', alignItems: 'center' }}>
                                                    <FontAwesome5 name="box" size={16} color="#FFF" />
                                                </View>
                                                <Text style={[styles.address, { marginLeft: 10 }]}>{activeOrder[0].fromAddress}</Text>
                                            </View>
                                        )}
                                        <MaterialCommunityIcons name="navigation-variant" size={32} color="#412300" />
                                    </View>
                                    {activeOrder[0].status === 'В пути к месту разгрузки' || activeOrder[0].status === 'Разгружено' ? (
                                        <>
                                            <UnloadButton activeOrder={activeOrder} />
                                        </>
                                    ) : (
                                        <>
                                            <TouchableOpacity onPress={startUnload} style={styles.createOrderButton}>
                                                <Text style={styles.buttonText}>Начать погрузку</Text>
                                            </TouchableOpacity>
                                        </>
                                    )}
                                </>)
                                }
                            </>)}
                        </>
                    )}
                </View>
            </View>

            {isOpenLeftMenu && <LeftMenu onClose={toggleOpenLeftMenu} />}
            {isOpenWriteReview && <AssumeDriver />}
            {isPhotoReportSended && <PhotoReport photoReport={photoReportId} clientId={activeOrder[0].clientId} driverId={activeOrder[0].driverId} onClose={() => setPhotoReportSended(false)} />}
            {isSendedReport && <MessageModal onClose={() => setIsSenderReport(false)} title='Вы отправили отчёт на погрузку' />}
            {isFinishMessage && <MessageModal onClose={() => setIsFinishMessage(false)} title='Клиент подтвердил разгрузку' />}
            {isFinish && (
                <FinishModal
                    offSearching={() => setIsSearching(false)}
                    offDriving={() => setIsDriving(false)}
                    cleanOrder={() => setActiveOrder([])}
                    orderId={orderId}
                    onClose={() => setIsFinish(false)}
                    photoDriver={`https://amanat-global.garcom.kz/api-photoUsers/${activeOrder[0].photoDriver}`}
                    clientId={activeOrder[0].clientId}
                    driverId={activeOrder[0].driverId}
                />
            )}
            {isWaitingPayments && <WaitingPayments onClose={() => setIsWaitingPayments(false)} />}
            {isOpenWebView && url && (
            <WebViewModal
                url={url}
                modalVisible={isOpenWebView}
                onClose={() => setIsOpenWebView(false)}
                type='payment'
                />
            )}

            <StatusBar style='dark' />
        </View>
    );
};

export default MainScreen;
