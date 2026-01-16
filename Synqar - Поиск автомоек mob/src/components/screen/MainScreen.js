// src/screens/MainScreen.js
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useContext, useEffect, useState } from 'react';
import { SafeAreaView, TouchableOpacity, Image, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RouteContext } from '../../context/RouteContext';
import darkMapStyle from '../../json/darkMapStyle.json';
import createStyles from '../../styles/MainScreenStyle';
import { useTheme } from '../../theme/ThemeProvider';
import AdModal from '../ux/AdModal';
import BottomTabs from '../ux/BottomTabs';
import SearchBar from '../ux/SearchBar';
import markerIcon from '../../images/icons/marker.png';
import activeMarkerIcon from '../../images/icons/selectedMarker.png';
import topMarker from '../../images/icons/topMarker.png';
import activeTopMarker from '../../images/icons/activeTopMarker.png'
import { Magnetometer, Accelerometer } from 'expo-sensors';
import { StatusBar } from 'expo-status-bar';

function MainScreen() {
    const {
        isInRoute,
        selectedAd,
        setSelectedAd,
        toggleRoute,
        myCoordinates,
        fetchAddress,
        mapRef,
        isOpenModal,
        setIsOpenModal,
        fetchOSRMRoute,
        clearRoute,
        routeCoords
    } = useContext(RouteContext);

    const { dark, colors } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaInsets();
    const [heading, setHeading] = useState(0);
    const [lastHeading, setLastHeading] = useState(0);
    const [isMapReady, setIsMapReady] = useState(false);
    const [initialLoad, setInitialLoad] = useState(true);
    const [isLoad, setIsLoad] = useState(true);

    const [ads, setAds] = useState([]);

    const [filters, setFilters] = useState({
        price: { from: "", to: "" },
        isOpen: false,
        isFullDay: false,
        radius: "",
        rate: "",
        services: [],
        city: { name: "", longitude: "", latitude: "" }
    });

    useEffect(() => {
        if (isMapReady && initialLoad) {
            setInitialLoad(false);
        }
    }, [isMapReady]);

    useEffect(() => {
        const subscription = Magnetometer.addListener(({ x, y }) => {
            let angle = Math.atan2(y, x) * (180 / Math.PI);
            if (angle < 0) angle += 360;
            
            // Фильтр дрожи: если угол изменился меньше чем на 5°, нахуй обновлять
            if (Math.abs(angle - lastHeading) > 5) {
                setHeading(angle);
                setLastHeading(angle);
            }
        });

        return () => subscription.remove();
    }, [lastHeading]);

    const rotateMap = () => {
        if (mapRef.current) {
            mapRef.current.animateCamera({
                heading: heading,
                pitch: 0,
                zoom: 15,
                center: {
                    latitude: parseFloat(myCoordinates.latitude),
                    longitude: parseFloat(myCoordinates.longitude),
                }
            }, { duration: 500 }); // 500ms — плавно как по маслу
        }
    };

    useEffect(() => {
        if(myCoordinates.longitude !== '' && myCoordinates.latitude !== '') {
            rotateMap();
        }
    }, [heading]);

    useEffect(() => {
        if (filters.city.latitude || filters.city.longitude) {
            mapRef.current.animateToRegion({
                latitude: parseFloat(filters.city.latitude),
                longitude: parseFloat(filters.city.longitude),
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            }, 1000);
        }
    }, [filters.city.latitude, filters.city.longitude]);

    useFocusEffect(
        useCallback(() => {
            fetchAllAds();
        }, [filters])
    );

    const fetchAllAds = async () => {
        try {
            setIsLoad(true);
            console.log("test");
            const response = await fetch(`https://synqar.kz/api/washes/getAllWashes`);
            const responseJson = await response.json();
            if (responseJson.success) {
                setAds(filterAds(responseJson.washes));
                setIsLoad(false)
            }
        } catch (error) {
            console.log(`fetch ads error: ${error}`);
        } finally {
            setIsLoad(false);
        }
    };

    const filterAds = (ads) => {
        return ads.filter(ad => {
            const {
                price: { from, to },
                isOpen,
                isFullDay,
                rate,
                services,
                city
            } = filters;

            const now = new Date();
            const currentTime = now.getHours() * 60 + now.getMinutes();

            // Price filter
            if (from && ad.contactInfo.minPrice < from) return false;
            if (to && ad.contactInfo.maxPrice > to) return false;

            // isOpen filter
            const workFrom = new Date(ad.contactInfo.time_work_from).getHours() * 60 + new Date(ad.contactInfo.time_work_from).getMinutes();
            const workTo = new Date(ad.contactInfo.time_work_to).getHours() * 60 + new Date(ad.contactInfo.time_work_to).getMinutes();

            if (isOpen && (currentTime < workFrom || currentTime > workTo)) return false;

            // isFullDay filter
            if (isFullDay && (workFrom !== 0 || workTo !== 24 * 60)) return false;

            // Rate filter
            if (rate && ad.reviews.totalRate < rate) return false;

            // Services filter
            if (services?.length > 0 && !services.every(service => ad.services.some(adService => adService.title === service))) return false;

            // City filter
            if (city.name && !ad.location.address.includes(city.name)) return false;

            return true;
        });
    };

    const handlePress = (item) => {
        setSelectedAd(item);
        setIsOpenModal(true);
        mapRef.current?.animateToRegion({
            latitude: parseFloat(item.location.latitude),
            longitude: parseFloat(item.location.longitude),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
        }, 1000);
    };

    const handleCloseModal = () => {
        setIsOpenModal(false);
        setSelectedAd(null);
    };

    const buildRoute = async () => {
        if (!selectedAd || !myCoordinates.latitude || !myCoordinates.longitude) return;

        await fetchOSRMRoute(
            myCoordinates.latitude,
            myCoordinates.longitude,
            selectedAd.location.latitude,
            selectedAd.location.longitude
        );

        toggleRoute(); // Включаем флаг
    };

    const renderMarkers = () => {
        if (!ads.length) return null;

        return ads.map((item) => {
            let icon = markerIcon;

            if (item.info.isTop === 1 && item.info.washId === selectedAd?.info.washId) {
                icon = activeTopMarker;
            } else if (item.info.isTop === 1) {
                icon = topMarker;
            } else if (item.info.washId === selectedAd?.info.washId) {
                icon = activeMarkerIcon;
            }

            return (
                <Marker
                    key={`marker-${item.info.washId}`}
                    onPress={() => handlePress(item)}
                    coordinate={{
                        latitude: parseFloat(item.location.latitude),
                        longitude: parseFloat(item.location.longitude),
                    }}
                    >
                    <Image
                        source={icon}
                        style={{ width: 30, height: 30, resizeMode: 'contain' }}
                    />
                </Marker>
            );
        });
    };

    if (isLoad)
        return null;

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <SearchBar
                selectAd={handlePress}
                setFilters={setFilters}
                filters={filters}
                setAds={setAds}
            />
            <MapView
                ref={mapRef}
                customMapStyle={dark ? darkMapStyle : []}
                style={styles.map}
                onMapReady={_ => setIsMapReady(true)}
                initialRegion={{
                    latitude: 43.238949,
                    longitude: 76.889709,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
            >
                { !isLoad && renderMarkers()}

                {isInRoute && selectedAd && myCoordinates.latitude && myCoordinates.longitude && routeCoords && (
                    <Polyline
                        coordinates={routeCoords}
                        strokeColor="#0F3DF3"
                        strokeWidth={5}
                    />
                )}

                {myCoordinates.latitude && myCoordinates.longitude && (
                    <Marker
                        coordinate={{
                            latitude: parseFloat(myCoordinates.latitude),
                            longitude: parseFloat(myCoordinates.longitude),
                        }}
                        anchor={{ x: 0.5, y: 0.5 }}
                    >
                        <Image 
                            source={require('../../images/icons/myMarker.png')}
                            style={{ width: 30, height: 30, resizeMode: 'contain' }}
                        />
                    </Marker>
                )}
            </MapView>
            {!isInRoute && (
                <TouchableOpacity onPress={() => fetchAddress()} style={[styles.myLocation, { bottom: insets.bottom + 100 }]}>
                    <MaterialCommunityIcons name="crosshairs-gps" size={24} color={colors.text} />
                </TouchableOpacity>
            )}

            {isOpenModal &&
                <AdModal
                    selectAd={handlePress}
                    onClose={handleCloseModal}
                    route={buildRoute}
                    stopRoute={() => {
                        clearRoute();
                        toggleRoute();
                    }}
                    isRoute={isInRoute}
                    data={selectedAd}
                    myLocation={fetchAddress}
                    routeCords={routeCoords}
                />
            }
            <BottomTabs />
            <StatusBar style={dark ? 'light' : 'dark'}/>
        </SafeAreaView>
    );
}

export default MainScreen;
