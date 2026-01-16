import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import * as Location from 'expo-location';
import { useRef, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View, SafeAreaView, Platform } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import darkMapStyle from '../../../../json/darkMapStyle.json'
import createStyles from '../../../../styles/CreateAdScreenStyle';
import { useTheme } from '../../../../theme/ThemeProvider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

function EditAddressScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { onChange, data } = route.params;
    const [address, onChangeAddress] = useState(data.location.address);
    const [coordinates, setCoordinates] = useState({
        longitude: data.location.longitude,
        latitude: data.location.latitude,
    });
    const [placeholders, setPlaceholder] = useState([]);
    const [isPlaceholder, setIsPlaceholder] = useState(false);
    const mapRef = useRef(null);
    const { dark, colors } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaInsets();

    const handleAddressChange = async (address) => {
        console.log('Address input:', address);
        onChangeAddress(address);
        setIsPlaceholder(true);
        const suggestions = await fetchAddressSuggestions(address);
        console.log(suggestions);
        setPlaceholder(suggestions);
    };

    const fetchAddressSuggestions = async (inputText) => {
        try {
            const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(inputText)}&addressdetails=1&limit=5`;

            const response = await fetch(url, {
                headers: {
                    'User-Agent': 'YourAppName/1.0 (your@email.com)' // замени на своё
                }
            });

            if (!response.ok) {
                console.error("Error fetching address suggestions: ", response.statusText);
                return [];
            }

            const data = await response.json();

            if (data && data.length > 0) {
                const suggestions = [];

                for (const item of data) {
                    const latitude = parseFloat(item.lat);
                    const longitude = parseFloat(item.lon);

                    suggestions.push({
                        address: item.display_name,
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

    const selectAddress = (address, long, lat) => {
        onChangeAddress(address);
        setCoordinates({
            longitude: long,
            latitude: lat
        });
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

            onChangeAddress(formattedAddress);
            setCoordinates({
                longitude: location.coords.longitude,
                latitude: location.coords.latitude
            })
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

    const saveChanges = () => {
        if (!address || !coordinates.latitude || !coordinates.longitude) {
            // Покажите сообщение об ошибке или выполните другое действие
            Alert.alert("Предупреждение", "Пожалуйста, заполните все поля")
            return;
        }

        onChange("location.address", address);
        onChange("location.longitude", coordinates.longitude);
        onChange("location.latitude", coordinates.latitude);
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Профиль</Text>
                    <Text style={styles.subtitle}>Адрес</Text>
                </View>
            </View>
            <ScrollView style={styles.container}>
                <Text style={styles.fieldTitle}>Местоположение</Text>
                <View style={styles.field}>
                    <TextInput
                        style={styles.input}
                        placeholder='Введите адрес сервисе'
                        placeholderTextColor="rgba(255, 255, 255, 0.5)"
                        value={address}
                        onChangeText={(text) => handleAddressChange(text)}
                    />
                    {address && isPlaceholder && (
                        <View>
                            {placeholders.map((item, index) => (
                                <TouchableOpacity key={index} onPress={() => selectAddress(item.address, item.longitude, item.latitude)}>
                                    <Text style={styles.address}>{item.address}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}
                </View>
                <MapView
                    ref={mapRef}
                    customMapStyle={dark ? darkMapStyle : []}
                    style={{ height: 200, marginVertical: 6, borderRadius: 20 }}
                    initialRegion={{
                        latitude: coordinates.latitude ? parseFloat(coordinates.latitude) : 43.238949,
                        longitude: coordinates.longitude ? parseFloat(coordinates.longitude) : 76.889709,
                        latitudeDelta: 0.3,
                        longitudeDelta: 0.3,
                    }}
                >
                    {coordinates.latitude && coordinates.longitude && (
                        <Marker
                            coordinate={{
                                latitude: parseFloat(coordinates.latitude),
                                longitude: parseFloat(coordinates.longitude),
                            }}
                        >
                            <View style={styles.marker}>
                                <View style={styles.dot} />
                            </View>
                        </Marker>
                    )}
                </MapView>
                <View>
                    <TouchableOpacity onPress={() => fetchAddress()} style={styles.button}>
                        <Text style={[styles.buttonText, { color: colors.text }]}>Определить по геолокации</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <View style={[styles.buttonContainer, { marginBottom: Platform.OS === 'android' && insets.bottom }]}>
                <TouchableOpacity onPress={() => saveChanges()} style={[styles.button, { backgroundColor: '#0F3DF3', borderRadius: 100, paddingHorizontal: 16 }]}>
                    <Text style={styles.buttonText}>Сохранить</Text>
                </TouchableOpacity>
            </View>
            <StatusBar style={ dark ? 'light' : 'dark'  }/>
        </SafeAreaView>
    );
}

export default EditAddressScreen;
