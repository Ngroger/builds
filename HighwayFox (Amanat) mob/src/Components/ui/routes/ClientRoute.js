import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Marker, Polyline } from 'react-native-maps';

function ClientRoute({ activeOrder }) {
    const [routeToPickup, setRouteToPickup] = useState([]);
    const [routeToDropoff, setRouteToDropoff] = useState([]);

    useEffect(() => {
        if (!activeOrder || activeOrder.length === 0) return;

        const order = activeOrder[0];

        const fetchRoute = async (originLat, originLon, destLat, destLon, setter) => {
            console.log('[fetchRoute]')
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
                console.log("OSRM error:", err);
            }
        };

        const {
            driverLatitude, driverLongitude,
            fromLatitude, fromLongitude,
            toLatitude, toLongitude,
            status
        } = order;

        if (status === 'В пути к месту погрузки') {
            fetchRoute(driverLatitude, driverLongitude, fromLatitude, fromLongitude, setRouteToPickup);
        }

        if (status === 'В пути к месту разгрузки' || status === 'Разгружено') {
            fetchRoute(driverLatitude, driverLongitude, toLatitude, toLongitude, setRouteToDropoff);
        }

    }, [activeOrder]);

    if (activeOrder.length === 0) return null;

    const order = activeOrder[0];

    return (
        <>
            <Marker coordinate={{
                latitude: parseFloat(order.driverLatitude),
                longitude: parseFloat(order.driverLongitude)
            }}>
                <View style={{ width: 35, height: 35, borderRadius: 100, backgroundColor: '#FF8800', borderWidth: 2, borderColor: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
                    <View style={{ width: 15, height: 15, borderRadius: 100, backgroundColor: '#FFF' }} />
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
                            <FontAwesome5 name="box" size={14} color="#FFF" />
                        </View>
                    </Marker>
                    <Marker coordinate={{
                        latitude: parseFloat(order.toLatitude),
                        longitude: parseFloat(order.toLongitude)
                    }}>
                        <View style={{ width: 35, height: 35, borderRadius: 100, backgroundColor: '#FF8800', justifyContent: 'center', alignItems: 'center' }}>
                            <Ionicons name="flag" size={14} color="#FFF" />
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
                            <Ionicons name="flag" size={14} color="#FFF" />
                        </View>
                    </Marker>
                </>
            )}
        </>
    );
}

export default ClientRoute;
