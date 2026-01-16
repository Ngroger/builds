import { Fontisto } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Image, View, BackHandler } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import blueDarkMap from '../../../json/blueDarkMap';
import { poiFilters } from '../../../json/poiFilters';
import styles from '../../../styles/RouteMapScreenStyle';
import { useTheme } from '../../../themes/ThemeProvider';
import Navbar from '../../ux/Navbar';

function RouteMapScreen() {
    const { t } = useTranslation();
    const { colors, dark } = useTheme();
    const route = useRoute();
    const { longitude, latitude, incidentId, userId } = route.params;
    const mapRef = useRef(null);
    const navigation = useNavigation();

    const [routeInfo, setRouteInfo] = useState(null);
    const [routeCoordinates, setRouteCoordinates] = useState([]);
    const [isShowAlert, setIsShowAlert] = useState(true);

    useEffect(() => {
        if (isShowAlert) {
            Alert.alert("Сообщение", "Здесь Вы будете видеть всех спасателей, которые откликнулись на инцидент");
            setIsShowAlert(false);
        }
    }, [isShowAlert]);


    useEffect(() => {
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
            navigation.replace('MainScreen', { slug: 'urgent-call', type: 'Актуальный' });
            return true; // Отменяем стандартное поведение
        });
        return () => backHandler.remove();
    }, [navigation]);


    useEffect(() => {
        const interval = setInterval(fetchRoute, 2000);
        return () => clearInterval(interval);
    }, []);

    const fetchRoute = async () => {
        try {
            const res = await fetch(`https://spasateli.kz/api/user/get-route/${incidentId}/${userId}`);
            const data = await res.json();

            if (data.success) {
                const info = data.result[0];
                console.log("info: ", info);
                setRouteInfo(info);
                fetchOSRMRoute(info.rescuer_latitude, info.rescuer_longitude, latitude, longitude);
            }
        } catch (error) {
            console.log("fetchRoute error:", error);
        }
    };

    const fetchOSRMRoute = async (startLat, startLon, endLat, endLon) => {
        try {
            const url = `https://spasateli.kz/route/v1/driving/${startLon},${startLat};${endLon},${endLat}?overview=full&geometries=geojson`;
            const res = await axios.get(url);

            const coords = res.data.routes[0].geometry.coordinates.map(([lon, lat]) => ({
                latitude: lat,
                longitude: lon
            }));

            setRouteCoordinates(coords);
        } catch (err) {
            console.log("OSRM route fetch error:", err);
        }
    };

    const mergedMapStyle = dark ? [...blueDarkMap, ...poiFilters] : poiFilters;

    return (
        <View style={[styles.background, { backgroundColor: colors.background }]}>
            <Navbar title={t("menu-list.urgent-call")} isLogo={false} />
            <View style={styles.mapContainer}>
                <MapView
                    ref={mapRef}
                    customMapStyle={mergedMapStyle}
                    style={styles.map}
                    initialRegion={{
                        latitude: latitude ? parseFloat(latitude) : 43.238949,
                        longitude: longitude ? parseFloat(longitude) : 76.889709,
                        latitudeDelta: 0.3,
                        longitudeDelta: 0.3,
                    }}
                >
                    {latitude && longitude && (
                        <Marker
                            style={{ position: 'absolute', zIndex: 10000 }}
                            coordinate={{
                                latitude: parseFloat(latitude),
                                longitude: parseFloat(longitude),
                            }}
                            anchor={{ x: 0.5, y: 0.5 }}
                        >
                            <Fontisto name="map-marker-alt" size={24} color="#E13737" />
                        </Marker>
                    )}

                    {routeInfo && (
                        <>
                            <Marker
                                coordinate={{
                                    latitude: parseFloat(routeInfo.rescuer_latitude),
                                    longitude: parseFloat(routeInfo.rescuer_longitude)
                                }}
                                anchor={{ x: 0.5, y: 0.5 }}
                            >
                                <Image source={{ uri: `https://spasateli.kz/api/user/avatar/${routeInfo.photo}` }} style={styles.photoRescuer} />
                            </Marker>

                            {routeCoordinates.length > 0 && (
                                <Polyline
                                    coordinates={routeCoordinates}
                                    strokeColor="#E13737"
                                    strokeWidth={5}
                                    lineDashPattern={[10, 10]}
                                />
                            )}
                        </>
                    )}
                </MapView>
            </View>
        </View>
    );
}

export default RouteMapScreen;
