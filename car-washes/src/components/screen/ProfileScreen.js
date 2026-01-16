import { Feather, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import ThemeStore from '../../store/ThemeStore';
import UserStorage from '../../store/UserStorage';
import styles from '../../styles/ProfileScreenStyles';
import { useTheme } from '../../theme/ThemeProvider';
import WarningModal from '../ux/modals/WarningModa';
import BottomTabs from '../ux/BottomTabs';

function ProfileScreen() {
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(true);
    const [userData, setUserData] = useState()
    const isFocused = useIsFocused();
    const [userId, setUserId] = useState();
    const [isShowWarningModal, setIsShowWarningModa] = useState(false);

    const { dark, colors, setScheme } = useTheme();

    const toggleTheme = async () => {
        dark ? setScheme('light') : setScheme('dark');
        dark ? await ThemeStore.saveScheme('light') : await ThemeStore.saveScheme('dark');
    };

    const logout = async () => {
        await UserStorage.removeUserId();
        navigation.navigate("WelcomeScreen")
    }

    useEffect(() => {
        if (isFocused) {
            fetchUserData();
        }
    }, [isFocused]);

    const fetchUserData = async () => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            setIsShowWarningModa(false);
            try {
                setUserId(userId);
                if (userId) {
                    const response = await fetch(`https://synqar.kz/api/user/getUser/${userId}`);

                    const responseJson = await response.json();
                    if (responseJson.success) {
                        setUserData(responseJson.userData);
                    }
                }
            } catch (error) {
                console.log("fetch user data error: ", error)
            } finally {
                setIsLoading(false)
            }
        } else {
            setIsShowWarningModa(true);
            setIsLoading(false)
        }
    }

    return (
        <>
            {isLoading && (
                <View style={{ width: '100%', height: '100%', backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="#0F3DF3" />
                </View>
            )}
            {!isLoading && (
                <View style={[styles.background, { backgroundColor: colors.background }]}>
                    <ScrollView style={styles.container}>
                        <Text style={[styles.title, { marginBottom: 12, color: colors.text }]}>Профиль</Text>
                        <View style={[styles.profileContainer, { borderColor: colors.thinText }]}>
                            <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                                <Image source={{ uri: `https://synqar.kz/api/user/profileImage/${userData?.photo_profile}` }} style={styles.profileImage} />
                                <View style={{ marginLeft: 6 }}>
                                    <Text style={[styles.fullname, { color: colors.text }]}>{userData?.name} {userData?.surname}</Text>
                                    <Text style={[styles.phone, { color: colors.thinText }]}>{userData?.phone_number}</Text>
                                </View>
                            </View>
                            <TouchableOpacity onPress={() => navigation.navigate("EditProfile", { userData: userData })}>
                                <Feather name="edit" size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        </View>
                        <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center', display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
                            <View style={[styles.card, { borderColor: colors.thinText }]}>
                                <MaterialCommunityIcons name="cookie-settings-outline" size={24} color={colors.text} />
                                <TouchableOpacity onPress={() => navigation.navigate("BonusScreen", { userId: userId, code: userData?.referal_code, bonuses: userData?.bonuses })} style={{ flexDirection: "row", alignItems: 'center', display: 'flex', marginTop: 48 }}>
                                    <Text style={{ fontSize: 20, color: colors.text, fontFamily: 'Manpore' }}>Бонусы</Text>
                                    <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.thinText} />
                                </TouchableOpacity>
                            </View>
                            <View style={[styles.card, { borderColor: colors.thinText }]}>
                                <MaterialCommunityIcons name="bank" size={24} color={colors.text} />
                                <TouchableOpacity onPress={() => navigation.navigate("BankCards")} style={{ flexDirection: "row", alignItems: 'center', display: 'flex', marginTop: 48 }}>
                                    <Text style={{ fontSize: 20, color: colors.text, fontFamily: 'Manpore' }}>Мои карты</Text>
                                    <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.thinText} />
                                </TouchableOpacity>
                            </View>
                        </View>
                        <ScrollView>
                            <TouchableOpacity onPress={() => navigation.navigate("StateNumber")} style={[styles.button, { backgroundColor: colors.card }]}>
                                <Text style={[styles.buttonText, { color: colors.text }]}>Добавить гос.номер авто</Text>
                                <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => navigation.navigate("Notifications")} style={[styles.button, { backgroundColor: colors.card }]}>
                                <Text style={[styles.buttonText, { color: colors.text }]}>Уведомления</Text>
                                <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => navigation.navigate("MyTickets")} style={[styles.button, { backgroundColor: colors.card }]}>
                                <Text style={[styles.buttonText, { color: colors.text }]}>Мои абонементы</Text>
                                <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
                            </TouchableOpacity>
                            {userData?.wash_owner_id ? (
                                <>
                                    <TouchableOpacity onPress={() => navigation.navigate("MyAds")} style={[styles.button, { backgroundColor: colors.card }]}>
                                        <Text style={[styles.buttonText, { color: colors.text }]}>Мои объявления</Text>
                                        <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => navigation.navigate("SalesScreen")} style={[styles.button, { backgroundColor: colors.card }]}>
                                        <Text style={[styles.buttonText, { color: colors.text }]}>Управление акциями</Text>
                                        <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
                                    </TouchableOpacity>
                                </>
                            ) : (
                                <TouchableOpacity onPress={() => navigation.navigate("BecomeOwner")} style={[styles.button, { backgroundColor: colors.card }]}>
                                    <Text style={[styles.buttonText, { color: colors.text }]}>Стать владельцем автомойки</Text>
                                    <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
                                </TouchableOpacity>
                            )}
                            <TouchableOpacity onPress={() => navigation.navigate("FaqScreen")} style={[styles.button, { backgroundColor: colors.card }]}>
                                <Text style={[styles.buttonText, { color: colors.text }]}>Часто задаваемые вопросы</Text>
                                <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => navigation.navigate("Info")} style={[styles.button, { backgroundColor: colors.card }]}>
                                <Text style={[styles.buttonText, { color: colors.text }]}>Справка</Text>
                                <MaterialIcons name="arrow-forward-ios" size={16} style={{ marginLeft: 6 }} color={colors.text} />
                            </TouchableOpacity>
                            <View style={[styles.button, { backgroundColor: colors.card }]}>
                                <Text style={[styles.buttonText, { color: colors.text }]}>Темная тема</Text>
                                <TouchableOpacity
                                    onPress={() => toggleTheme()}
                                    style={dark ?
                                        styles.activeSwitch :
                                        [styles.switch, { backgroundColor: '#CDCDCD' }]
                                    }
                                >
                                    <View style={styles.dot} />
                                </TouchableOpacity>
                            </View>
                            <TouchableOpacity onPress={() => logout()} style={styles.buttonExit}>
                                <Text style={[styles.buttonText, { textAlign: 'center', color: '#FF6464' }]}>Выйти с аккаунта</Text>
                            </TouchableOpacity>
                            <View style={{ marginBottom: 200 }} />
                        </ScrollView>
                    </ScrollView>
                </View>
            )}
            {isShowWarningModal && <WarningModal />}
            <BottomTabs/>
        </>
    )
};

export default ProfileScreen;