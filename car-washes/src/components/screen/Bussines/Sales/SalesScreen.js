import { AntDesign, SimpleLineIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
import UserStorage from '../../../../store/UserStorage';
import createStyles from '../../../../styles/SalesScreenStyle';
import { useTheme } from '../../../../theme/ThemeProvider';
import InfoModal from '../../../ux/modals/InfoModal';
import SaleAdCard from '../../../ux/SaleAdCard';

function SalesScreen() {
    const navigation = useNavigation();
    const [myAds, setMyAds] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [isOpenSaleInfo, setIsOpenSaleInfo] = useState(true);

    useFocusEffect(
        useCallback(() => {
            fetchMyAds();
        }, [])
    );

    const fetchMyAds = async () => {
        setIsLoading(true); // Показываем индикатор загрузки перед началом загрузки данных
        try {
            const userId = await UserStorage.getUserId();
            const response = await fetch(`https://synqar.kz/api/washes/getMyWashes/${userId}`);
            const responseJson = await response.json();
            if (responseJson.success) {
                setMyAds(responseJson.washes);
            }
        } catch (error) {
            console.log(`fetch my ads error: ${error}`);
        } finally {
            setIsLoading(false);
        }
    };

    const renderItem = ({ item }) => (
        <SaleAdCard data={item} />
    );

    return (
        <>
            {isLoading && (
                <View style={{ width: '100%', height: '100%', backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="#0F3DF3" />
                </View>
            )}
            {!isLoading && (
                <SafeAreaView style={styles.background}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                            <SimpleLineIcons name="arrow-left" size={24} color="black" />
                        </TouchableOpacity>
                        <View>
                            <Text style={styles.title}>Профиль</Text>
                            <Text style={styles.subtitle}>Управление акциями</Text>
                        </View>
                        <TouchableOpacity onPress={() => setIsOpenSaleInfo(true)} style={styles.buttonInfo}>
                            <AntDesign name="question" size={24} color="black" />
                        </TouchableOpacity>
                    </View>
                    {myAds.length > 0 ? (
                        <FlatList
                            data={myAds}
                            renderItem={renderItem}
                            keyExtractor={item => item.info.title}
                            contentContainerStyle={[styles.container, { paddingBottom: 100 }]}
                        />
                    ) : (
                        <View style={{ width: '100%', flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ fontSize: 24, color: colors.text, fontFamily: 'ManporeSemibold' }}>У вас пока нет скидок</Text>
                            <Text style={{ fontSize: 16, color: colors.text, fontFamily: 'Manpore', textAlign: 'center', width: '80%' }}>Здесь будут отображаться все скидки, которые вы ранее добавили</Text>
                        </View>
                    )}

                    {isOpenSaleInfo && <InfoModal onClose={() => setIsOpenSaleInfo(false)} title="Информация" description="На сервисе 'SynQar - Поиск автомоек' действует система абонементов. Все акции на различные услуги, добавленные в сервис будут видеть все пользователи, но при физической оплате скидка будет учитываться только тем клиентам, которые продемонстрируют чек, свидетельстующий о наличии абонемента" />}
                </SafeAreaView>
            )}
        </>
    )
};

export default SalesScreen;
