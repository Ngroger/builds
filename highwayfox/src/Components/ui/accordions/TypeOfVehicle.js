import { Feather, SimpleLineIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/TypeOfVehicleStyle';

function TypeOfVehicle({ vehicle, onClose, isOpen, select }) {
    const [data, setData] = useState([]);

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

    return (
        <View style={isOpen ? [styles.selectorField, { borderRadius: 32 }] : styles.selectorField}>
            <TouchableOpacity onPress={onClose} style={isOpen ? styles.activeSelectorContent : styles.selectorContent}>
                <Text style={[styles.input, { width: 250 }]}>
                    {vehicle ? vehicle : 'Тип машины'}
                </Text>
                <TouchableOpacity onPress={onClose}>
                    <SimpleLineIcons name={isOpen ? 'arrow-up' : 'arrow-down'} size={16} color="#FF8800" />
                </TouchableOpacity>
            </TouchableOpacity>
            {isOpen && (
                <>
                    {data.map((type, index) => (
                        <TouchableOpacity onPress={() => select(`${type.name}`)} key={index} style={styles.selectContainer}>
                            <Text style={styles.selectTitle}>{type.name}</Text>
                            <TouchableOpacity onPress={() => select(`${type.name}`)} style={vehicle === type.name ? styles.activeSelectButton : styles.selectButton}>
                                {vehicle === type.name && <Feather name="check" size={16} color="white" />}
                            </TouchableOpacity>
                        </TouchableOpacity>
                    ))}
                </>
            )}
        </View>
    )
};

export default TypeOfVehicle;