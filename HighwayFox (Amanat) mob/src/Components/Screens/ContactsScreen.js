import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Image, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/ContactsScreenStyle';

function ContactsScreen() {
    const navigate = useNavigation();

    return (
        <View style={styles.background}>
            <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigate.goBack()}>
                    <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
                </TouchableOpacity>
                <Text style={styles.title}>Служба ремонта</Text>
            </TouchableOpacity>
            <View style={styles.content}>
                <Image style={styles.logotype} source={require('../../../assets/adaptive-icon.png')} />
                <Text style={styles.contentTitle}>HighwayFox - Перевозки грузов</Text>
                <Text style={styles.subtitle}>HighwayFox - Перевозки грузов - ваш надежный помощник в организации грузоперевозок. Мы предлагаем удобное и простое приложение для заказа транспортировки вашего груза. Доверьте свои перевозки нам и наслаждайтесь комфортом и безопасностью доставки с HighwayFox - Перевозки грузов!</Text>
                <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ textAlign: 'center', marginTop: 10, marginBottom: 10, fontSize: 20 }}>В случае возникноваения проблем:</Text>
                    <View style={{ flexDirection: 'row', display: 'flex', width: '80%', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text style={styles.item}>Почта</Text>
                        <Text style={styles.item}>HighwayFox@gmail.com</Text>
                    </View>
                    <View style={{ flexDirection: 'row', display: 'flex', width: '80%', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                        <Text style={styles.item}>Номер</Text>
                        <Text style={styles.item}>+7 (777) 777 77 77</Text>
                    </View>
                </View>
                <Text style={{ fontSize: 18, fontWeight: '300', marginTop: 150 }}>© Copyright HighwayFox Global 2024.</Text>
            </View>
            <StatusBar translucent={true} backgroundColor="transparent" />
        </View>
    )
};

export default ContactsScreen;
