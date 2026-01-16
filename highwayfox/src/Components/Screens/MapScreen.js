import { FontAwesome, FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../styles/MapScreenStyle';
import reverseGeocode from '../../utils/geocoder';
import LeftMenu from '../ux/LeftMenu';

const MapScreen = () => {
    const navigation = useNavigation();
    const [address, setAddressLocal] = useState();
    const [isOpenLeftMenu, setIsOpenLeftMenu] = useState(false);
    const [markerPosition, setMarkerPosition] = useState(null); // Состояние для хранения координат метки
    const route = useRoute();
    const { setLongitude, setLatitude, setAddress, title, cleanPlaceholder } = route.params;
    const [latitude, setLatitudeLocal] = useState();
    const [longitude, setLongitudeLocal] = useState();
    const insets = useSafeAreaInsets();

    const toggleOpenLeftMenu = () => {
        setIsOpenLeftMenu(!isOpenLeftMenu);
    };

    const handleMapPress = async (event) => {
        const { coordinate } = event.nativeEvent;
        console.log("coordinate: ", coordinate);
        setMarkerPosition(coordinate);

        // Выполните обратное геокодирование для получения адреса по координатам
        const address = await reverseGeocode(coordinate.latitude, coordinate.longitude);
        console.log("address: ", address);
        setLatitudeLocal(coordinate.latitude);
        setLongitudeLocal(coordinate.longitude);
        setAddressLocal(address);
        cleanPlaceholder(false);
    };

    const confrim = () => {
        setLongitude(longitude);
        setLatitude(latitude);
        setAddress(address);
        navigation.goBack();
    }

    const myLocation = async () => {
        trackUserLocation();
        fetchAddress();
    }

    const trackUserLocation = async () => {
        try {
            let { status } = await Location.requestForegroundPermissionsAsync(); // Запрашиваем разрешение на использование геолокации
            if (status !== 'granted') {
                return;
            }

            Location.watchPositionAsync({ distanceInterval: 10 }, (location) => {
                setLatitudeLocal(location.coords.latitude);
                setLongitudeLocal(location.coords.longitude);
                setMarkerPosition({ "latitude": location.coords.latitude, "longitude": location.coords.longitude });
            });

        } catch (error) {
            console.error('Error tracking user location:', error);
        }
    };

    const fetchAddress = async () => {
        try {
            let { status } = await Location.requestForegroundPermissionsAsync(); // Запрашиваем разрешение на использование геолокации
            if (status !== 'granted') {
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            let addressResponse = await Location.reverseGeocodeAsync({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            });

            // Форматирование адреса без почтового индекса
            let formattedAddress = `${addressResponse[0].streetNumber}, ${addressResponse[0].street}, ${addressResponse[0].city}`;
            
            console.log('addressResponse: ', addressResponse);
            console.log('formattedAddress: ', formattedAddress);
            setAddressLocal(formattedAddress);
        } catch (error) {
            console.error('Error fetching address:', error);
        }
    };


    return (
        <View>
            <View>
                <LinearGradient
                    colors={['rgba(255, 255, 255, 1)', 'transparent']}
                    style={styles.navbar}
                >
                    <TouchableOpacity style={{ left: -120 }} onPress={toggleOpenLeftMenu}>
                        <Ionicons name="menu" size={32} color="#412300" />
                    </TouchableOpacity>
                    <Text style={styles.title}>{title}</Text>
                </LinearGradient>

                <MapView
                    style={{ width: '100%', height: '100%' }}
                    onPress={handleMapPress}
                    initialRegion={{
                        longitude: 76.9286,
                        latitude: 43.2567,
                        latitudeDelta: 0.0922,
                        longitudeDelta: 0.0421
                    }}
                >
                    {markerPosition && (
                        <>
                            {title === 'Откуда' ? (
                                <Marker
                                    coordinate={markerPosition}
                                    anchor={{ x: 0.5, y: 0.5 }}
                                >
                                    <View style={{
                                        backgroundColor: '#FF8800',
                                        width: 36,
                                        height: 36,
                                        borderRadius: 100,
                                        overflow: 'hidden',
                                        zIndex: 9999,
                                        position: 'absolute',
                                        borderWidth: 2,
                                        borderColor: '#FFF',
                                        justifyContent: 'center',
                                        alignItems: 'center'
                                    }} >
                                        <FontAwesome5 name="box" size={14} color="#FFF" />
                                    </View>
                                </Marker>



                            ) : (
                                <Marker
                                    coordinate={markerPosition}
                                    anchor={{ x: 0.5, y: 0.5 }}
                                >
                                    <View style={{
                                        backgroundColor: '#FF8800',
                                        width: 36,
                                        height: 36,
                                        borderRadius: 100,
                                        overflow: 'hidden',
                                        zIndex: 9999,
                                        position: 'absolute',
                                        borderWidth: 2,
                                        borderColor: '#FFF',
                                        justifyContent: 'center',
                                        alignItems: 'center'
                                    }} >
                                        <Ionicons name="flag" size={14} color="#FFF" />
                                    </View>
                                </Marker>
                            )}
                        </>
                    )}
                </MapView>
                <View style={[styles.bottomMenu, { paddingBottom: insets.bottom }]}>
                    <View style={styles.locationContainer}>
                        <View style={styles.location}>
                            <FontAwesome name="map-marker" size={32} color="#412300" />
                            <Text style={styles.address}>{address ? address : 'Выберите адрес'}</Text>
                        </View>
                        <TouchableOpacity onPress={myLocation}>
                            <MaterialCommunityIcons name="navigation-variant" size={32} color="#412300" />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={confrim} style={styles.createOrderButton}>
                        <Text style={styles.buttonText}>Готово</Text>
                    </TouchableOpacity>
                </View>
            </View>
            {isOpenLeftMenu && <LeftMenu onClose={toggleOpenLeftMenu} />}
        </View>
    );
};

export default MapScreen;
