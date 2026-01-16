import { FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Marker, Polyline } from 'react-native-maps';

function DriverRoute({ coordinate, activeOrder }) {
    const [routeToPickup, setRouteToPickup] = useState([]);
    const [routeToDropoff, setRouteToDropoff] = useState([]);

    useEffect(() => {
        if (!activeOrder || activeOrder.length === 0 || !coordinate) return;

        const order = activeOrder[0];

        const fetchRoute = async (originLat, originLon, destLat, destLon, setter) => {
            try {
                const url = `https://spasateli.kz/route/v1/driving/${originLon},${originLat};${destLon},${destLat}?overview=full&geometries=geojson`;
                const res = await fetch(url);
                const json = await res.json();

                if (!json.routes?.length) return;

                const coords = json.routes[0].geometry.coordinates.map(([lon, lat]) => ({
                    latitude: lat,
                    longitude: lon
                }));

                setter(coords);
            } catch (err) {
                console.log("OSRM driver error:", err);
            }
        };

        const {
            fromLatitude, fromLongitude,
            toLatitude, toLongitude,
            status
        } = order;

        if (status === 'В пути к месту погрузки') {
            fetchRoute(coordinate.latitude, coordinate.longitude, fromLatitude, fromLongitude, setRouteToPickup);
        }

        if (status === 'В пути к месту разгрузки' || status === 'Разгружено') {
            fetchRoute(coordinate.latitude, coordinate.longitude, toLatitude, toLongitude, setRouteToDropoff);
        }

    }, [coordinate, activeOrder]);

    if (activeOrder.length === 0) return null;

    const order = activeOrder[0];

    return (
        <>
            <Marker coordinate={{
                latitude: coordinate.latitude,
                longitude: coordinate.longitude
            }}>
                <View style={{ width: 35, height: 35, borderRadius: 100, backgroundColor: '#FF8800', borderWidth: 2, borderColor: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
                    <MaterialIcons name="navigation" size={24} color="#FFF" />
                </View>
            </Marker>

            {order.status === 'В пути к месту погрузки' && (
                <>
                    <Polyline coordinates={routeToPickup} strokeColor="#FF8800" strokeWidth={3} />
                    <Marker coordinate={{
                        latitude: parseFloat(order.fromLatitude),
                        longitude: parseFloat(order.fromLongitude)
                    }}>
                        <View style={{ width: 35, height: 35, borderRadius: 100, backgroundColor: '#FF8800', justifyContent: 'center', alignItems: 'center' }}>
                            <FontAwesome5 name="box" size={20} color="#FFF" />
                        </View>
                    </Marker>
                    <Marker coordinate={{
                        latitude: parseFloat(order.toLatitude),
                        longitude: parseFloat(order.toLongitude)
                    }}>
                        <View style={{ width: 35, height: 35, borderRadius: 100, backgroundColor: '#FF8800', justifyContent: 'center', alignItems: 'center' }}>
                            <Ionicons name="flag" size={24} color="#FFF" />
                        </View>
                    </Marker>
                </>
            )}

            {(order.status === 'В пути к месту разгрузки' || order.status === 'Разгружено') && (
                <>
                    <Polyline coordinates={routeToDropoff} strokeColor="#FF8800" strokeWidth={3} />
                    <Marker coordinate={{
                        latitude: parseFloat(order.toLatitude),
                        longitude: parseFloat(order.toLongitude)
                    }}>
                        <View style={{ width: 35, height: 35, borderRadius: 100, backgroundColor: '#FF8800', justifyContent: 'center', alignItems: 'center' }}>
                            <Ionicons name="flag" size={24} color="#FFF" />
                        </View>
                    </Marker>
                </>
            )}
        </>
    );
}

export default DriverRoute;
