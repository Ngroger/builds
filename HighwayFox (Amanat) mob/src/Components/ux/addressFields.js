import { FontAwesome, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { useState } from 'react';
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/PlacingAnOrderScreenStyle';

const AddressFields = ({ setLongitudeFrom, setLatitudeFrom, setLongitudeTo, setLatitudeTo, to, from, onChangeTo, onChangeFrom }) => {
    const navigate = useNavigation();

    const [isFromPlaceholder, setIsFromPlaceholder] = useState(false);
    const [fromPlaceholderes, setFromPlaceholderes] = useState([]);

    const [isToPlaceholder, setIsToPlaceholder] = useState(false);
    const [toPlaceholderes, setToPlaceholderes] = useState([]);

    const handleOnChangeTo = async (text) => {
        onChangeTo(text);
        setIsToPlaceholder(true); // Установить состояние true при вводе текста
        const suggestions = await fetchAddressSuggestions(text);
        setToPlaceholderes(suggestions);

    };

    const handleOnChangeFrom = async (text) => {
        onChangeFrom(text);
        setIsFromPlaceholder(true); // Установить состояние true при вводе текста
        const suggestions = await fetchAddressSuggestions(text);
        setFromPlaceholderes(suggestions);
    };

    const fetchAddressSuggestions = async (inputText) => {
        try {
            if (!inputText || inputText.length < 3) return [];

            const encoded = encodeURIComponent(inputText);
            const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${encoded}&limit=5`;

            const response = await axios.get(url, {
                headers: {
                    'Accept-Language': 'ru',
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
                }
            });

            if (!response.data || response.data.length === 0) return [];

            return response.data.map((item) => ({
                address: item.display_name,
                latitude: parseFloat(item.lat),
                longitude: parseFloat(item.lon)
            }));
        } catch (error) {
            console.error('OSM error:', error);
            return [];
        }
    };


    const handleFocusTo = () => {
        setIsToPlaceholder(true);
        setIsFromPlaceholder(false);
    };

    const handleFocusFrom = () => {
        setIsToPlaceholder(false);
        setIsFromPlaceholder(true);
    };

    const handleBlurTo = () => {
        if (!to) setIsToPlaceholder(false);
    };

    const handleBlurFrom = () => {
        if (!from) setIsFromPlaceholder(false);
    };

    const renderItemFrom = ({ item }) => (
        <TouchableOpacity onPress={() => { onChangeFrom(item.address); setIsFromPlaceholder(false); setLongitudeFrom(item.longitude); setLatitudeFrom(item.latitude); }}>
            <View style={{ borderBottomWidth: 0.5, width: '100%', paddingVertical: 12, borderBottomColor: '#dfdee7' }}>
                <Text style={{ color: '#aba9b9', fontSize: 18, marginLeft: 24 }}>{item.address}</Text>
            </View>
        </TouchableOpacity>
    );

    const renderItemTo = ({ item }) => (
        <TouchableOpacity onPress={() => { onChangeTo(item.address); setIsToPlaceholder(false); setLongitudeTo(item.longitude); setLatitudeTo(item.latitude); }}>
            <View style={{ borderBottomWidth: 0.5, width: '100%', paddingVertical: 12, borderBottomColor: '#dfdee7' }}>
                <Text style={{ color: '#aba9b9', fontSize: 18, marginLeft: 24 }}>{item.address}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <>
            <View style={{ paddingHorizontal: 24 }}>
                <View style={styles.fieldsContainer}>
                    <View style={styles.fromContainer}>
                        <View style={styles.icon}>
                            <FontAwesome5 name="box" size={16} color="#FFF" />
                        </View>
                        <TextInput value={from} onChangeText={handleOnChangeFrom} style={styles.input} placeholder='Откуда*' placeholderTextColor='#ABA9B9' onBlur={handleBlurFrom} onFocus={handleFocusFrom} />
                        <TouchableOpacity onPress={() => navigate.navigate('MapScreen', { setLongitude: setLongitudeFrom, setLatitude: setLatitudeFrom, setAddress: onChangeFrom, title: 'Откуда', cleanPlaceholder: setIsFromPlaceholder })} style={{ marginLeft: 10 }}>
                            <Text style={styles.mapButton}>Карта</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ width: '100%', height: 0.5, backgroundColor: '#ABA9B9', marginTop: 10, marginBottom: 10 }} />
                    <View style={styles.toContainer}>
                        <View style={styles.icon}>
                            <FontAwesome name="flag" size={20} color="#FFF" />
                        </View>
                        <TextInput value={to} onChangeText={handleOnChangeTo} style={styles.input} placeholder='Куда*' placeholderTextColor='#ABA9B9' onBlur={handleBlurTo} onFocus={handleFocusTo} />
                        <TouchableOpacity onPress={() => navigate.navigate('MapScreen', { setLongitude: setLongitudeTo, setLatitude: setLatitudeTo, setAddress: onChangeTo, title: 'Куда', cleanPlaceholder: setIsToPlaceholder })} style={{ marginLeft: 10 }}>
                            <Text style={styles.mapButton}>Карта</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {isFromPlaceholder && (
                <FlatList
                    style={{ paddingHorizontal: 24 }}
                    data={fromPlaceholderes}
                    renderItem={renderItemFrom}
                    keyExtractor={(item, index) => index.toString()}
                />
            )}

            {isToPlaceholder && (
                <FlatList
                    style={{ paddingHorizontal: 24 }}
                    data={toPlaceholderes}
                    renderItem={renderItemTo}
                    keyExtractor={(item, index) => index.toString()}
                />
            )}
        </>
    )
};

export default AddressFields;