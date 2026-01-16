import { AntDesign, Entypo, Feather, FontAwesome5, Octicons, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { FlatList, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/OrderScreenStyle';
import { getUserInfo } from '../../userStorage';

function OrdersScreen() {
    const [orders, setOrders] = useState([]);
    const navigate = useNavigation();
    const [userData, setUserData] = useState(null);
    const [cargo, setCargo] = useState([]);
    const route = useRoute();
    const { driverLongitude, driverLatitude } = route.params;
    const [driverInfo, setDriverInfo] = useState(null);
    const [isFilterByDistance, setIsFilterByDistance] = useState(false);

    useEffect(() => {
        fetchUserInfo();
    }, []);

    // Остальной код без изменений

    // Функция сравнения для сортировки заказов по расстоянию
    const compareByDistance = (a, b) => {
        const distanceA = calculateDistance(a.fromLatitude, a.fromLongitude, driverLatitude, driverLongitude);
        const distanceB = calculateDistance(b.fromLatitude, b.fromLongitude, driverLatitude, driverLongitude);
        return distanceA - distanceB;
    };

    // Отсортированный массив заказов
    const sortedOrders = [...orders].sort(compareByDistance);

    const fetchUserInfo = async () => {
        try {
            const userInfo = await getUserInfo();
            if (userInfo) {
                setUserData(userInfo); // Обновляем состояние userData данными из UserStorage
                fetch(`https://amanat-global.garcom.kz/api-getDriver/${userInfo.userId}`)
                    .then((response) => response.json())
                    .then((data) => {
                        setDriverInfo(data.driver);
                        console.log(`https://amanat-global.garcom.kz/api-getOrders?typeOfVehicle=${data.driver.typeOfVehicle}`);
                        fetch(`https://amanat-global.garcom.kz/api-getOrders?typeOfVehicle=${data.driver.typeOfVehicle}`)
                            .then((response) => response.json())
                            .then((data) => {
                                setOrders(data.orders);
                                fetch(`https://amanat-global.garcom.kz/api-getCargo`)
                                    .then((response) => response.json())
                                    .then((data) => {
                                        setCargo(data);
                                        console.log('cargo: ', data);
                                        console.log('cargo state', cargo);
                                    })
                                    .catch((error) => {
                                        console.error('Ошибка при загрузке данных о продуктах:', error);
                                    });
                            })
                            .catch((error) => {
                                console.error('Ошибка при загрузке данных о продуктах:', error);
                            });
                    })
                    .catch((error) => {
                        console.error('Ошибка при загрузке данных о продуктах:', error);
                    });
            }
        } catch (error) {
            console.error('Error getting user info:', error);
        }
    };

    function calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const dLat = deg2rad(lat2 - lat1);
        const dLon = deg2rad(lon2 - lon1);
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c * 1000;
        return distance.toFixed(2);
    }

    function deg2rad(deg) {
        return deg * (Math.PI / 180);
    }

    const acceptOrder = async (order) => {
        const data = {
            clientId: order.clientId,
            driverId: userData.userId,
            toAddress: order.toAddress,
            fromAddress: order.fromAddress,
            nameDriver: `${userData.fullname} ${userData.surname}`,
            photoDriver: userData.photo,
            driverLongitude: driverLongitude,
            driverLatitude: driverLatitude,
            fromLongitude: order.fromLongitude,
            fromLatitude: order.fromLatitude,
            toLongitude: order.toLongitude,
            toLatitude: order.toLatitude,
            datetimeLoading: order.datetimeLoading,
            datetimeUnloading: order.datetimeUnloading,
            orderId: order.id
        };

        try {
            const response = await fetch('https://amanat-global.garcom.kz/api-addActivityOrder', {
                method: 'POST',
                body: JSON.stringify(data), // Преобразование объекта в JSON
                headers: {
                    'Content-Type': 'application/json' // Установка заголовка Content-Type для указания типа данных
                }
            });

            const responseData = await response.json();

            if (responseData.success) {
                navigate.navigate('Main');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    }

    // Компонент элемента списка
    const OrderItem = ({ order }) => {
        const userLatitude = driverLatitude;
        const userLongitude = driverLongitude;
        const distance = calculateDistance(order.fromLatitude, order.fromLongitude, userLatitude, userLongitude);
        const [isExpanded, setIsExpanded] = useState(false);

        return (
            <View style={styles.order}>
                <View style={styles.orderNavbar}>
                    <Text style={styles.orderDate}>{order.date}</Text>
                </View>
                <View style={styles.orderContainer}>
                    <View style={styles.addressContainer}>
                        <View style={styles.icon}>
                            <FontAwesome5 name="box" size={20} color="#FFF" />
                        </View>
                        <Text style={[styles.address, { width: 200 }]}>{order.toAddress}</Text>
                    </View>
                    <View style={styles.timeContainer}>
                        <View style={styles.icon}>
                            <AntDesign name="clock-circle" size={20} color="#FFF" />
                        </View>
                        <Text style={styles.time}>Начало погрузки - {order.datetimeLoading}</Text>
                    </View>
                    <View style={styles.categories}>
                        <View style={styles.category}>
                            <Text style={styles.categoryText}>{distance} м</Text>
                        </View>
                        <View style={styles.category}>
                            <Text style={styles.categoryText}>{order.category}</Text>
                        </View>
                        <View style={styles.category}>
                            <Text style={styles.categoryText}>{order.isConsolidation ? 'Консолидация' : 'Нет консолидации'}</Text>
                        </View>
                    </View>
                    <Text style={{ fontSize: 18, fontWeight: '300', color: '#412300', marginTop: 10 }}>Дополнительная информация: </Text>
                    {isExpanded && (
                        <View style={styles.categories}>
                            {cargo.map((item, index) => {
                                return (
                                    <View key={index}>
                                        {item.orderId === order.id && (
                                            <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center', width: '100%', flexWrap: 'wrap', paddingVertical: 4 }}>
                                                <View style={[styles.category, { flexDirection: 'row', display: 'flex', alignItems: 'center', marginTop: 0 }]}>
                                                    <Text style={styles.categoryText}>{item.countOfBox}</Text>
                                                    <Feather name="box" style={{ marginLeft: 6 }} size={16} color="#000" />
                                                    <Text style={[styles.categoryText, { marginLeft: 6 }]}>{item.volumOfBox}</Text>
                                                </View>
                                                <View style={[styles.category, { flexDirection: 'row', display: 'flex', alignItems: 'center', marginTop: 0 }]}>
                                                    <Entypo name="ruler" style={{ marginLeft: 6 }} size={16} color="#000" />
                                                    <Text style={[styles.categoryText, { marginLeft: 6 }]}>{item.long}см д.</Text>
                                                    <Text style={[styles.categoryText, { marginLeft: 6 }]}>{item.width}см ш.</Text>
                                                    <Text style={[styles.categoryText, { marginLeft: 6 }]}>{item.height}см в.</Text>
                                                </View>
                                            </View>
                                        )}
                                    </View>
                                )
                            })}
                        </View>
                    )}
                    <TouchableOpacity onPress={() => acceptOrder(order)} style={styles.createOrderButton}>
                        <Text style={styles.buttonText}>Принять заказ</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)} style={{ padding: 16 }}>
                        <Text style={{ textAlign: 'center', fontSize: 18, fontWeight: '300', color: '#FF8800' }}>
                            {isExpanded ? 'Скрыть дополнительную информацию' : 'Дополнительная информацию'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <View>
            <View style={styles.background}>
                <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                    <SimpleLineIcons style={styles.menuIconContainer} name="arrow-left" size={18} color="#412300" />
                    <Text style={styles.title}>Доступные заказы</Text>
                </TouchableOpacity>
                <View style={{ width: '100%', paddingHorizontal: 24, paddingVertical: 10 }}>
                    <TouchableOpacity onPress={() => setIsFilterByDistance(!isFilterByDistance)} style={styles.filterButton}>
                        <Octicons style={{ transform: [{ rotate: '90deg' }] }} name="arrow-switch" size={20} color="#412300" />
                        <Text style={styles.filterText}>Сначала близкие</Text>
                    </TouchableOpacity>
                </View>
                {orders.length === 0 ? (
                    <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ fontSize: 24, color: '#412300' }}>Нет доступных заявок</Text>
                    </View>
                ) : (
                    <>
                        <FlatList
                            style={{ paddingHorizontal: 24 }}
                            data={isFilterByDistance ? sortedOrders : orders}
                            renderItem={({ item }) => <OrderItem order={item} />}
                            keyExtractor={(item, index) => index.toString()}
                        />
                    </>
                )}
            </View>
            <StatusBar />
        </View>
    )
};

export default OrdersScreen;