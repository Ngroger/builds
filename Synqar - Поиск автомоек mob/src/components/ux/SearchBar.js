import { Text, View, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import createStyles from '../../styles/SearchBarStyle';
import { AntDesign } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../theme/ThemeProvider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function SearchBar({ selectAd, setFilters, filters, setAds }) {
    const navigation = useNavigation();
    const [search, onChangeSearch] = useState('');
    const [searchResult, setSearchResult] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [allAds, setAllAds] = useState([]);
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        fetchAllAds();
    }, []);

    const fetchAllAds = async () => {
        try {
            setIsLoading(true);
            const response = await fetch(`https://synqar.kz/api/washes/getAllWashes`);
            const data = await response.json();
            if (data.success) {
                setAllAds(data.washes);
            }
        } catch (error) {
            console.log('fetchAllAds error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleChangeSearch = (text) => {
        onChangeSearch(text);
        const query = text.toLowerCase();

        const filtered = allAds.filter((item) => {
            const title = item.info?.title?.toLowerCase() || '';
            const description = item.info?.description?.toLowerCase() || '';
            const address = item.location?.address?.toLowerCase() || '';

            return (
                title.includes(query) ||
                description.includes(query) ||
                address.includes(query)
            );
        });

        setSearchResult(filtered);
    };

    const handleSelectAd = (item) => {
        onChangeSearch('');
        setSearchResult([]);
        selectAd(item);
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%' }}>
                <View style={[styles.search, { flex: 1 }]}>
                    <AntDesign name="search1" size={18} color={colors.thinText} />
                    <TextInput
                        placeholderTextColor={colors.thinText}
                        style={styles.input}
                        placeholder="Поиск"
                        value={search}
                        onChangeText={(text) => handleChangeSearch(text)}
                    />
                </View>
                <TouchableOpacity
                    onPress={() =>
                        navigation.navigate("FiltersScreen", {
                            onChange: setFilters,
                            data: filters,
                            clearAds: setAds,
                        })
                    }
                    style={styles.filterButton}
                >
                    <AntDesign name="filter" size={24} color={colors.text} />
                </TouchableOpacity>
            </View>

            {search.length > 0 && (
                <View style={styles.searchResult}>
                    {isLoading ? (
                        <View style={{ paddingVertical: 12, width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                            <ActivityIndicator size="large" color="#fff" />
                        </View>
                    ) : (
                        <>
                            {searchResult.length > 0 ? (
                                searchResult.map((item, index) => (
                                    <TouchableOpacity
                                        onPress={() => handleSelectAd(item)}
                                        key={index}
                                        style={index > 0 ? [styles.searchBar, { marginTop: 6 }] : styles.searchBar}
                                    >
                                        <AntDesign name="search1" size={18} color={colors.thinText} />
                                        <Text style={styles.searchTitle}>{item.info.title}</Text>
                                    </TouchableOpacity>
                                ))
                            ) : (
                                <View style={{ justifyContent: 'center', alignItems: 'center', width: '100%' }}>
                                    <Text style={{ fontSize: 18, color: colors.text, fontFamily: 'ManporeSemibold' }}>Ничего не найдено</Text>
                                    <Text style={{ fontSize: 16, color: colors.text, fontFamily: 'Manpore', width: '80%', textAlign: 'center' }}>
                                        По данному запросу не было ничего найдено
                                    </Text>
                                </View>
                            )}
                        </>
                    )}
                </View>
            )}
        </View>
    );
}

export default SearchBar;
