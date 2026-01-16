import { AntDesign } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import createStyles from '../../styles/WashesListScreenStyle';
import { useTheme } from '../../theme/ThemeProvider';
import BottomTabs from '../ux/BottomTabs';
import Card from '../ux/Card';
import WarningNotification from '../ux/modals/WarningNotification';
import { StatusBar } from 'expo-status-bar';

function WashesListScreen() {
    const navigation = useNavigation();
    const [ads, setAds] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [search, onChangeSearch] = useState();
    const { colors, dark } = useTheme();
    const styles = createStyles(colors);
    const [filters, setFilters] = useState({
        price: {
            from: "",
            to: ""
        },
        isOpen: false,
        isFullDay: false,
        radius: "",
        rate: "",
        services: [],
        city: {
            name: "",
            longitude: "",
            latitude: ""
        }
    });
    const [isShowWarning, setIsShowWarning] = useState(false);

    useFocusEffect(
        useCallback(() => {
            fetchAllAds();
        }, [filters, search])
    );

    const fetchAllAds = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(`https://synqar.kz/api/washes/getAllWashes`);
            const responseJson = await response.json();
            if (responseJson.success) {
                setAds(filterAds(responseJson.washes));
            }
        } catch (error) {
            console.log(`fetch ads error: ${error}`);
        } finally {
            setIsLoading(false);
        }
    };

    const filterAds = (ads) => {
        return ads
            .filter(ad => {
                const {
                    price: { from, to },
                    isOpen,
                    isFullDay,
                    rate,
                    services,
                    city
                } = filters;

                const now = new Date();
                const currentTime = now.getHours() * 60 + now.getMinutes();

                // Price filter
                if (from && ad.contactInfo.minPrice < from) return false;
                if (to && ad.contactInfo.maxPrice > to) return false;

                // isOpen filter
                const workFrom = new Date(ad.contactInfo.time_work_from).getHours() * 60 + new Date(ad.contactInfo.time_work_from).getMinutes();
                const workTo = new Date(ad.contactInfo.time_work_to).getHours() * 60 + new Date(ad.contactInfo.time_work_to).getMinutes();

                if (isOpen && (currentTime < workFrom || currentTime > workTo)) return false;

                // isFullDay filter
                if (isFullDay && (workFrom !== 0 || workTo !== 24 * 60)) return false;

                // Rate filter
                if (rate && ad.reviews.totalRate < rate) return false;

                // Services filter
                if (services?.length > 0 && !services.every(service => ad.services.some(adService => adService.title === service))) return false;

                // City filter
                if (city.name && !ad.location.address.includes(city.name)) return false;

                // Search filter
                if (search) {
                    const lowerCaseSearch = search.toLowerCase();
                    const titleMatches = ad.info.title.toLowerCase().includes(lowerCaseSearch);
                    const addressMatches = ad.location.address.toLowerCase().includes(lowerCaseSearch);
                    if (!titleMatches && !addressMatches) return false;
                }

                return true;
            })
            .sort((a, b) => {
                if (!search) return 0;
                const lowerCaseSearch = search.toLowerCase();
                const aTitleMatches = a.info.title.toLowerCase().includes(lowerCaseSearch);
                const bTitleMatches = b.info.title.toLowerCase().includes(lowerCaseSearch);
                const aAddressMatches = a.location.address.toLowerCase().includes(lowerCaseSearch);
                const bAddressMatches = b.location.address.toLowerCase().includes(lowerCaseSearch);

                if (aTitleMatches && !bTitleMatches) return -1;
                if (!aTitleMatches && bTitleMatches) return 1;
                if (aAddressMatches && !bAddressMatches) return -1;
                if (!aAddressMatches && bAddressMatches) return 1;
                return 0;
            });
    };

    const renderItem = ({ item }) => (
        <Card
            data={item}
            screen="WashesList"
            openWarning={() => setIsShowWarning(true)}
            closeWarnig={() => setIsShowWarning(false)}
        />
    );

    return (
        <SafeAreaView style={styles.background}>
            <View style={[styles.container, { paddingBottom: 12 }]}>
                <Text style={styles.title}>Список автомоек</Text>
                <View style={styles.searchBar}>
                    <View style={styles.search}>
                        <AntDesign name="search1" size={18} color={colors.thinText} />
                        <TextInput
                            placeholderTextColor={colors.thinText}
                            style={[styles.input, { color: colors.text }]}
                            placeholder='Поиск'
                            value={search}
                            onChangeText={(text) => onChangeSearch(text)}
                        />
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate("FiltersScreen", { onChange: setFilters, data: filters, clearAds: setAds })} style={styles.filterButton}>
                        <AntDesign name="filter" size={24} color={colors.text} />
                    </TouchableOpacity>
                </View>
            </View>
            {isLoading && (
                <View style={{ backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', flexGrow: 1 }}>
                    <ActivityIndicator size="large" color="#0F3DF3" />
                </View>
            )}
            {!isLoading && (
                <>
                    {ads.length > 0 ? (
                        <>
                            <FlatList
                                data={ads}
                                renderItem={renderItem}
                                keyExtractor={(item, index) => `${item.info.title}-${index}`}

                                contentContainerStyle={styles.container}
                            />
                        </>
                    ) : (
                        <View style={{ width: '100%', flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ fontSize: 24, color: colors.text, fontFamily: 'ManporeSemibold' }}>Автомоек не найдено</Text>
                            <Text style={{ fontSize: 16, color: colors.text, fontFamily: 'Manpore', textAlign: 'center', width: '80%' }}>По данному запросу не было найдено автомоек. Попробуйте повторить попытку или поменять запрос</Text>
                        </View>
                    )}
                </>
            )}

            {isShowWarning &&
                <WarningNotification
                    onClose={() => setIsShowWarning(false)}
                    title="Предупреждение"
                    description="Для того, чтоб добавить автомойку в избранное, нужно авторизоваться"
                />
            }
            <BottomTabs />
            <StatusBar style={dark ? 'light' : 'dark'}/>
        </SafeAreaView>
    )
};

export default WashesListScreen;
