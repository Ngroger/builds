import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native';
import { useCallback, useState, useRef, useEffect } from 'react';
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View, Animated, Keyboard, Easing, SafeAreaView } from 'react-native';
import UserStorage from '../../../store/UserStorage';
import createStyles from '../../../styles/TechSupportScreenStyle';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../../themes/ThemeProvider';
import { useTranslation } from 'react-i18next';

function TechSupportScreen() {
    const {t} = useTranslation();
    const navigation = useNavigation();
    const {colors} = useTheme();
    const styles = createStyles(colors);
    const [messages, setMessages] = useState([]);
    const [message, onChangeMessage] = useState();
    const [userData, setUserData] = useState(null);
    const isFocused = useIsFocused();
    const insets = useSafeAreaInsets();

    const keyboardHeight = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
            Animated.timing(keyboardHeight, {
                toValue: e.endCoordinates.height,
                duration: 1,
                useNativeDriver: false,
                easing: Easing.out(Easing.poly(5))
            }).start();
        });
        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
            Animated.timing(keyboardHeight, {
                toValue: 0,
                duration: 1,
                useNativeDriver: false,
                easing: Easing.out(Easing.poly(5))
            }).start();
        });

        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    useFocusEffect(
        useCallback(() => {
            if (isFocused) {
                fetchUserData();
            }
        }, [isFocused, messages])
    );

    const fetchUserData = async () => {
        try {
            const userId = await UserStorage.getUserId();
            if (userId) {
                const response = await fetch(`https://spasateli.kz/api/user/info/${userId}`);
                const responseJson = await response.json();
                if (responseJson.success) {
                    setUserData(responseJson.user[0]);

                    fetchChat(responseJson.user[0].user_id);
                }
            }
        } catch (error) {
            console.log('fetch user data error: ', error);
        }
    };

    const fetchChat = async (userId) => {
        try {
            const response = await fetch(`https://spasateli.kz/api/user/tech-support/chat/${userId}`);
            const responseJson = await response.json();
            if (responseJson.success) {
                setMessages(responseJson.items);
                console.log("user data: ", responseJson.items);
            }
        } catch (error) {
            console.log('fetch chat error: ', error);
        }
    };

    const sendMessage = async () => {
        try {
            const response = await fetch('https://spasateli.kz/api/user/tech-support/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    user_id: userData.user_id,
                    admin_id: 20,
                    role: 'user',
                    message: message
                })
            });

            const responseJson = await response.json();
            if (responseJson.success) {
                onChangeMessage('');
                fetchChat(userData.user_id); // Обновить чат после отправки сообщения
            }
        } catch (error) {
            console.log('send message error: ', error);
        }
    };

    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.navbar}>
                <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBack}>
                        <MaterialIcons name="arrow-left" size={20} color="rgba(225, 55, 55, 1)" />
                    </TouchableOpacity>
                    <Text style={styles.title}>{t("tech-support.back")}</Text>
                </View>
            </View>
            <Text style={{ fontFamily: 'NotoSansMedium', marginLeft: 24, paddingVertical: 12, color: colors.text, fontSize: 20 }}>
                {t("tech-support.title")}
            </Text>
            {messages && messages.length > 0 ? (
                <ScrollView contentContainerStyle={{ paddingBottom: 200 }} style={styles.messages}>
                    {messages.map((item, index) => (
                        <View
                            key={index}
                            style={[
                                styles.message,
                                { alignItems: item.role === 'admin' ? 'flex-start' : 'flex-end' }
                            ]}
                        >
                            {item.role === 'admin' ? (
                                <View style={styles.profileContainer}>
                                    <View style={styles.techImage}>
                                        <MaterialIcons name="headphones" size={24} color="#FFF" />
                                    </View>
                                    <View style={{ marginLeft: 6, alignItems: 'flex-start' }}>
                                        <Text style={styles.fullname}>{t("tech-support.admin")}</Text>
                                        <Text style={styles.typeOfAccount}>{t("tech-support.tech")}</Text>
                                    </View>
                                </View>
                            ) : (
                                <View style={styles.profileContainer}>
                                    <View style={{ marginRight: 6, alignItems: 'flex-end' }}>
                                        <Text style={styles.fullname}>{userData?.name} {userData?.surname}</Text>
                                        <Text style={styles.typeOfAccount}>{userData?.type}</Text>
                                    </View>
                                    <Image style={styles.photoProfile} source={{ uri: `https://spasateli.kz/api/user/avatar/${userData?.photo}` }} />
                                </View>
                            )}
                            <View
                                style={{
                                    flexDirection: 'row',
                                    display: 'flex',
                                    justifyContent: 'flex-end',
                                    alignItems: 'flex-end',
                                    marginTop: 6
                                }}
                            >
                                {item.role === 'user' && (
                                    <Text style={styles.time}>{new Date(item.created_at).toLocaleTimeString()}</Text>
                                )}
                                <View
                                    style={[
                                        styles.messageCard,
                                        item.role === 'admin' ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 }
                                    ]}
                                >
                                    <Text style={styles.messageText}>{item.message || 'No message'}</Text>
                                </View>
                                {item.role === 'admin' && (
                                    <Text style={[styles.time, { marginLeft: 6 }]}>
                                        {new Date(item.created_at).toLocaleTimeString()}
                                    </Text>
                                )}
                            </View>
                        </View>
                    ))}
                </ScrollView>
            ) : (
                <View style={{ flex: 1, width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: colors.text }}>{t("tech-support.no-msgs-title")}</Text>
                    <Text style={{ width: '75%', textAlign: 'center', color: colors.text }}>
                        {t("tech-support.no-msgs-subtitle")}
                    </Text>
                </View>
            )}
            <Animated.View 
                style={[
                    styles.messageContainer, 
                    { 
                        paddingBottom: insets.bottom, 
                        position: 'absolute', 
                        zIndex: 100, 
                        left: 0, 
                        right: 0, 
                        bottom: keyboardHeight,
                        backgroundColor: colors.background
                    }
                ]}
            >
                <View style={styles.field}>
                    <Text style={styles.fieldTitle}>{t("tech-support.msg-title")}</Text>
                    <View style={styles.fieldContainer}>
                        <TextInput
                            placeholder={t("tech-support.msg-placeholder")}
                            placeholderTextColor={colors.thinText}
                            style={styles.input}
                            value={message}
                            onChangeText={(text) => onChangeMessage(text)}
                        />
                        {message && (
                            <TouchableOpacity onPress={sendMessage}>
                                <FontAwesome name="send" size={24} color={colors.thinText} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </Animated.View>

        </SafeAreaView>
    );
}

export default TechSupportScreen;
