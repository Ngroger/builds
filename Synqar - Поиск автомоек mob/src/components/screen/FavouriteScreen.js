import { AntDesign } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Text, TextInput, TouchableOpacity, View, SafeAreaView } from 'react-native';
import UserStorage from '../../store/UserStorage';
import createStyles from '../../styles/FavouriteScreenStyle';
import { useTheme } from '../../theme/ThemeProvider';
import Card from '../ux/Card';
import WarningModal from '../ux/modals/WarningModa';
import BottomTabs from '../ux/BottomTabs';

function FavouriteScreen() {
    const navigation = useNavigation();
    const [favorites, setFavorites] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [search, onChangeSearch] = useState();
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [isShowWarning, setIsShowWarning] = useState(false);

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

    useFocusEffect(
        useCallback(() => {
            fetchFavorite();
        }, [filters, search])
    );

    const fetchFavorite = async () => {
        setIsLoading(true);
        try {
            const userId = await UserStorage.getUserId();
            if (userId) {
                setIsShowWarning(false);
                const response = await fetch(`https://synqar.kz/api/user/getAllFavourites/${userId}`);
                const responseJson = await response.json();
                if (responseJson.success) {
                    setFavorites(filterAds(responseJson.favourites));
                }
            } else {
                setIsShowWarning(true)
            }
        } catch (error) {
            console.log(`fetch ads error: ${error}`);
        } finally {
            setIsLoading(false);
        }
    };

    const removeFavouriteAd = (washId) => {
        setFavorites(prevFavorites => prevFavorites.filter(favorite => favorite.info.washId !== washId));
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

    const renderItem = ({ item }) => {
        if (!item || !item.info || !item.location || !item.contactInfo) return null;

        return (
            <Card
                data={item}
                screen="Favourite"
                removeFavourite={removeFavouriteAd}
                openWarning={() => setIsShowWarning(true)}
                closeWarnig={() => setIsShowWarning(false)}
            />
        );
    };


    return (
        <SafeAreaView style={styles.background}>
            <View style={[styles.container, { paddingBottom: 12 }]}>
                <Text style={styles.title}>Избранное</Text>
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
                    <TouchableOpacity onPress={() => navigation.navigate("FiltersScreen", { onChange: setFilters, data: filters, clearAds: setFavorites })} style={styles.filterButton}>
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
                    {favorites.length > 0 ? (
                        <>
                            <FlatList
                                data={favorites}
                                renderItem={renderItem}
                                keyExtractor={(item, index) => `${item.info.title}-${index}`}
                                contentContainerStyle={[styles.container, { paddingBottom: 150 }]}
                            />
                        </>
                    ) : (
                        <View style={{ width: '100%', flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ fontSize: 24, color: colors.text, fontFamily: 'ManporeSemibold' }}>Избранных автомоек не найдено</Text>
                            <Text style={{ fontSize: 16, color: colors.text, fontFamily: 'Manpore', textAlign: 'center', width: '80%' }}>По данному запросу не было найдено автомоек. Попробуйте повторить попытку или поменять запрос</Text>
                        </View>
                    )}
                </>
            )}

            {isShowWarning && <WarningModal />}
            <BottomTabs/>
        </SafeAreaView>
    )
};

export default FavouriteScreen;