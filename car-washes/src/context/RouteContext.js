import { createContext, useState, useRef } from 'react';
import * as Location from 'expo-location';

const RouteContext = createContext();

const RouteProvider = ({ children }) => {
    const [isInRoute, setIsInRoute] = useState(false);
    const [selectedAd, setSelectedAd] = useState(null);
    const [myCoordinates, setMyCoordinates] = useState({ longitude: "", latitude: "" });
    const [routeCoords, setRouteCoords] = useState([]);
    const [isOpenModal, setIsOpenModal] = useState(false);
    const mapRef = useRef(null);

    const toggleRoute = () => {
        setIsInRoute(prev => !prev);
    };

    const fetchAddress = async () => {
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') return;

            let location = await Location.getCurrentPositionAsync({});
            setMyCoordinates({
                longitude: location.coords.longitude,
                latitude: location.coords.latitude
            });

            mapRef.current?.animateToRegion({
                latitude: parseFloat(location.coords.latitude),
                longitude: parseFloat(location.coords.longitude),
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            }, 1000);

        } catch (error) {
            console.log('Error fetching address:', error);
        }
    };

    const fetchOSRMRoute = async (myLat, myLon, mapLat, mapLon) => {
        try {
            const url = `https://spasateli.kz/route/v1/driving/${myLon},${myLat};${mapLon},${mapLat}?overview=full&geometries=geojson`;
            const res = await fetch(url);
            const json = await res.json();

            if (!json.routes || !json.routes.length) return;

            const coords = json.routes[0].geometry.coordinates.map(coord => ({
                latitude: coord[1],
                longitude: coord[0],
            }));

            setRouteCoords(coords);
        } catch (err) {
            console.log("OSRM route fetch error:", err);
        }
    };

    const clearRoute = () => {
        setRouteCoords([]);
    };

    const value = {
        isInRoute,
        selectedAd,
        setSelectedAd,
        toggleRoute,
        myCoordinates,
        fetchAddress,
        fetchOSRMRoute,
        clearRoute,
        routeCoords,
        mapRef,
        isOpenModal,
        setIsOpenModal,
        setMyCoordinates
    };

    return (
        <RouteContext.Provider value={value}>
            {children}
        </RouteContext.Provider>
    );
};

export { RouteContext, RouteProvider };
