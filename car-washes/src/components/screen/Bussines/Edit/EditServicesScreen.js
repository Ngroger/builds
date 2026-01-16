import { FontAwesome6, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View, SafeAreaView, Platform } from 'react-native';
import createStyles from '../../../../styles/ServicesScreenStyle';
import { useTheme } from '../../../../theme/ThemeProvider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

function EditServicesScreen() {
    const navigation = useNavigation();
    const [title, onChangeTitle] = useState('');
    const [price, onChangePrice] = useState('');
    const [services, setServices] = useState([]);
    const route = useRoute();
    const { onChange, data } = route.params;
    const { colors, dark } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        if (data.services) {
            setServices(data.services);
        }
    }, [data.services]);

    const addService = () => {
        if (title && price) {
            setServices([
                ...services,
                {
                    title: title,
                    price: price
                }
            ]);
            // Очистить поля после добавления
            onChangeTitle('');
            onChangePrice('');
        } else {
            alert('Пожалуйста, заполните все поля перед добавлением услуги.');
        }
    };

    const deleteService = (index) => {
        const updatedServices = services.filter((_, i) => i !== index);
        setServices(updatedServices);
    };

    const saveServices = () => {
        if (services.length > 0) {
            onChange("services", services);
            navigation.goBack();
        } else {
            Alert.alert("Предупреждение", "Добавьте хотя бы одну услугу")
        }
    };



    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Профиль</Text>
                    <Text style={styles.subtitle}>Добавить услугу</Text>
                </View>
            </View>
            <ScrollView style={styles.container}>
                {services && (
                    <>
                        {services.map((service, index) => (
                            <View key={index} style={[styles.field, { marginBottom: 12 }]}>
                                <View style={{ padding: 12, width: '100%', borderBottomColor: colors.thinText, borderBottomWidth: 1, flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <Text style={[styles.input, { width: 'auto' }]}>{service.title}</Text>
                                    <TouchableOpacity
                                        onPress={() => deleteService(index)} // Обновленный обработчик нажатия
                                        style={styles.deleteButton}
                                    >
                                        <FontAwesome6 name="trash-can" size={20} color="#fff" />
                                    </TouchableOpacity>
                                </View>
                                <View style={{ padding: 12, flexDirection: 'row', display: 'flex', alignItems: 'flex-end' }}>
                                    <Text style={[styles.input, { width: 'auto' }]}>{service.price} тг</Text>
                                </View>
                            </View>
                        ))}
                    </>
                )}
                <View style={styles.field}>
                    <View style={{ padding: 12, width: '100%', borderBottomColor: colors.thinText, borderBottomWidth: 1 }}>
                        <TextInput
                            style={styles.input}
                            placeholder='Введите услугу'
                            placeholderTextColor={colors.thinText}
                            value={title}
                            onChangeText={(text) => onChangeTitle(text)}
                        />
                    </View>
                    <View style={{ padding: 12 }}>
                        <TextInput
                            style={styles.input}
                            keyboardType='numeric'
                            placeholder='Введите сумму услуги'
                            placeholderTextColor={colors.thinText}
                            value={price}
                            onChangeText={(text) => onChangePrice(text)}
                        />
                    </View>
                </View>
                <TouchableOpacity
                    onPress={addService}
                    disabled={!title || !price}
                    style={
                        !title || !price ?
                            [styles.button, { opacity: 0.5 }] :
                            styles.button
                    }
                >
                    <Text style={styles.buttonText}>Добавить услугу</Text>
                </TouchableOpacity>
            </ScrollView>
            <View style={{ padding: 16, marginBottom: Platform.OS === 'android' && insets.bottom }}>
                <TouchableOpacity onPress={() => saveServices()} style={[styles.button, { marginVertical: 0, borderRadius: 100, padding: 20 }]}>
                    <Text style={styles.buttonText}>Сохранить</Text>
                </TouchableOpacity>
            </View>
            <StatusBar style={dark ? 'light' : 'dark'}/>
        </SafeAreaView>
    );
}

export default EditServicesScreen;
