import { useState } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import styles from '../../styles/Registration/RegistrationScreenStyle';
import RegistrationClient from '../ux/RegistrationClient';
import RegistrationDriver from '../ux/RegistrationDriver';
import { StatusBar } from 'expo-status-bar';

function RegistrationScreen({ route }) {
    const [methodRegistration, setMethodRegistration] = useState('Client');
    const { phone, password } = route.params || {};

    return (
        <View style={styles.background}>
            <View style={styles.container}>
                <Text style={styles.title}>Регистрация</Text>

                <View style={styles.methodRegistration}>
                    <TouchableOpacity
                        onPress={() => setMethodRegistration('Client')}
                        style={methodRegistration === 'Client' ? styles.methodButtonActive : styles.methodButton}
                    >
                        <Text style={styles.methodButtonText}>Заказчик</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => setMethodRegistration('Driver')}
                        style={methodRegistration === 'Driver' ? styles.methodButtonActive : styles.methodButton}
                    >
                        <Text style={styles.methodButtonText}>Водитель</Text>
                    </TouchableOpacity>
                </View>

                {methodRegistration === 'Client' ? (
                    <RegistrationClient phoneNumber={phone} password={password} />
                ) : (
                    <RegistrationDriver phoneNumber={phone} password={password} />
                )}
            </View>
            <StatusBar style='dark' />
        </View>
    );
}

export default RegistrationScreen;
