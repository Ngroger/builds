import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/EditVehicleStyle';

function EditVehicleScreen() {
    const navigate = useNavigation();
    const route = useRoute();
    const { vehicle, userId } = route.params;
    const [vehicleType, setIsVehicle] = useState(vehicle);
    const [data, setData] = useState([]);

    const onChangeVehicle = (category) => {
        setIsVehicle(category);
    }

    useEffect(() => {
        fetchTypesOfVehicle();
    }, [data]);

    const fetchTypesOfVehicle = async () => {
        try {
            const response = await fetch('https://amanat-global.garcom.kz/api-getTypesOfVehicle');
            const responseData = await response.json();
            if (responseData.data && Array.isArray(responseData.data)) {
                setData(responseData.data);
            } else {

            }
        } catch (error) {

        }
    };

    const updateVehicleType = async () => {
        const url = `https://amanat-global.garcom.kz/api-updateVehicleType/${userId}/${vehicleType}`;

        try {
            const response = await fetch(url, {
                method: 'PUT'
            });

            if (!response.ok) {
                throw new Error('Ошибка сети: ' + response.status);
            }

            const data = await response.text();
            navigate.goBack(); // Возвращение на экран CabinetScreen
            return data;
        } catch (error) {
            console.error('Ошибка при обновлении типа транспорта:', error);
            throw error;
        }
    }

    return (
        <View style={styles.background}>
            <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigate.goBack()}>
                    <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
                </TouchableOpacity>
                <Text style={styles.title}>Изменить вид транспорт</Text>
            </TouchableOpacity>
            <View style={{ marginTop: 86 }}>
                <Text style={styles.subtitle}>Выберите новый вид транспорта</Text>
                <ScrollView style={{ paddingHorizontal: 24 }}>
                    {data.map((type, index) => (
                        <View key={index} style={styles.selectContainer}>
                            <Text style={styles.selectTitle}>{type.name}</Text>
                            {vehicleType === type.name ? (
                                <TouchableOpacity style={styles.selectButton}>
                                    <View style={styles.dot} />
                                </TouchableOpacity>
                            ) : (
                                <TouchableOpacity onPress={() => onChangeVehicle(type.name)} style={styles.selectButton}>

                                </TouchableOpacity>
                            )}
                        </View>
                    ))}
                    <TouchableOpacity onPress={updateVehicleType} style={styles.addCardButton}>
                        <Text style={styles.buttonText}>Подтвердить</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        </View>
    )
};

export default EditVehicleScreen;