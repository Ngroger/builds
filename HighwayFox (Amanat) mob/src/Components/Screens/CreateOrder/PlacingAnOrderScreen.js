import { Feather, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, BackHandler, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/PlacingAnOrderScreenStyle';
import CountOfWorkers from '../../ui/accordions/CountOfWorkers';
import Material from '../../ui/accordions/Material';
import TypeOfVehicleOrder from '../../ui/accordions/TypeOfVehicleOrder';
import Calculator from '../../ui/modals/Calculator';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getUserInfo } from '../../../userStorage';
import AddressFields from '../../ux/addressFields';
import DateTimeFields from '../../ux/DateTimeFields';

function PlacingAnOrderScreen() {
    const navigate = useNavigation();
    const route = useRoute();
    const { category, searching } = route.params;
    const [userData, setUserData] = useState(null);

    const [from, onChangeFrom] = useState();
    const [longitudeFrom, setLongitudeFrom] = useState();
    const [latitudeFrom, setLatitudeFrom] = useState();

    const [to, onChangeTo] = useState();
    const [longitudeTo, setLongitudeTo] = useState();
    const [latitudeTo, setLatitudeTo] = useState();

    const [typeOfVehicle, setTypeOfVehicle] = useState();
    const [material, setMaterial] = useState();

    const [weight, onChangeWeight] = useState();

    const [isFragileCargo, setIsFragileCargo] = useState(false);
    const [isFridge, setIsFridge] = useState(false);
    const [isConsolidation, setIsConsolidation] = useState(false);
    const [countOfWorkersOnLoading, setCountWorkersOnLoading] = useState();
    const [countOfWorkersOnUnloading, setCountWorkersUnloading] = useState();
    const [isOpenCalculator, setOpenCalculator] = useState(false);
    const [tabs, setTabs] = useState([]);

    const [loadDate, setLoadDate] = useState(new Date());
    const [loadTime, setLoadTime] = useState(new Date());

    const [unloadDate, setUnloadDate] = useState(new Date());
    const [unloadTime, setUnloadTime] = useState(new Date());

    const [cost, setCost] = useState();
    const [isShowCost, setIsShowCost] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const [isErrorMessage, setIsErrorMessage] = useState(false);
    const insets = useSafeAreaInsets();

    const toggleOpenCalculator = _ => {
        setOpenCalculator(!isOpenCalculator);
    }

    const toggleSetCountWorkersOnLoading = (count) => {
        setCountWorkersOnLoading(count);
    }

    const toggleSetCountWorkersUnloading = (count) => {
        setCountWorkersUnloading(count);
    }

    const toggleSetTypeOfVehicle = (vehicle) => {
        setTypeOfVehicle(vehicle);
    }

    const toggleSetMaterial = (material) => {
        setMaterial(material)
    }

    useEffect(() => {
        setIsLoading(true);
        setInterval(() => {
            fetchUserInfo();

            setIsLoading(false);
        }, 1000)

    }, []);

    useEffect(() => {
        const backAction = () => {
            Alert.alert(
                'Предупреждение',
                'Если вы выйдете, то все данные не сохранятся. Вы уверены, что хотите выйти?',
                [
                    { text: 'Отмена', onPress: () => null, style: 'cancel' },
                    { text: 'Да', onPress: () => navigate.goBack() }
                ]
            );
            return true; // Возвращаем true, чтобы предотвратить стандартное действие назад (например, выход из приложения)
        };

        const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

        return () => backHandler.remove();
    }, []);


    useEffect(() => {
        if (from !== null && to !== null && typeOfVehicle !== null) {
            countCost();
        }
    }, [cost, from, to, typeOfVehicle, isFragileCargo, isConsolidation, isFridge]);

    const fetchUserInfo = async () => {
        try {
            const userInfo = await getUserInfo();
            if (userInfo) {
                setUserData(userInfo);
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

    const getOptimalTariff = async (typeOfVehicle) => {
        try {
            const response = await fetch(`https://amanat-global.garcom.kz/api-optimal_tariff?typeOfVehicle=${typeOfVehicle}`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Ошибка:', error);
            return null;
        }
    }

    const countCost = async () => {
        if (!latitudeFrom || !longitudeFrom || !latitudeTo || !longitudeTo) {
            setCost("Не определено");
            return;
        }

        const distanceInMeters = calculateDistance(latitudeFrom, longitudeFrom, latitudeTo, longitudeTo);
        console.log("distanceInMeters: ", distanceInMeters);
        const distanceInKilometers = distanceInMeters / 1000;

        let typeOfVehicleApproximate = '';

        switch (typeOfVehicle) {
            case 'Газель крытая':
            case 'Газель':
            case 'Автовоз':
            case 'Манипулятор':
            case 'Спецтехника':
                typeOfVehicleApproximate = typeOfVehicle;
                break;
            case 'До 3,5 тонн крытый кузов':
            case 'До 3,5 тонн открытый кузов':
                typeOfVehicleApproximate = 'до 3х тонн';
                break;
            case '5-тонник крытый кузов':
            case '5-тонник открытый кузов':
                typeOfVehicleApproximate = 'до 5ти тонн';
                break;
            case '10-тонник крытый кузов':
            case '10-тонник открытый кузов':
                typeOfVehicleApproximate = 'до 10ти тонн';
                break;
            case '20-тонник крытый кузов':
            case '20-тонник открытый кузов':
                typeOfVehicleApproximate = 'до 18ти тонн';
                break;
            default:
                return;
        }

        const tariffData = await getOptimalTariff(typeOfVehicleApproximate);
        if (!tariffData) {
            console.error('Не удалось получить данные о тарифе');
            setCost("Не определено");
            return;
        }

        let { tariff_per_km, vat, income_for_company } = tariffData;

        tariff_per_km = parseFloat(tariff_per_km);
        vat = parseFloat(vat);
        income_for_company = parseFloat(income_for_company);

        if (isNaN(tariff_per_km) || isNaN(vat) || isNaN(income_for_company)) {
            setCost("Не определено");
            return;
        }

        let totalPrice = distanceInKilometers * tariff_per_km;
        totalPrice += totalPrice * (vat / 100);
        totalPrice += income_for_company;

        const fragileCargoCoefficient = isFragileCargo ? 1.2 : 1;
        const fridgeCoefficient = isFridge ? 1.2 : 1;

        totalPrice *= fragileCargoCoefficient * fridgeCoefficient;

        // Минимальная цена за заказ
        const MIN_ORDER_COST = 5000;
        // Максимальная цена для коротких расстояний
        const MAX_PRICE_PER_10KM = 10000;

        if (distanceInKilometers < 10 && totalPrice > MAX_PRICE_PER_10KM) {
            totalPrice = MAX_PRICE_PER_10KM;
        }

        totalPrice = Math.max(totalPrice, MIN_ORDER_COST);
        const totalPriceRounded = Math.round(totalPrice);

        setCost(isNaN(totalPriceRounded) ? "Не определено" : totalPriceRounded);
        setIsShowCost(true);
    };



    const createOrder = async () => {
        if (!category || !from || !to || !weight || !loadDate || !unloadDate || !typeOfVehicle || !material || !countOfWorkersOnLoading || !countOfWorkersOnUnloading || isNaN(countOfWorkersOnLoading) || from.trim() === '' || to.trim() === '' || !weight || tabs.length == 0) {
            setIsErrorMessage(true);
        } else {
            setIsErrorMessage(false);
            try {
                const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

                // Получение текущей даты и времени
                const currentDate = new Date();
                const day = currentDate.getDate();
                const monthIndex = currentDate.getMonth();
                const month = months[monthIndex];
                const hours = currentDate.getHours();
                const minutes = currentDate.getMinutes();

                // Форматирование времени
                const formattedTime = `${hours}:${minutes < 10 ? '0' : ''}${minutes}`;

                // Создание строки с датой
                const date = `${day} ${month}, ${formattedTime}`;

                const data = {
                    category,
                    from,
                    to,
                    weight,
                    loadingDateTime: `${loadDate.toLocaleDateString()}, ${loadTime.toLocaleTimeString()}`,
                    unloadingDateTime: `${unloadDate.toLocaleDateString()}, ${unloadTime.toLocaleTimeString()}`,
                    typeOfVehicle,
                    material,
                    isFragileCargo,
                    isFridge,
                    isConsolidation,
                    countOfWorkersOnLoading,
                    countOfWorkersOnUnloading,
                    date,
                    tabs,
                    longitudeTo,
                    latitudeTo,
                    longitudeFrom,
                    latitudeFrom,
                    "clientId": userData.userId,
                    cost
                };

                const response = await fetch('https://amanat-global.garcom.kz/api-createOrder', {
                    method: 'POST',
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                });

                if (response.ok) {
                    searching(true);
                    navigate.navigate('Main');
                }

                // Остальной код обработки ответа
            } catch (error) {
                console.error('Error:', error);
                // Обработка ошибок
            }
        }
    };

    return (
        <View>
            {isLoading && (
                <View style={{ width: '100%', height: '100%', backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size='large' color='#FF8800' />
                    <Text style={{ marginTop: 10, fontSize: 18, color: '#412300', fontWeight: '300' }}>Это может занять немного времени</Text>
                </View>
            )}
            {!isLoading && (
                <>
                    <View style={styles.background}>
                        <TouchableOpacity style={styles.navbar} onPress={() => navigate.goBack()}>
                            <SimpleLineIcons style={{ position: 'absolute', left: '5%' }} name="arrow-left" size={18} color="#412300" />
                            <Text style={styles.title}>Оформление заказа</Text>
                        </TouchableOpacity>
                        <ScrollView keyboardShouldPersistTaps="handled">
                            <Text style={styles.subtitle}>Произвольная доставка</Text>

                            <AddressFields setLongitudeFrom={setLongitudeFrom} setLatitudeFrom={setLatitudeFrom} setLongitudeTo={setLongitudeTo} setLatitudeTo={setLatitudeTo} to={to} from={from} onChangeTo={onChangeTo} onChangeFrom={onChangeFrom} />

                            <DateTimeFields setLoadDate={setLoadDate} setLoadTime={setLoadTime} setUnloadDate={setUnloadDate} setUnloadTime={setUnloadTime} loadDate={loadDate} loadTime={loadTime} unloadDate={unloadDate} unloadTime={unloadTime} />

                            <View style={{ paddingHorizontal: 24 }}>
                                <CountOfWorkers select={toggleSetCountWorkersOnLoading} count={countOfWorkersOnLoading} title='Количество человек на погрузке' />
                                <CountOfWorkers select={toggleSetCountWorkersUnloading} count={countOfWorkersOnUnloading} title='Количество грузчиков на разгрузке' />
                            </View>

                            <View style={{ paddingHorizontal: 24 }}>
                                <Material select={toggleSetMaterial} count={material} />
                                <TypeOfVehicleOrder select={toggleSetTypeOfVehicle} vehicle={typeOfVehicle} />
                                <View style={[styles.fieldsContainer, { borderRadius: 1000, alignItems: 'center', justifyContent: 'space-between', flexDirection: 'row', display: 'flex' }]}>
                                    <TextInput value={weight} onChangeText={onChangeWeight} style={[styles.input, { fontSize: 18 }]} placeholder='Вес груза (кг)*' placeholderTextColor='#ABA9B9' />
                                </View>
                                <TouchableOpacity onPress={toggleOpenCalculator} style={[styles.button, { marginTop: 16 }]}>
                                    <Text style={styles.buttonText}>Калькулятор коробок</Text>
                                </TouchableOpacity>
                                <View style={styles.checkContainer}>
                                    <Text style={styles.checkTitle}>Хрупкий груз</Text>
                                    <TouchableOpacity onPress={() => setIsFragileCargo(!isFragileCargo)} style={isFragileCargo ? styles.activeCheckbox : styles.checkbox}>
                                        {isFragileCargo && <Feather name="check" size={20} color="#FFF" />}
                                    </TouchableOpacity>
                                </View>
                                <View style={styles.checkContainer}>
                                    <Text style={styles.checkTitle}>Нужна холодильная камера</Text>
                                    <TouchableOpacity onPress={() => setIsFridge(!isFridge)} style={isFridge ? styles.activeCheckbox : styles.checkbox}>
                                        {isFridge && <Feather name="check" size={20} color="#FFF" />}
                                    </TouchableOpacity>
                                </View>
                                <View style={styles.checkContainer}>
                                    <Text style={styles.checkTitle}>Консолидация груза</Text>
                                    <TouchableOpacity onPress={() => setIsConsolidation(!isConsolidation)} style={isConsolidation ? styles.activeCheckbox : styles.checkbox}>
                                        {isConsolidation && <Feather name="check" size={20} color="#FFF" />}
                                    </TouchableOpacity>
                                </View>
                            </View>
                            {isShowCost && (
                                <View style={styles.costContainer}>
                                    <Text style={styles.costTitle}>Стоимость</Text>
                                    <Text style={styles.cost}>{cost} тг</Text>
                                </View>
                            )}
                            <View style={{ paddingHorizontal: 24, marginBottom: insets.bottom }}>
                                {isErrorMessage && <Text style={{ textAlign: 'center', fontSize: 20, color: '#FF0000', fontWeight: '300', marginBottom: 10 }}>Все поля обязательны к заполнению</Text>}
                                <TouchableOpacity onPress={createOrder} style={styles.button}>
                                    <Text style={styles.buttonText}>Заказать</Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>
                    {isOpenCalculator && <Calculator tabs={tabs} onClose={toggleOpenCalculator} setTabs={setTabs} />}
                </>
            )}
        </View>
    )
};

export default PlacingAnOrderScreen;