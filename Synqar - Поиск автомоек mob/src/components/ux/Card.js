import { AntDesign, FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useContext, useEffect, useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { RouteContext } from '../../context/RouteContext';
import UserStorage from '../../store/UserStorage';
import createStyles from '../../styles/WashesListScreenStyle';
import { useTheme } from '../../theme/ThemeProvider';
import * as Location from 'expo-location';

function Card({ data, removeFavourite, screen, openWarning, closeWarnig }) {

    const {
        setSelectedAd,
        toggleRoute,
        setIsOpenModal,
        fetchOSRMRoute,
        setMyCoordinates
    } = useContext(RouteContext);

    const navigation = useNavigation();
    const { info, location, previews, contactInfo } = data;
    const [isFavorite, setIsFavorite] = useState(null);
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [isLoad, setIsLoad] = useState(false);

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
    }

    const toggleChangeFavorite = async () => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            closeWarnig();
            try {
                const endpoint = isFavorite ? 'deleteFavourite' : 'addFavourite';
                console.log(`https://synqar.kz/api/user/${endpoint}/${userId}/${data.info.washId}`);
                const response = await fetch(`https://synqar.kz/api/user/${endpoint}/${userId}/${data.info.washId}`);

                const responseJson = await response.json();

                if (responseJson.success) {
                    setIsFavorite(!isFavorite);
                    if (isFavorite || screen === 'Favourite') {
                        removeFavourite(data.info.washId);
                    }
                }

            } catch (error) {
                console.log("add favorite error: ", error)
            }
        } else {
            openWarning();
        }
    };

    const route = async () => {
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


    const goToCarWashScreen = _ => {
        navigation.navigate("CarWash", { data: data })
    }

    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <View style={styles.imageHeader}>
                    <View style={styles.rateContainer}>
                        <FontAwesome name="star" size={24} color="#0F3DF3" />
                        <Text style={styles.rate}>{data.reviews.totalRate}</Text>
                    </View>
                    <TouchableOpacity onPress={() => toggleChangeFavorite()} style={styles.rateContainer}>
                        <AntDesign name={isFavorite ? "heart" : "hearto"} size={24} color={isFavorite ? "#0F3DF3" : colors.text} />
                    </TouchableOpacity>
                </View>
                <Image source={{ uri: `https://synqar.kz/api/washes/previewImage/${previews[0]}` }} style={styles.previewImage} />
            </View>
            <View style={styles.info}>
                <Text style={styles.cardTitle}>{info.title}</Text>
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
                    <Text style={[styles.cardTitle, { marginLeft: 6, fontFamily: 'Manpore' }]}>{location.address}</Text>
                </View>
            </View>
            <View style={styles.info}>
                <TouchableOpacity onPress={() => goToCarWashScreen()} style={styles.button}>
                    <Text style={[styles.buttonText, { color: colors.text }]}>Подробнее</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    disabled={isLoad}
                    onPress={() => route()} 
                    style={[styles.button, { backgroundColor: '#0F3DF3', opacity: isLoad ? 0.5 : 1 }]}
                >
                    <Text style={styles.buttonText}>
                        { isLoad ? 'Маршрутизация...' : 'Маршрут' }
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
};

export default Card;