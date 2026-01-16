import { FontAwesome, FontAwesome5, FontAwesome6, Ionicons, MaterialCommunityIcons, MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../../styles/CreateOrder/SelectCategoryStyle';

function SelectCategoryScreen() {
    const navigation = useNavigation();
    const [category, setCategory] = useState('');
    const route = useRoute();
    const { searching } = route.params;
    const insets = useSafeAreaInsets();

    const toggleCategory = (Category) => {
        setCategory(Category);
    }
    return (
        <View style={styles.background}>
            <View style={styles.navbar}>
                <TouchableOpacity style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }} onPress={() => navigation.goBack()}>
                    <SimpleLineIcons style={{ left: -90 }} name="arrow-left" size={18} color="#412300" />
                    <Text style={styles.title}>Выбор категории</Text>
                </TouchableOpacity>
            </View>
            <ScrollView style={{ height: '100%' }}>
                <View style={styles.cardContainer}>
                    <TouchableOpacity onPress={() => toggleCategory('Отдельная машина')} style={category === 'Отдельная машина' ? styles.activeCard : styles.card}>
                        <Ionicons name="car-sport" size={64} color={category === 'Отдельная машина' ? "#FFF" : "#FF8800"} />
                        <Text style={category === 'Отдельная машина' ? [styles.titleCategory, { color: '#FFF' }] : styles.titleCategory}>Отдельная машина</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => toggleCategory('Строительные грузы')} style={category === 'Строительные грузы' ? styles.activeCard : styles.card}>
                        <MaterialCommunityIcons name="truck-cargo-container" size={64} color={category === 'Строительные грузы' ? "#FFF" : "#FF8800"} />
                        <Text style={category === 'Строительные грузы' ? [styles.titleCategory, { color: '#FFF' }] : styles.titleCategory}>Строительные грузы</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.cardContainer, { marginTop: 0 }]}>
                    <TouchableOpacity onPress={() => toggleCategory('Коммерческие грузы')} style={category === 'Коммерческие грузы' ? styles.activeCard : styles.card}>
                        <FontAwesome5 name="hands" size={64} color={category === 'Коммерческие грузы' ? "#FFF" : "#FF8800"} />
                        <Text style={category === 'Коммерческие грузы' ? [styles.titleCategory, { color: '#FFF' }] : styles.titleCategory}>Коммерческие грузы</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => toggleCategory('Транспорт и запчасти')} style={category === 'Транспорт и запчасти' ? styles.activeCard : styles.card}>
                        <FontAwesome name="gear" size={64} color={category === 'Транспорт и запчасти' ? "#FFF" : "#FF8800"} />
                        <Text style={category === 'Транспорт и запчасти' ? [styles.titleCategory, { color: '#FFF' }] : styles.titleCategory}>Транспорт и запчасти</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.cardContainer, { marginTop: 0 }]}>
                    <TouchableOpacity onPress={() => toggleCategory('Сыпучие грузы')} style={category === 'Сыпучие грузы' ? styles.activeCard : styles.card}>
                        <FontAwesome5 name="boxes" size={64} color={category === 'Сыпучие грузы' ? "#FFF" : "#FF8800"} />
                        <Text style={category === 'Сыпучие грузы' ? [styles.titleCategory, { color: '#FFF' }] : styles.titleCategory}>Сыпучие грузы</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => toggleCategory('Спец. грузы и другое')} style={category === 'Спец. грузы и другое' ? styles.activeCard : styles.card}>
                        <SimpleLineIcons name="chemistry" size={64} color={category === 'Спец. грузы и другое' ? "#FFF" : "#FF8800"} />
                        <Text style={category === 'Спец. грузы и другое' ? [styles.titleCategory, { color: '#FFF' }] : styles.titleCategory}>Спец. грузы и другое</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.cardContainer, { marginTop: 0, marginBottom: 20 }]}>
                    <TouchableOpacity onPress={() => toggleCategory('Манипулятор')} style={category === 'Манипулятор' ? styles.activeCard : styles.card}>
                        <MaterialIcons name="front-loader" size={64} color={category === 'Манипулятор' ? "#FFF" : "#FF8800"} />
                        <Text style={category === 'Манипулятор' ? [styles.titleCategory, { color: '#FFF' }] : styles.titleCategory}>Манипулятор</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => toggleCategory('Произвольная доставка')} style={category === 'Произвольная доставка' ? styles.activeCard : styles.card}>
                        <FontAwesome6 name="box-open" size={64} color={category === 'Произвольная доставка' ? "#FFF" : "#FF8800"} />
                        <Text style={category === 'Произвольная доставка' ? [styles.titleCategory, { color: '#FFF' }] : styles.titleCategory}>Произвольная доставка</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <View style={{ width: '100%', alignItems: 'center', marginBottom: insets.bottom + 24 }}>
                <TouchableOpacity onPress={() => navigation.navigate('Pacing', { category: category, searching: searching })} style={styles.createOrderButton}>
                    <Text style={styles.buttonText}>Создать заказ</Text>
                </TouchableOpacity>
            </View>
            <StatusBar translucent />
        </View>
    )
};

export default SelectCategoryScreen;