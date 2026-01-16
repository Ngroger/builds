import { Feather, SimpleLineIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/TypeOfCargoStyle';

function TypesOfCargo({ types, onClose, isOpen, select }) {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchMaterials = async () => {
            try {
                const response = await fetch('https://amanat-global.garcom.kz/api-getMaterials');
                const responseData = await response.json();
                if (responseData.data && Array.isArray(responseData.data)) {
                    setData(responseData.data);
                } else {

                }
            } catch (error) {

            }
        };

        fetchMaterials();
    }, []);

    return (
        <View style={isOpen ? [styles.selectorField, { borderRadius: 32 }] : styles.selectorField}>
            <TouchableOpacity onPress={onClose} style={isOpen ? styles.activeSelectorContent : styles.selectorContent}>
                <Text style={[styles.input, { width: 250 }]}>
                    {types.length !== 0 ? types.join(', ') : 'Категории грузов'}
                </Text>
                <TouchableOpacity onPress={onClose}>
                    <SimpleLineIcons name={isOpen ? 'arrow-up' : 'arrow-down'} size={16} color="#FF8800" />
                </TouchableOpacity>
            </TouchableOpacity>
            {isOpen && (
                <>
                    <>
                        {data.map((item, index) => (
                            <TouchableOpacity key={index} onPress={() => select(`${item.name}`)} style={styles.selectContainer}>
                                <Text style={styles.selectTitle}>{item.name}</Text>
                                <TouchableOpacity onPress={() => select(`${item.name}`)} style={types.includes(`${item.name}`) ? styles.activeSelectButton : styles.selectButton}>
                                    <Feather name="check" size={16} color="white" />
                                </TouchableOpacity>
                            </TouchableOpacity>
                        ))}
                    </>
                </>
            )}
        </View>
    )
};

export default TypesOfCargo;