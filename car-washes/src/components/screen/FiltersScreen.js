import { FontAwesome, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import createStyles from '../../styles/FiltersScreen';
import { useTheme } from '../../theme/ThemeProvider';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function FiltersScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { colors, dark } = useTheme();
    const styles = createStyles(colors);
    const { onChange, data, clearAds } = route.params;
    const insets = useSafeAreaInsets();

    const services = [
        "Мойка кузова", "Мойка салона", "Чистка колес и дисков",
        "Нанесение воска", "Полировка кузова", "Промывка двигателя",
        "Удаление вмятин и царапин", "Дополнительные услуги"
    ];
    const cities = [
        { name: "Алматы", latitude: "43.238949", longitude: "76.889709" },
        { name: "Астана", latitude: "51.169392", longitude: "71.449074" },
        { name: "Шымкент", latitude: "42.341742", longitude: "69.590099" },
        { name: "Караганда", latitude: "49.806042", longitude: "73.085632" },
        { name: "Актобе", latitude: "50.283937", longitude: "57.167042" },
        { name: "Тараз", latitude: "42.899999", longitude: "71.366669" },
        { name: "Павлодар", latitude: "52.283333", longitude: "76.966667" },
        { name: "Усть-Каменогорск", latitude: "49.971432", longitude: "82.605118" },
        { name: "Семей", latitude: "50.411903", longitude: "80.22765" },
        { name: "Атырау", latitude: "47.116667", longitude: "51.883333" },
        { name: "Костанай", latitude: "53.21435", longitude: "63.62463" },
        { name: "Кызылорда", latitude: "44.848831", longitude: "65.482269" },
        { name: "Уральск", latitude: "51.233334", longitude: "51.366669" },
        { name: "Петропавловск", latitude: "54.87278", longitude: "69.130279" },
        { name: "Актау", latitude: "43.650002", longitude: "51.166672" },
        { name: "Темиртау", latitude: "50.054931", longitude: "72.964256" },
        { name: "Туркестан", latitude: "43.297337", longitude: "68.257781" },
        { name: "Кокшетау", latitude: "53.283333", longitude: "69.383331" },
        { name: "Талдыкорган", latitude: "45.015556", longitude: "78.373894" },
        { name: "Экибастуз", latitude: "51.725032", longitude: "75.318382" },
        { name: "Рудный", latitude: "52.97213", longitude: "63.116772" },
        { name: "Жезказган", latitude: "47.787979", longitude: "67.706291" },
        { name: "Балхаш", latitude: "46.848062", longitude: "74.995025" },
        { name: "Каскелен", latitude: "43.206032", longitude: "76.62468" },
        { name: "Кентау", latitude: "43.516483", longitude: "68.514374" },
        { name: "Сатпаев", latitude: "47.95306", longitude: "67.601944" }
    ];
    const radius = [
        { name: "0 - 1 км", value: "0-1" },
        { name: "1 - 2 км", value: "1-2" },
        { name: "2 - 5 км", value: "2-5" },
        { name: "5 - 8 км", value: "5-8" },
        { name: "8 - 15 км", value: "8-15" }
    ];

    const [isSave, setIsSave] = useState(false);

    const [filters, setFilters] = useState({
        price: {
            from: data.price.from || "",
            to: data.price.to || ""
        },
        isOpen: data.isOpen || false,
        isFullDay: data.isFullDay || false,
        radius: data.radius || "",
        rate: data.rate || "",
        services: data.services || [],
        city: {
            name: data.city.name || "",
            longitude: data.city.longitude || "",
            latitude: data.city.latitude || ""
        }
    });

    const handleChangeFilters = (name, value) => {
        setFilters(prevFilters => {
            const newFilters = { ...prevFilters };
            const keys = name.split('.');

            if (keys.length > 1) {
                let current = newFilters;
                keys.forEach((key, index) => {
                    if (index === keys.length - 1) {
                        current[key] = value;
                    } else {
                        if (!current[key]) {
                            current[key] = {};
                        }
                        current = current[key];
                    }
                });
            } else {
                if (name === 'services') {
                    const serviceIndex = newFilters.services.indexOf(value);
                    if (serviceIndex > -1) {
                        newFilters.services.splice(serviceIndex, 1);
                    } else {
                        newFilters.services.push(value);
                    }
                } else {
                    newFilters[name] = value;
                }
            }

            return newFilters;
        });
    };

    useEffect(() => {
        const isFiltersChanged = JSON.stringify(filters) !== JSON.stringify(data);
        setIsSave(isFiltersChanged);
    }, [filters, data]);

    const renderStars = (count) => {
        return Array.from({ length: count }).map((_, index) => (
            <FontAwesome
                style={index > 0 && { marginLeft: 12 }}
                key={index}
                name="star"
                size={24}
                color={count === filters.rate ? "rgba(255, 255, 255, 1)" : colors.thinText}
            />
        ));
    };

    const selectCity = (name, lat, long) => {
        handleChangeFilters("city.name", name);
        handleChangeFilters("city.latitude", lat);
        handleChangeFilters("city.longitude", long);
    };

    const saveFilters = () => {
        if (isSave) {
            onChange(filters);
            clearAds([]);
            navigation.goBack();
        }
    };

    const clearFilters = () => {
        const defaultFilters = {
            price: { from: "", to: "" },
            isOpen: false,
            isFullDay: false,
            radius: "",
            rate: "",
            services: [],
            city: { name: "", longitude: "", latitude: "" }
        };

        setFilters(defaultFilters);
        onChange(defaultFilters);
        navigation.goBack();
    };


    return (
        <View style={[styles.background]}>
            <View style={[styles.header, { marginTop: insets.top }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Фильтры</Text>
                </View>
                <TouchableOpacity onPress={() => clearFilters()} style={styles.clearButton}>
                    <Text style={styles.clearButtonText}>Очистить</Text>
                </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={{ paddingBottom: 48 }} style={styles.container}>
                <View>
                    <Text style={styles.infoTitle}>Средний чек</Text>
                    <View style={{ width: '100%', flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                        <View style={[styles.field, { width: '45%' }]}>
                            <TextInput
                                placeholderTextColor={colors.thinText}
                                style={styles.input} placeholder='0 тг'
                                value={filters?.price?.from}
                                onChangeText={(text) => handleChangeFilters("price.from", text)}
                                keyboardType='numeric'
                            />
                        </View>
                        <View style={styles.line} />
                        <View style={[styles.field, { width: '45%' }]}>
                            <TextInput
                                placeholderTextColor={colors.thinText}
                                style={styles.input} placeholder='0 тг'
                                value={filters?.price?.to}
                                onChangeText={(text) => handleChangeFilters("price.to", text)}
                                keyboardType='numeric'
                            />
                        </View>
                    </View>
                </View>
                <View style={styles.switchContainer}>
                    <Text style={[styles.switchTitle, { color: colors.text }]}>Открытые</Text>
                    <TouchableOpacity
                        onPress={() => handleChangeFilters("isOpen", !filters.isOpen)}
                        style={filters.isOpen ?
                            styles.activeSwitch :
                            styles.switch
                        }
                    >
                        <View style={styles.dot} />
                    </TouchableOpacity>
                </View>
                <View style={styles.switchContainer}>
                    <Text style={[styles.switchTitle, { color: colors.text }]}>Круглосуточные</Text>
                    <TouchableOpacity
                        onPress={() => handleChangeFilters("isFullDay", !filters.isFullDay)}
                        style={filters.isFullDay ?
                            styles.activeSwitch :
                            styles.switch
                        }
                    >
                        <View style={styles.dot} />
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: 16 }}>
                    <Text style={styles.infoTitle}>В радиусе</Text>
                    <View style={styles.selectorContainer}>
                        {radius.map((item, index) => (
                            <TouchableOpacity
                                onPress={() => handleChangeFilters("radius", item.value)}
                                key={index}
                                style={item.value === filters.radius ?
                                    [styles.selector, { backgroundColor: '#0F3DF3' }] :
                                    styles.selector
                                }
                            >
                                <Text
                                    style={item.value === filters.radius ?
                                        [styles.selectorText, { color: 'rgba(255, 255, 255, 1)' }] :
                                        styles.selectorText
                                    }
                                >
                                    {item.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                <View style={{ marginTop: 16 }}>
                    <Text style={styles.infoTitle}>Рейтинг</Text>
                    <View style={styles.selectorContainer}>
                        {[2, 3, 4, 5].map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={
                                    item === filters.rate ?
                                        [styles.selector, { flexDirection: 'row', display: 'flex', alignItems: 'center', backgroundColor: '#0F3DF3' }] :
                                        [styles.selector, { flexDirection: 'row', display: 'flex', alignItems: 'center' }]
                                }
                                onPress={() => handleChangeFilters("rate", item)}
                            >
                                {renderStars(item)}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                <View style={{ marginTop: 16 }}>
                    <Text style={styles.infoTitle}>Услуги</Text>
                    <View style={styles.selectorContainer}>
                        {services.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={
                                    filters.services.includes(item) ?
                                        [styles.selector, { backgroundColor: '#0F3DF3' }] :
                                        styles.selector
                                }
                                onPress={() => handleChangeFilters("services", item)}
                            >
                                <Text style={filters.services.includes(item) ? [styles.selectorText, { color: 'rgba(255, 255, 255, 1)' }] : styles.selectorText}>{item}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                <View style={{ marginTop: 16 }}>
                    <Text style={styles.infoTitle}>Город</Text>
                    <View style={styles.selectorContainer}>
                        {cities.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={
                                    item.name === filters.city.name ?
                                        [styles.selector, { backgroundColor: '#0F3DF3' }] :
                                        styles.selector
                                }
                                onPress={() => selectCity(item.name, item.latitude, item.longitude)}
                            >
                                <Text style={item.name === filters.city.name ? [styles.selectorText, { color: 'rgba(255, 255, 255, 1)' }] : styles.selectorText}>{item.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                <TouchableOpacity disabled={!isSave} onPress={saveFilters} style={isSave ? styles.button : [styles.button, { opacity: 0.5 }]}>
                    <Text style={styles.buttonText}>Сохранить</Text>
                </TouchableOpacity>
                <View style={{ marginBottom: 36 }} />
            </ScrollView>
            <StatusBar style={dark ? 'light' : 'dark'}/>
        </View>
    )
};

export default FiltersScreen;
