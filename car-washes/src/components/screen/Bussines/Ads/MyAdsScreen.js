import { SimpleLineIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View, SafeAreaView, Platform } from 'react-native';
import UserStorage from '../../../../store/UserStorage';
import createStyles from '../../../../styles/MyAdsScreenStyle';
import { useTheme } from '../../../../theme/ThemeProvider';
import MyAdCard from '../../../ux/MyAdCard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function MyAdsScreen() {
    const navigation = useNavigation();
    const [myAds, setMyAds] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [isPromote, setIsPromote] = useState();
    const insets = useSafeAreaInsets();

    useFocusEffect(
        useCallback(() => {
            fetchMyAds();
        }, [])
    );

    const fetchMyAds = async () => {
        setIsLoading(true);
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
        <MyAdCard data={item} isPromote={isPromote} setIsPromote={() => setIsPromote(false)} />
    );

    return (
        <>
            {isLoading ? (
                <View style={{ width: '100%', height: '100%', backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="#0F3DF3" />
                </View>
            ) : (
                <SafeAreaView style={styles.background}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                            <SimpleLineIcons name="arrow-left" size={24} color="black" />
                        </TouchableOpacity>
                        <View>
                            <Text style={styles.title}>Профиль</Text>
                            <Text style={styles.subtitle}>Мои объявления</Text>
                        </View>
                    </View>
                    {myAds.length > 0 ? (
                        <FlatList
                            data={myAds}
                            renderItem={renderItem}
                            keyExtractor={item => item.info.title}
                            contentContainerStyle={styles.container}
                        />
                    ) : (
                        <View style={{ width: '100%', flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ fontSize: 24, color: colors.text, fontFamily: 'ManporeSemibold' }}>У вас пока нет автомоек</Text>
                            <Text style={{ fontSize: 16, color: colors.text, fontFamily: 'Manpore', textAlign: 'center', width: '80%' }}>Здесь будут отображаться все ваши автомойки, которые вы ранее добавили</Text>
                        </View>
                    )}
                    <View style={styles.container}>
                        <TouchableOpacity onPress={() => navigation.navigate("CreateAd")} style={[styles.button, { borderRadius: 100, marginTop: 0, backgroundColor: '#0F3DF3' }]}>
                            <Text style={styles.buttonText}>Выложить объявление</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setIsPromote(!isPromote)}
                            style={[styles.button, { borderRadius: 100, marginTop: 12, width: '100%', flexDirection: 'row', alignItems: 'center', display: 'flex', justifyContent: isPromote ? 'center' : 'space-between', marginBottom: Platform.OS === 'android' && insets.bottom }]}
                        >
                            {isPromote ? (
                                <Text style={[styles.buttonText, { color: colors.text, textAlign: 'center' }]}>
                                    Отменить
                                </Text>
                            ) : (
                                <>
                                    <Text style={[styles.buttonText, { color: colors.text }]}>Продвинуть в топ</Text>
                                    <Text style={{ fontFamily: 'ManporeSemibold', color: colors.text, fontSize: 20 }}>5 000 <Text style={{ color: '#0F3DF3' }}>тг</Text></Text>
                                </>
                            )}
                        </TouchableOpacity>
                    </View>

                </SafeAreaView>
            )}
        </>
    );
};

export default MyAdsScreen;
