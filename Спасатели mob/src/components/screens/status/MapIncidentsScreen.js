import { FontAwesome, Fontisto, MaterialIcons } from '@expo/vector-icons';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import axios from 'axios';
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import blueDarkMap from '../../../json/blueDarkMap';
import { poiFilters } from '../../../json/poiFilters';
import LangStore from '../../../store/LangStore';
import UserStorage from '../../../store/UserStorage';
import styles from '../../../styles/MapIncidentsScreenStyle';
import { useTheme } from '../../../themes/ThemeProvider';
import Navbar from '../../ux/Navbar';

function MapIncidentsScreen() {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const { colors, dark } = useTheme();
    const [data, setData] = useState({
        address: "",
        my_longitude: null,
        my_latitude: null,
        map_longitude: null,
        map_latitude: null
    });
    const [selectedData, setSelectedData] = useState(null);
    const [placeholders, setPlaceholder] = useState([]);
    const [isPlaceholder, setIsPlaceholder] = useState(false);
    const [language, setLanguage] = useState();
    const mapRef = useRef(null);
    const [incidents, setIncidents] = useState([]);
    const [isRoute, setIsRoute] = useState(false);
    const [markerIconSize, setMarkterIconSize] = useState(24);
    const [userId, setIsUserId] = useState();
    const isFocused = useIsFocused();
    const [osmData, setOsmData] = useState([]);

    const [routeCoordinates, setRouteCoordinates] = useState([]);

    useEffect(() => {
        if (!data.my_latitude || !data.my_longitude) return;

        const timeout = setTimeout(async () => {
            const resultOSM = await fetchOSMObjects(data.my_latitude, data.my_longitude);
            setOsmData(resultOSM);
        }, 1000); 

        return () => clearTimeout(timeout);
    }, [data.my_latitude, data.my_longitude]);


    const insets = useSafeAreaInsets();

    useEffect(() => {
        fetchLanguage();
        fetchIcidents();
        fetchUserId();
    }, [userId]);
    useEffect(() => {

        if (isRoute && isFocused) {
            const interval = setInterval(async () => {
                await fetchAddress();
            }, 1000);

            return () => clearInterval(interval);
        }
    }, [isRoute, isFocused]);

    useEffect(() => {
        if (!selectedData || !userId || !isFocused) return;

        const interval = setInterval(() => {
            checkIncidentStatus();
        }, 1000);

        return () => clearInterval(interval);
    }, [selectedData, userId, isFocused]);

    const checkIncidentStatus = async () => {
        try {
            console.log("test 1");
            console.log("incident_id: ", selectedData.incident_id);
            const res = await fetch(`https://spasateli.kz/api/user/incidents/${selectedData.incident_id}`);

            if (res.ok) {
                const json = await res.json();
                console.log("json", json);

                if (
                    json &&
                    json.status === 'Завершенный' &&
                    json.rescuers_id == userId
                ) {
                    Alert.alert(
                        t("map-incidents-screen.incident-cancel-title"),
                        t("map-incidents-screen.incident-cancel-subtitle")
                    );
                    cancelIncident();
                }
            };
        } catch (err) {
            console.log("checkIncidentStatus error:", err);
        }
    };

    const fetchUserId = async () => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            setIsUserId(userId);
        }
    }

    const fetchIcidents = async () => {
        try {
            const response = await fetch("https://spasateli.kz/api/user/incidents");
            const responseJson = await response.json();
            if (responseJson.success) {
                // Фильтруем инциденты, исключая те, у которых status равен 'Завершенный'
                const filteredIncidents = responseJson.journal.filter(
                    (incident) => incident.status !== "Завершенный"
                );
                setIncidents(filteredIncidents);
            }
        } catch (error) {
            console.log("fetchIncidents error: ", error);
        }
    }

    const fetchLanguage = async () => {
        const lang = LangStore.getLanguage();
        if (lang) {
            setLanguage(lang)
        }
    }

    const fetchAddressSuggestions = async (inputText) => {
        try {
            const lang = language === 'kz' ? 'kk' : 'ru'
            const apiKey = 'AIzaSyAoeJsYR20gUXEXBtXDM49xoNYByvFAbZg';
            const autocompleteUrl = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${inputText}&key=${apiKey}&language=${lang}`;

            const autocompleteResponse = await axios.get(autocompleteUrl);

            if (autocompleteResponse.data.predictions) {
                const predictions = autocompleteResponse.data.predictions;
                const suggestions = [];

                // Перебираем предложенные адреса
                for (const prediction of predictions) {
                    const placeId = prediction.place_id;
                    const placeDetailsUrl = `https://maps.googleapis.com/maps/api/geocode/json?place_id=${placeId}&key=${apiKey}`;

                    // Делаем запрос на получение географических данных по place_id
                    const placeDetailsResponse = await axios.get(placeDetailsUrl);

                    // Парсим ответ и извлекаем широту и долготу
                    const geometry = placeDetailsResponse.data.results[0].geometry;
                    const location = geometry.location;
                    const latitude = location.lat;
                    const longitude = location.lng;

                    // Добавляем адрес и его географические координаты в список предложений
                    suggestions.push({
                        address: prediction.description,
                        latitude: latitude,
                        longitude: longitude
                    });
                }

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
        handleChangeInput("address", text);
        setIsPlaceholder(true)
        const suggestions = await fetchAddressSuggestions(text);
        setPlaceholder(suggestions);
    };

    const selectAddress = (address, long, lat) => {
        ;
        handleChangeInput("map_longitude", long);
        handleChangeInput("map_latitude", lat);
        mapRef.current.animateToRegion({
            latitude: parseFloat(lat),
            longitude: parseFloat(long),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        }, 1000); // Анимация длительностью 1 секунда
        setIsPlaceholder(false)
    }

    const fetchAddress = async () => {
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') return;

            let location = await Location.getCurrentPositionAsync({});

            const lat = location.coords.latitude;
            const lon = location.coords.longitude;

            handleChangeInput("my_latitude", lat);
            handleChangeInput("my_longitude", lon);

            if (userId == selectedData?.rescuers_id) {
                console.log("address");
                updateMyLocation(lat, lon);
            }

            if (selectedData) {
                await fetchOSRMRoute(lat, lon, data.map_latitude, data.map_longitude);
            };

        } catch (error) {
            if (error.code === 'E_LOCATION_UNAVAILABLE') {
                Alert.alert("Уведомление", "Пожалуйста, убедитесь, что у вас включена геолокация");
            } else {
                console.log('Error fetching address:', error);
            }
        }
    };

    const updateMyLocation = async (latitude, longitude) => {
        console.log("[updateMyLocation]: ", latitude, longitude);
        try {
            await fetch('https://spasateli.kz/api/user/update-location', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    longitude: longitude,
                    latitude: latitude,
                    incident_id: selectedData?.incident_id
                })
            })
        } catch (error) {
            console.log("updateMyLocation: ", error);
        }
    }

    const selectIncident = async (incident) => {
        setSelectedData(incident);

        handleChangeInput("map_latitude", incident.latitude);
        handleChangeInput("map_longitude", incident.longitude);

        await fetchAddress();
    };

    const fetchOSRMRoute = async (myLat, myLon, mapLat, mapLon) => {
        try {
            const url = `https://spasateli.kz/route/v1/driving/${myLon},${myLat};${mapLon},${mapLat}?overview=full&geometries=geojson`;

            const res = await axios.get(url);
            const coords = res.data.routes[0].geometry.coordinates.map(coord => ({
                latitude: coord[1],
                longitude: coord[0]
            }));

            setRouteCoordinates(coords);
            setIsRoute(true);
        } catch (err) {
            console.log("OSRM route fetch error:", err);
        }
    };


    const handleDragEnd = async (e) => {
        const newLocation = e.nativeEvent.coordinate;
        handleChangeInput("my_latitude", newLocation.latitude);
        handleChangeInput("my_longitude", newLocation.longitude);
        setMarkterIconSize(36);

        if (selectedData) {
            await fetchOSRMRoute(newLocation.latitude, newLocation.longitude, data.map_latitude, data.map_longitude);
        }
    };

    const cancelIncident = _ => {
        setIsRoute(false);
        setSelectedData(null);
    };

    const mergedMapStyle = dark ? [...blueDarkMap, ...poiFilters] : poiFilters;

    const OVERPASS_URL = "https://overpass.kumi.systems/api/interpreter";

    const fetchOSMObjects = async (lat, lon) => {
        const radius = 300;
        const query = `
            [out:json];
            (
            node["amenity"~"hospital|clinic|pharmacy|police|fire_station|doctors"](around:${radius},${lat},${lon});
            way["amenity"~"hospital|clinic|pharmacy|police|fire_station|doctors"](around:${radius},${lat},${lon});
            relation["amenity"~"hospital|clinic|pharmacy|police|fire_station|doctors"](around:${radius},${lat},${lon});
            );
            out center;
        `;

        try {
            const res = await fetch(OVERPASS_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `data=${encodeURIComponent(query)}`
            });

            if (!res.ok) {
                const errText = await res.text();
                console.log("Overpass error:", errText);
                return [];
            }

            const data = await res.json();
            return data.elements.map((el) => ({
                lat: el.lat || el.center?.lat,
                lon: el.lon || el.center?.lon,
                type: el.tags?.amenity || 'unknown',
                name: el.tags?.name || 'Без названия',
            }));
        } catch (err) {
            console.log("OSM fetch error:", err);
            return [];
        }
    };


    return (
        <View style={[styles.background, { backgroundColor: colors.background }]}>
            <Navbar position='relative' title={t("map-incidents-screen.title")} isLogo={false} />
            <View style={styles.container}>
                <View style={[styles.field, { borderBottomColor: colors.text }]}>
                    <Text style={[styles.fieldTitle, { color: colors.text }]}>{t("add-urgent-screen.address-title")}</Text>
                    <View style={styles.fieldContainer}>
                        <View style={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <TextInput placeholderTextColor={colors.thinText} value={data.address} onChangeText={(text) => handleChangeAddress(text)} placeholder={t("add-urgent-screen.address-placeholder")} style={[styles.input, { color: colors.text }]} />
                            <TouchableOpacity>
                                <FontAwesome name="map-marker" size={24} color="#7D8F9D" />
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
                    showsPointsOfInterest={false}
                    initialRegion={{
                        latitude: data.my_latitude ? parseFloat(data.my_latitude) : 43.238949,
                        longitude: data.my_longitude ? parseFloat(data.my_longitude) : 76.889709,
                        latitudeDelta: 0.3,
                        longitudeDelta: 0.3,
                    }}
                >
                    {osmData.map((obj, index) => (
                        <Marker
                            key={index}
                            coordinate={{ latitude: obj.lat, longitude: obj.lon }}
                            title={obj.name}
                            description={obj.type}
                            anchor={{ x: 0.5, y: 0.5 }}
                        >
                            <View style={{ backgroundColor: '#E13737', width: 16, height: 16, borderRadius: 100, justifyContent: 'center', alignItems: 'center' }}>
                                <FontAwesome name="medkit" size={8} color="#FFF" />
                            </View>
                        </Marker>
                    ))}

                    {incidents.map((item, index) => {
                        // Определяем максимальный возраст инцидента в минутах (24 часа = 1440 минут)
                        const MAX_AGE = 60;
                        const MIN_OPACITY = 0.3;

                        // Вычисляем коэффициент прозрачности на основе incident_age
                        const ageRatio = Math.min(item.incident_age / MAX_AGE, 1);
                        const opacity = 1 - (1 - MIN_OPACITY) * ageRatio;

                        return (
                            <Marker
                                key={index}
                                onPress={() => selectIncident(item)}
                                style={item.rescuers_id == userId && { position: 'absolute', zIndex: 10000 }}
                                coordinate={{
                                    latitude: item.latitude,
                                    longitude: item.longitude,
                                }}
                            >
                                <TouchableOpacity
                                    style={[
                                        selectedData?.incident_id === item.incident_id
                                            ? styles.activeMarker
                                            : item.rescuers_id == userId
                                                ? [styles.marker, { backgroundColor: '#49d150' }]
                                                : item.isActive === 1
                                                    ? [styles.marker, { backgroundColor: '#ffd000' }]
                                                    : styles.marker,
                                        { opacity: opacity } // Добавляем прозрачность на основе возраста инцидента
                                    ]}
                                >
                                    <FontAwesome
                                        name="warning"
                                        size={20}
                                        color={
                                            selectedData?.incident_id === item.incident_id ? "#E13737" : "#FFF"
                                        }
                                    />
                                </TouchableOpacity>
                            </Marker>
                        );
                    })}
                    {data.my_latitude && data.my_longitude && (
                        <Marker
                            draggable={true}
                            onDragStart={() => setMarkterIconSize(36)}
                            onDragEnd={handleDragEnd}
                            style={{ zIndex: 10000 }}
                            coordinate={{
                                latitude: parseFloat(data.my_latitude),
                                longitude: parseFloat(data.my_longitude),
                            }}
                            anchor={{ x: 0.5, y: 0.5 }}

                        >
                            <Fontisto name="map-marker-alt" size={markerIconSize} color="#000" />
                        </Marker>
                    )}
                    {isRoute && routeCoordinates.length > 0 && (
                        <Polyline
                            key={routeCoordinates.length}
                            coordinates={routeCoordinates}
                            strokeColor="#E13737"
                            strokeWidth={5}
                            lineDashPattern={[10, 10]}
                        />
                    )}
                </MapView>
                {selectedData && !isRoute && (
                    <View style={[styles.buttonContainer, { paddingBottom: insets.bottom }]}>
                        <TouchableOpacity onPress={() => fetchAddress()} style={styles.button}>
                            <Text style={styles.buttonText}>{t("map-incidents-screen.route-button")}</Text>
                        </TouchableOpacity>
                    </View>
                )}
                {isRoute && (
                    <View style={[styles.buttonContainer, { paddingBottom: insets.bottom, gap: 12 }]}>
                        <TouchableOpacity onPress={() => navigation.navigate("JournalInfoScreen", { data: selectedData, isRescuers: true })} style={styles.button}>
                            <Text style={styles.buttonText}>{t("add-urgent-screen.next-button")}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => cancelIncident()} style={[styles.button, { backgroundColor: '#7D8F9D' }]}>
                            <Text style={styles.buttonText}>{t("add-urgent-screen.back")}</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

        </View>
    )
};

export default MapIncidentsScreen;