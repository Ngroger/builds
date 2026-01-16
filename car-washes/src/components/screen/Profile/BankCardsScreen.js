import { AntDesign, MaterialIcons } from '@expo/vector-icons';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
import UserStorage from '../../../store/UserStorage';
import createStyles from '../../../styles/BankCardsScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';
import AddBankCard from '../../ux/modals/AddBankCard';
import EditBankCard from '../../ux/modals/EditBankCard';

function BankCardsScreen() {
    const navigation = useNavigation();
    const [isOpenAddCard, setIsOpenAddCard] = useState(false);
    const [bankCards, setBankCards] = useState([]);
    const isFocused = useIsFocused();
    const [isLoading, setIsLoading] = useState(true);
    const [selectedBankCard, setSelectedBankCard] = useState();
    const [isOpenEditCard, setIsOpenEditCard] = useState(false);
    const [userId, setUserId] = useState();
    const { colors } = useTheme();
    const styles = createStyles(colors);

    useEffect(() => {
        if (isFocused) {
            fetchBankCards();
        }
    }, [isFocused, bankCards]);

    const fetchBankCards = async () => {
        try {
            const userId = await UserStorage.getUserId();
            setUserId(userId);
            const response = await fetch(`https://synqar.kz/api/user/getBankCards/${userId}`);
            const responseJson = await response.json();
            if (responseJson.success) {
                setBankCards(responseJson.items);
            }
        } catch (error) {
            console.log("fetch bank cards error: ", error);
        } finally {
            setIsLoading(false);
        }
    }

    const formatCardNumber = (cardNumber) => {
        return cardNumber
            .slice(0, -4)
            .replace(/\d/g, '•') + cardNumber.slice(-4);
    };

    const openCardEdit = (card) => {
        console.log("open:", card);
        setSelectedBankCard(card);
        setIsOpenEditCard(true);
    }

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
                        <Text style={styles.subtitle}>Мои карты</Text>
                    </View>
                    {bankCards.length > 0 ? (
                        <ScrollView style={{ flexGrow: 1, paddingHorizontal: 16 }}>
                            {bankCards.map((item, index) => (
                                <TouchableOpacity onPress={() => openCardEdit(item)} key={index} style={styles.cardContainer}>
                                    <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                                        <View style={styles.iconContainer}>
                                            <Image
                                                style={styles.icon}
                                                source={
                                                    item.bank_type === "Visa"
                                                        ? require('../../../images/bank-cards/Visa.png')
                                                        : item.bank_type === "MasterCard"
                                                            ? require('../../../images/bank-cards/MasterCard.png')
                                                            : require('../../../images/bank-cards/Undefined.png')
                                                }
                                            />
                                        </View>
                                        <Text style={styles.cardNumber}>{formatCardNumber(item.bank_number)}</Text>
                                    </View>
                                    <MaterialIcons name="arrow-forward-ios" size={24} color={colors.thinText} />
                                </TouchableOpacity>
                            ))}
                            <TouchableOpacity onPress={() => setIsOpenAddCard(true)} style={styles.addCardButton}>
                                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                                    <View style={styles.addCardIcon}>
                                        <AntDesign name='plus' color="#FFF" size={16} />
                                    </View>
                                    <Text style={styles.addCardButtonText}>Добавить карту</Text>
                                </View>
                                <MaterialIcons name="arrow-forward-ios" size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </ScrollView>
                    ) : (
                        <View style={{ justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16, flex: 1 }}>
                            <Text style={[styles.emptyListTitle, { color: colors.text }]}>У вас пока нет сохраненных карт</Text>
                            <Text style={[styles.emptyListSubtitle, { color: colors.text }]}>Добавьте свои банковские карты для удобных и быстрых платежей. Начните сейчас, нажав на кнопку 'Добавить карту'.</Text>
                            <TouchableOpacity onPress={() => setIsOpenAddCard(true)} style={styles.addCardButton}>
                                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                                    <View style={styles.addCardIcon}>
                                        <AntDesign name='plus' color="#FFF" size={16} />
                                    </View>
                                    <Text style={styles.addCardButtonText}>Добавить карту</Text>
                                </View>
                                <MaterialIcons name="arrow-forward-ios" size={24} color="rgba(255,255, 255, 0.5)" />
                            </TouchableOpacity>
                        </View>
                    )}
                </SafeAreaView>
            )}
            <AddBankCard modalVisible={isOpenAddCard} onClose={() => setIsOpenAddCard(false)} />
            {selectedBankCard && (
                <EditBankCard
                    modalVisible={isOpenEditCard}
                    onClose={() => setIsOpenEditCard(false)}
                    cardNumber={selectedBankCard?.bank_number}
                    cardId={selectedBankCard?.card_id}
                    userId={userId}
                />
            )}
        </>
    )
};

export default BankCardsScreen;