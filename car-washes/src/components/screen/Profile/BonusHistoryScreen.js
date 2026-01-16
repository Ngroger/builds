import { FontAwesome6, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
import createStyles from '../../../styles/BonusHistoryScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';

function BonusScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { userId, code, bonuses } = route.params;
    const [isLoading, setIsLoading] = useState(false);
    const [history, setHistory] = useState([]);
    const { colors } = useTheme();
    const styles = createStyles(colors);

    const copy = () => {
        Clipboard.setString(code);
        Alert.alert('Сообщение', 'Код скопирован в буфер обмена!');
    };

    useFocusEffect(
        useCallback(() => {
            fetchHistory();
        }, [])
    );

    const fetchHistory = async () => {
        try {
            setIsLoading(true)
            const response = await fetch(`https://synqar.kz/api/user/bonusHistory/${userId}`);
            const responseJson = await response.json();
            if (responseJson.success) {
                console.log("history: ", responseJson);
                setHistory(responseJson.history);
            }
        } catch (error) {
            console.log("fetch history error:", error);
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBack}>
                    <MaterialIcons name="arrow-back-ios-new" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.title}>Профиль</Text>
                <Text style={styles.subtitle}>Бонусы</Text>
            </View>
            <View style={[styles.container, { marginTop: 24 }]}>
                <View style={styles.bonusContainer}>
                    <View style={styles.bonuses}>
                        <Text style={styles.bonusCount}>{bonuses}</Text>
                        <MaterialCommunityIcons name="cookie-settings-outline" size={24} style={{ marginLeft: 6 }} color={colors.text} />
                    </View>
                    <View style={{ marginTop: 10 }}>
                        <Text style={styles.referalTitle}>Ваш рефереальный код</Text>
                        <View style={styles.referalContainer}>
                            <Text style={styles.referal}>{code}</Text>
                            <TouchableOpacity onPress={() => copy()} style={styles.copyButton}>
                                <FontAwesome6 name="copy" size={16} color="#FFF" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
            {isLoading && (
                <View style={{ backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', flex: 1 }}>
                    <ActivityIndicator size="large" color="#0F3DF3" />
                </View>
            )}
            {!isLoading && (
                <>
                    {history.length > 0 ? (
                        <ScrollView style={styles.container}>
                            {history.map((item, index) => (
                                <View key={index} style={styles.bonus}>
                                    <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                                        <Text style={[styles.bonusCount, { fontSize: 16 }]}><Text style={{ color: '#FFF' }}>+</Text>{item.count}</Text>
                                        <MaterialCommunityIcons name="cookie-settings-outline" size={20} style={{ marginLeft: 4 }} color={colors.text} />
                                    </View>
                                    <Text style={styles.bonusStatus}>{item.title}</Text>
                                    <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
                                </View>
                            ))}
                        </ScrollView>
                    ) : (
                        <View style={{ width: '100%', flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ fontSize: 24, color: colors.text, fontFamily: 'ManporeSemibold' }}>У вас пока нет рефералов</Text>
                            <Text style={{ fontSize: 16, color: colors.text, fontFamily: 'Manpore', textAlign: 'center', width: '80%' }}>Здесь будут отображаться все сообщения о ваших рефералах</Text>
                        </View>
                    )}
                </>
            )}

        </SafeAreaView>
    )
};

export default BonusScreen;