import { MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity, View, SafeAreaView, Platform } from 'react-native';
import createStyles from '../../../../styles/SalesScreenStyle';
import { useTheme } from '../../../../theme/ThemeProvider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function EditSaleScreen() {
    const navigation = useNavigation();
    const [isOpen, setIsOpen] = useState(false);
    const route = useRoute();
    const { ad } = route.params;
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaInsets();

    const [data, setData] = useState({
        title: ad.sales[0].title,
        description: ad.sales[0].description,
        percent: ad.sales[0].percent,
        service: ad.sales[0].service,
        saleId: ad.sales[0].sale_id
    });

    const handleChangeData = (name, value) => {
        setData(prevData => ({
            ...prevData,
            [name]: value
        }))
    };

    const selectService = (service) => {
        handleChangeData("service", service);
        setIsOpen(false);
    };

    const editSale = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('https://synqar.kz/api/washes/editSale', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title: data.title,
                    description: data.description,
                    percent: data.percent,
                    service: data.service,
                    saleId: data.saleId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                setIsLoading(false),
                    setIsSuccess(true)
            }
        } catch (error) {
            setIsSuccess(false);
            setIsLoading(false)
            console.log("add sale error: ", error);
        }
    };

    const deleteSale = async () => {
        try {
            const response = await fetch('https://synqar.kz/api/washes/deleteSale', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    saleId: data.saleId,
                    washId: ad.info.washId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                navigation.goBack();
            }
        } catch (error) {
            console.log("delete sale error: ", error);
        }
    };

    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>{ad.info.title}</Text>
                    <Text style={styles.subtitle}>Редактирование акции</Text>
                </View>
            </View>
            <ScrollView style={styles.container}>
                <View style={styles.field}>
                    <TextInput
                        style={styles.input}
                        placeholder='Добавить заголовок акции'
                        placeholderTextColor={colors.thinText}
                        value={data.title}
                        onChangeText={(text) => handleChangeData("title", text)}
                    />
                </View>
                <Text style={styles.fieldTitle}>Описание</Text>
                <View style={styles.field}>
                    <TextInput
                        multiline={true}
                        style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
                        placeholder='Добавить описание акции'
                        placeholderTextColor={colors.thinText}
                        value={data.description}
                        onChangeText={(text) => handleChangeData("description", text)}
                    />
                </View>
                {!isOpen ? (
                    <View style={styles.serviceField}>
                        <TouchableOpacity onPress={() => setIsOpen(!isOpen)} style={styles.serviceFieldContainer}>
                            <Text style={[styles.input, { opacity: 0.5 }]}>{data.service}</Text>
                            <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
                                <MaterialIcons name="keyboard-arrow-down" size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </TouchableOpacity>
                        <View style={{ padding: 12 }}>
                            <TextInput
                                keyboardType='numeric'
                                style={styles.input}
                                placeholderTextColor={colors.thinText}
                                placeholder='Введите скидку'
                                value={data.percent.toString()}  // Преобразуем значение к строке
                                onChangeText={(text) => handleChangeData("percent", text)}
                            />
                        </View>
                    </View>
                ) : (
                    <View style={styles.field}>
                        <TouchableOpacity onPress={() => setIsOpen(!isOpen)} style={[styles.serviceFieldContainer, { padding: 0, borderBottomWidth: isOpen ? 0 : 1 }]}>
                            <Text style={[styles.input, { color: colors.thinText }]}>Выберите услугу</Text>
                            <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
                                <MaterialIcons name="keyboard-arrow-up" size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </TouchableOpacity>
                        <View style={{ marginTop: 6 }}>
                            {ad.services.map((item, index) => (
                                <TouchableOpacity onPress={() => selectService(item.title)} key={index}>
                                    <Text style={[styles.input, { paddingVertical: 6 }]}>{item.title}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}
            </ScrollView>
            <View style={[styles.container, { paddingVertical: 16, paddingBottom: Platform.OS === 'android' && insets.bottom }]}>
                <TouchableOpacity
                    onPress={() => deleteSale()}
                    style={[styles.button, { borderRadius: 100 }]}
                >
                    <Text style={[styles.buttonText, { color: colors.text }]}>Удалить</Text>
                </TouchableOpacity>
                {isSuccess ? (
                    <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.button, { borderRadius: 100, marginTop: 16, backgroundColor: '#3ad11f', borderWidth: 0 }]}>
                        <Text style={styles.buttonText}>Готово</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity
                        onPress={() => editSale()}
                        disabled={!data.title || !data.description || !data.percent || !data.service}
                        style={
                            !data.title || !data.description || !data.percent || !data.service ?
                                [styles.button, { borderRadius: 100, marginTop: 16, backgroundColor: '#0F3DF3', opacity: 0.5 }] :
                                [styles.button, { borderRadius: 100, marginTop: 16, backgroundColor: '#0F3DF3' }]
                        }
                    >
                        {isLoading ? (
                            <ActivityIndicator size="large" color="#FFF" />
                        ) : (
                            <Text style={styles.buttonText}>Сохранить</Text>
                        )}
                    </TouchableOpacity>
                )}
            </View>

        </SafeAreaView>
    )
};

export default EditSaleScreen;
