import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/CountOfWorkersStyle';

function CountOfWorkers({ select, count, title }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <View style={isOpen ? [styles.selectorField, { borderRadius: 32 }] : styles.selectorField}>
            <TouchableOpacity onPress={() => setIsOpen(!isOpen)} style={isOpen ? [styles.activeSelectorContent, { padding: 10 }] : [styles.selectorContent, { padding: 10 }]}>
                <Text style={[styles.input, { width: 250, fontSize: 18, fontWeight: '400' }]}>
                    {count ? count + ' человек' : title}
                </Text>
                <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
                    <MaterialIcons name={isOpen ? "keyboard-arrow-up" : "keyboard-arrow-down"} size={24} color="#FF8800" />
                </TouchableOpacity>
            </TouchableOpacity>
            {isOpen && (
                <>
                    <TouchableOpacity onPress={() => (select(1), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>1 человек</Text>
                        <TouchableOpacity onPress={() => (select(1), setIsOpen(false))} style={count === 1 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => (select(2), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>2 человека</Text>
                        <TouchableOpacity onPress={() => (select(2), setIsOpen(false))} style={count === 2 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => (select(3), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>3 человека</Text>
                        <TouchableOpacity onPress={() => (select(3), setIsOpen(false))} style={count === 3 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => (select(4), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>4 человека</Text>
                        <TouchableOpacity onPress={() => (select(4), setIsOpen(false))} style={count === 4 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => (select(5), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>5 людей</Text>
                        <TouchableOpacity onPress={() => (select(5), setIsOpen(false))} style={count === 5 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => (select(6), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>6 людей</Text>
                        <TouchableOpacity onPress={() => (select(6), setIsOpen(false))} style={count === 6 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => (select(7), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>7 людей</Text>
                        <TouchableOpacity onPress={() => (select(7), setIsOpen(false))} style={count === 7 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => (select(8), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>8 людей</Text>
                        <TouchableOpacity onPress={() => (select(8), setIsOpen(false))} style={count === 8 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => (select(9), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>9 людей</Text>
                        <TouchableOpacity onPress={() => (select(9), setIsOpen(false))} style={count === 9 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => (select(10), setIsOpen(false))} style={styles.selectContainer}>
                        <Text style={styles.selectTitle}>10 людей</Text>
                        <TouchableOpacity onPress={() => (select(10), setIsOpen(false))} style={count === 10 ? styles.activeSelectButton : styles.selectButton}>
                            <Feather name="check" size={16} color="white" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                </>
            )}
        </View>
    )
}

export default CountOfWorkers;