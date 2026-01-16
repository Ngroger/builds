import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/CountOfWorkersStyle';

function TypeOfVehicleOrder({ select, vehicle, title }) {
    const [isOpen, setIsOpen] = useState(false);
    const [data, setData] = useState([]);

    useEffect(() => {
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

        fetchTypesOfVehicle();
    }, [])

    return (
        <View style={isOpen ? [styles.selectorField, { borderRadius: 32 }] : styles.selectorField}>
            <TouchableOpacity onPress={() => setIsOpen(!isOpen)} style={isOpen ? [styles.activeSelectorContent, { padding: 10 }] : [styles.selectorContent, { padding: 10 }]}>
                <Text style={[styles.input, { width: 250, fontSize: 18 }]}>
                    {vehicle ? vehicle : 'Вид транспорта*'}
                </Text>
                <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
                    <MaterialIcons name={isOpen ? "keyboard-arrow-up" : "keyboard-arrow-down"} size={24} color="#FF8800" />
                </TouchableOpacity>
            </TouchableOpacity>
            {isOpen && (
                <>
                    {data.map((item, index) => (
                        <TouchableOpacity onPress={() => (select(`${item.name}`), setIsOpen(false))} key={index} style={styles.selectContainer}>
                            <Text style={styles.selectTitle}>{item.name}</Text>
                            <TouchableOpacity onPress={() => (select(`${item.name}`), setIsOpen(false))} style={vehicle === item.name ? styles.activeSelectButton : styles.selectButton}>
                                <Feather name="check" size={16} color="white" />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    ))}
                </>
            )}
        </View>
    )
}

export default TypeOfVehicleOrder;