import { AntDesign, MaterialIcons } from '@expo/vector-icons';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
import UserStorage from '../../../store/UserStorage';
import createStyles from '../../../styles/BankCardsScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';
import AddStateNumber from '../../ux/modals/AddStateNumber';
import EditStateNumber from '../../ux/modals/EditStateNumber';
import NeedSubscription from '../../ux/modals/NeedSubscription';

function StateNumberScreen() {
    const navigation = useNavigation();
    const [isOpenAddState, setIsOpenAddState] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [stateNumbers, setStateNumbers] = useState([]);
    const isFocused = useIsFocused();
    const [isOpenEdit, setIsOpenEdit] = useState(false);
    const [selectedNumber, setSelectedNumber] = useState(null);
    const [userId, setUserId] = useState();
    const [isNeedSubscription, setIsNeedSubscription] = useState(false);
    const { colors } = useTheme();
    const styles = createStyles(colors);

    useEffect(() => {
        if (isFocused) {
            fetchStateNumbers();
        }
    }, [isFocused]);

    const fetchStateNumbers = async () => {
        try {
            const userId = await UserStorage.getUserId();
            setUserId(userId);
            const response = await fetch(`https://synqar.kz/api/user/stateNumbers/${userId}`);
            const responseJson = await response.json();
            if (responseJson.success) {
                setStateNumbers(responseJson.items);
            }
        } catch (error) {
            console.log("fetch state numbers error: ", error);
        } finally {
            setIsLoading(false);
        }
    };

    const openEditNumber = (number) => {
        setSelectedNumber(number);
        setIsOpenEdit(true);
    };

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
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBack}>
                            <MaterialIcons name="arrow-back-ios-new" size={24} color="black" />
                        </TouchableOpacity>
                        <Text style={styles.title}>Профиль</Text>
                        <Text style={styles.subtitle}>Мои гос.номера</Text>
                    </View>
                    {stateNumbers.length > 0 ? (
                        <ScrollView style={{ flexGrow: 1, paddingHorizontal: 16 }}>
                            {stateNumbers.map((item, index) => (
                                <TouchableOpacity onPress={() => openEditNumber(item)} key={index} style={styles.cardContainer}>
                                    <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                                        <Text style={[styles.cardNumber, { marginLeft: 0 }]}>{item.state_number}</Text>
                                    </View>
                                    <MaterialIcons name="arrow-forward-ios" size={24} color={colors.thinText} />
                                </TouchableOpacity>
                            ))}
                            <TouchableOpacity onPress={() => setIsOpenAddState(true)} style={styles.addCardButton}>
                                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                                    <View style={styles.addCardIcon}>
                                        <AntDesign name='plus' color="#FFF" size={16} />
                                    </View>
                                    <Text style={styles.addCardButtonText}>Добавить гос.номер</Text>
                                </View>
                                <MaterialIcons name="arrow-forward-ios" size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </ScrollView>
                    ) : (
                        <View style={{ width: '100%', flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16 }}>
                            <Text style={styles.emptyListTitle}>Добавьте государственный номер автомобиля</Text>
                            <Text style={styles.emptyListSubtitle}>У вас пока нет сохраненных государственных номеров автомобилей. Добавьте номера для удобной и быстрой идентификации ваших транспортных средств.</Text>
                            <TouchableOpacity onPress={() => setIsOpenAddState(true)} style={styles.addCardButton}>
                                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                                    <View style={styles.addCardIcon}>
                                        <AntDesign name='plus' color="#FFF" size={16} />
                                    </View>
                                    <Text style={styles.addCardButtonText}>Добавить гос.номер</Text>
                                </View>
                                <MaterialIcons name="arrow-forward-ios" size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </View>
                    )}
                </SafeAreaView>
            )}
            <AddStateNumber modalVisible={isOpenAddState} onClose={() => setIsOpenAddState(false)} userId={userId} openNeedSubscription={() => setIsNeedSubscription(true)} />
            {selectedNumber && (
                <EditStateNumber
                    modalVisible={isOpenEdit}
                    onClose={() => setIsOpenEdit(false)}
                    stateNumber={selectedNumber.state_number}
                    stateNumberId={selectedNumber.state_id}
                    userId={userId}
                />
            )}
            {isNeedSubscription && <NeedSubscription onClose={() => setIsNeedSubscription(false)} />}
        </>
    );
}

export default StateNumberScreen;
