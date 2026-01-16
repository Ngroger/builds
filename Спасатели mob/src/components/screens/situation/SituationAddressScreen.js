import { FontAwesome, Fontisto, MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import blueDarkMap from '../../../json/blueDarkMap';
import { poiFilters } from '../../../json/poiFilters';
import LangStore from '../../../store/LangStore';
import styles from '../../../styles/SituationAddressScreenStyle';
import { useTheme } from '../../../themes/ThemeProvider';
import Navbar from '../../ux/Navbar';
import { moderateScale } from 'react-native-size-matters';

function SituationAddressScreen() {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const { colors, dark } = useTheme();
    const route = useRoute();
    const { category, type } = route.params;
    const [data, setData] = useState({
        address: "",
        longitude: null,
        latitude: null,
        category: category,
        type: type
    });
    const [placeholders, setPlaceholder] = useState([]);
    const [isPlaceholder, setIsPlaceholder] = useState(false);
    const [language, setLanguage] = useState();
    const [markerIconSize, setMarkerIconSize] = useState(24);
    const mapRef = useRef(null);

    useEffect(() => {
        fetchLanguage();
    }, []);

    const fetchLanguage = async () => {
        const lang = LangStore.getLanguage();
        if (lang) {
            setLanguage(lang)
        }
    }

    const fetchAddressSuggestions = async (inputText) => {
        try {
            const lang = await LangStore.getLanguage();
            const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(inputText)}&addressdetails=1&limit=5`;

            const response = await fetch(url, {
                headers: {
                    'Accept-Language': lang,
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
                }
            });

            if (!response.ok) {
                console.error("Error fetching address suggestions: ", response.statusText);
                return [];
            }

            const data = await response.json();

            if (data && data.length > 0) {
                const suggestions = data.map(item => ({
                    address: item.display_name,
                    latitude: item.lat,
                    longitude: item.lon
                }));
                return suggestions;
            }

            return [];
        } catch (error) {
            console.log('Error fetching address suggestions:', error);
            return [];
        }
    };

    const handleChangeInput = (name, value) => {
        setData(prevData => ({
            ...prevData,
            [name]: value
        }))
    };

    const handleChangeAddress = async (text) => {
        console.log("[handleChangeAddress] address: ", text);
        handleChangeInput("address", text);
        setIsPlaceholder(true)
        const suggestions = await fetchAddressSuggestions(text);
        console.log("[handleChangeAddress] suggestions: ", suggestions);
        setPlaceholder(suggestions);
    };

    const selectAddress = (address, long, lat) => {
        handleChangeInput("address", address);
        handleChangeInput("longitude", long);
        handleChangeInput("latitude", lat);
        mapRef.current.animateToRegion({
            latitude: parseFloat(lat),
            longitude: parseFloat(long),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        }, 1000);
        setIsPlaceholder(false)
    }

    const fetchAddress = async () => {
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            let addressResponse = await Location.reverseGeocodeAsync({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            });

            console.log("addressResponse: ", addressResponse);
            const formattedAddress = `${addressResponse[0].street} ${addressResponse[0].name}, ${addressResponse[0].city}`

            handleChangeInput("address", formattedAddress);
            handleChangeInput("latitude", location.coords.latitude);
            handleChangeInput("longitude", location.coords.longitude);
            mapRef.current.animateToRegion({
                latitude: parseFloat(location.coords.latitude),
                longitude: parseFloat(location.coords.longitude),
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            }, 1000);

        } catch (error) {
            if (error.code === 'E_LOCATION_UNAVAILABLE') {
                console.log('Current location is unavailable. Make sure that location services are enabled.');
                Alert.alert("Уведомление", "Пожалуйста, убедитесь, что у вас включена геолокация");
            } else {
                console.log('Error fetching address:', error);
            }
        }
    };

    const handleDragEnd = async (e) => {
        const newLocation = e.nativeEvent.coordinate;
        handleChangeInput("latitude", newLocation.latitude);
        handleChangeInput("longitude", newLocation.longitude);

        try {
            // Выполняем запрос к Google Geocoding API
            const lang = language === 'kz' ? 'kk' : 'ru'
            const apiKey = 'AIzaSyAoeJsYR20gUXEXBtXDM49xoNYByvFAbZg';
            const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${newLocation.latitude},${newLocation.longitude}&key=${apiKey}&language=${lang}`;

            const response = await axios.get(geocodeUrl);

            if (response.data.results.length > 0) {
                const addressComponents = response.data.results[0].address_components;
                let formattedAddress = '';

                // Ищем нужные компоненты адреса
                const street = addressComponents.find(component => component.types.includes('route'));
                const name = addressComponents.find(component => component.types.includes('street_number'));
                const city = addressComponents.find(component => component.types.includes('locality'));

                if (street && name && city) {
                    formattedAddress = `${street.long_name} ${name.long_name}, ${city.long_name}`;
                } else {
                    formattedAddress = response.data.results[0].formatted_address;
                }

                handleChangeInput("address", formattedAddress);
            } else {
                console.log('No address found for these coordinates.');
            }
        } catch (error) {
            console.error('Error fetching address:', error);
        }

        setMarkerIconSize(24); // Возвращаем иконке исходный размер после обработки координат
    };

    const mergedMapStyle = dark ? [...blueDarkMap, ...poiFilters] : poiFilters;

    return (
        <View style={[styles.background, { backgroundColor: colors.background }]}>
            <Navbar title={t("menu-list.urgent-call")} isLogo={false} />
            <View style={styles.container}>
                <View style={[styles.field, { borderBottomColor: colors.text }]}>
                    <Text style={[styles.fieldTitle, { color: colors.text }]}>{t("add-urgent-screen.address-title")}</Text>
                    <View style={styles.fieldContainer}>
                        <View style={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <TextInput placeholderTextColor={colors.thinText} value={data.address} onChangeText={(text) => handleChangeAddress(text)} placeholder={t("add-urgent-screen.address-placeholder")} style={[styles.input, { color: colors.text }]} />
                            <TouchableOpacity>
                                <FontAwesome name="map-marker" size={moderateScale(24)} color="#7D8F9D" />
                            </TouchableOpacity>
                        </View>
                        {data.address && isPlaceholder && (
                            <View>
                                {placeholders.map((item, index) => (
                                    <TouchableOpacity onPress={() => selectAddress(item.address, item.longitude, item.latitude)} key={index}>
                                        <Text style={[styles.input, { color: colors.text }]}>{item.address}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>
                </View>
            </View>
            <View style={styles.mapContainer}>
                <TouchableOpacity onPress={() => fetchAddress()} style={styles.myLocation}>
                    <MaterialIcons name="my-location" size={28} color="rgba(255, 255, 255, 1)" />
                </TouchableOpacity>
                <MapView
                    ref={mapRef}
                    customMapStyle={mergedMapStyle}
                    style={styles.map}
                    initialRegion={{
                        latitude: data.latitude ? parseFloat(data.latitude) : 43.238949,
                        longitude: data.longitude ? parseFloat(data.longitude) : 76.889709,
                        latitudeDelta: 0.3,
                        longitudeDelta: 0.3,
                    }}
                >
                    {data.latitude && data.longitude && (
                        <Marker
                            draggable={true}
                            onDragStart={() => setMarkerIconSize(32)}
                            onDragEnd={handleDragEnd}
                            style={{ position: 'absolute', zIndex: 10000 }}
                            coordinate={{
                                latitude: parseFloat(data.latitude),
                                longitude: parseFloat(data.longitude),
                            }}
                        >
                            <Fontisto name="map-marker-alt" size={markerIconSize} color="#E13737" />
                        </Marker>
                    )}
                </MapView>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity disabled={!data.latitude && !data.longitude} onPress={() => navigation.navigate("AcceptSituation", { data: data })} style={!data.latitude && !data.longitude ? [styles.button, { opacity: 0.5 }] : styles.button}>
                        <Text style={styles.buttonText}>{t("add-urgent-screen.next-button")}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
};

export default SituationAddressScreen;