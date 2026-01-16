import { AntDesign, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
import { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/CalculatorStyle';

function Calculator({ onClose, tabs, setTabs }) {
    const [isConfrim, setIsConfrim] = useState(false);
    const navigation = useNavigation();
    const [long, onChangeLong] = useState();
    const [width, onChangeWidth] = useState();
    const [height, onChangeHeight] = useState();
    const [volume, setVolume] = useState();
    const [countOfBoxes, onChangeCountOfBoxes] = useState();

    const addTab = () => {
        const newTab = [`${volume} м3`, long, width, height, countOfBoxes];
        setTabs([...tabs, newTab]);
        onChangeLong();
        onChangeHeight();
        onChangeWidth();
        onChangeCountOfBoxes();
    }

    const removeTab = (indexToRemove) => {
        setTabs(tabs.filter((_, index) => index !== indexToRemove));
    };

    useEffect(() => {
        setIsConfrim(false);
        const calculateVolume = () => {
            // Проверяем, что все необходимые значения заполнены
            if (long && width && height && countOfBoxes) {
                // Преобразуем введенные значения в числа
                const parsedLong = parseFloat(long);
                const parsedWidth = parseFloat(width);
                const parsedHeight = parseFloat(height);
                const parsedCountOfBoxes = parseFloat(countOfBoxes);

                // Вычисляем объем коробки
                const boxVolume = parsedLong * parsedWidth * parsedHeight;
                const boxVolumeInMeters = boxVolume / (100 * 100 * 100);
                // Задаем объем коробки в состоянии
                setVolume(boxVolumeInMeters);
                setIsConfrim(true);
            } else {
                // Если не все значения заполнены, сбрасываем объем в null
                setVolume(null);
            }
        };

        // Вызываем функцию для вычисления объема при каждом изменении значений
        calculateVolume();
    }, [long, width, height, countOfBoxes]);

    return (
        <BlurView intensity={10} style={styles.background}>
            <View style={styles.container}>
                <View style={styles.tabsContainer}>
                    {tabs.map((tab, index) => (
                        <View style={styles.tabs} key={index}>
                            <Text style={styles.tabsText}>{tab[0]}</Text>
                            <TouchableOpacity style={styles.closeTab} onPress={() => removeTab(index)}>
                                <AntDesign name="close" size={16} color="#412300" />
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                    <Ionicons name="close" size={32} color="#000" />
                </TouchableOpacity>
                <View style={{ marginTop: 24 }}>
                    <Text style={styles.title}>Калькулятор коробок</Text>
                </View>
                <View style={styles.inputField}>
                    <TextInput value={long} onChangeText={onChangeLong} keyboardType='numeric' style={styles.input} placeholder='Длина коробки (см)' placeholderTextColor='#ABA9B9' />
                </View>
                <View style={styles.inputField}>
                    <TextInput value={width} onChangeText={onChangeWidth} keyboardType='numeric' style={styles.input} placeholder='Ширина коробки (см)' placeholderTextColor='#ABA9B9' />
                </View>
                <View style={styles.inputField}>
                    <TextInput value={height} onChangeText={onChangeHeight} keyboardType='numeric' style={styles.input} placeholder='Высота коробки (см)' placeholderTextColor='#ABA9B9' />
                </View>
                <View style={styles.inputField}>
                    <TextInput value={countOfBoxes} onChangeText={onChangeCountOfBoxes} keyboardType='numeric' style={styles.input} placeholder='Количество коробок' placeholderTextColor='#ABA9B9' />
                </View>
                <View style={styles.volumeContainer}>
                    <Text style={styles.volumeTitle}>Объем</Text>
                    <Text style={styles.volumeCount}>{volume ? volume + ' м3' : 'N'}</Text>
                </View>
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity onPress={onClose} disabled={tabs.length == 0} style={tabs.length != 0 ? styles.acceptButton : [styles.acceptButton, { backgroundColor: 'rgba(255, 136, 0, 0.5)' }]}>
                        <Text style={styles.buttonText}>Принять</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={addTab} disabled={!isConfrim} style={isConfrim === true ? styles.addButton : [styles.addButton, { backgroundColor: 'rgba(255, 136, 0, 0.5)' }]}>
                        <FontAwesome5 name="plus" size={32} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>
        </BlurView>
    )
};

export default Calculator;