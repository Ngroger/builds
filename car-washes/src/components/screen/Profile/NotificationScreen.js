import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
import UserStorage from '../../../store/UserStorage';
import createStyles from '../../../styles/NotificationScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';
import BottomTabs from '../../ux/BottomTabs';

function NotificationScreen() {
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const navigation = useNavigation();
    const [isLoad, setIsLoad] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [userId, setUserId] = useState(null);

    useFocusEffect(
        useCallback(() => {
            fetchNotifications();
        }, [])
    );

    const fetchNotifications = async _ => {
        try {
            setIsLoad(true);
            const user_id = await UserStorage.getUserId();
            if (user_id) {
                setUserId(user_id);
                const response = await fetch(`https://synqar.kz/api/user/notifications/${user_id}`);

                const responseJson = await response.json();

                if (responseJson.success) {
                    setNotifications(responseJson.notifications);
                    setIsLoad(false);
                }
            }
        } catch (error) {
            console.log('Fetch Notification Error: ', error);
        } finally {
            setIsLoad(false)
        }
    };

    const deleteAll = async () => {
        try {
            const deletePromises = notifications.map(item => deleteNotifications(item.id));
            await Promise.all(deletePromises);
            await fetchNotifications(); // Только один раз, после всего
        } catch (error) {
            console.log('Delete All Error: ', error);
        }
    };


    const deleteNotifications = async (id) => {
        try {
            const response = await fetch(`https://synqar.kz/api/user/notifications/${userId}/${id}`, {
                method: 'DELETE'
            });

            const responseJson = await response.json();

            if (responseJson.success) return true;
        } catch (error) {
            console.log('Delete Notification Erorr: ', error);
            return false;
        }
    }

    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBack}>
                        <MaterialIcons name="arrow-back-ios-new" size={24} color="black" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Уведомления</Text>
                    { notifications && notifications.length > 0 && (
                        <TouchableOpacity onPress={_ => deleteAll()} style={{ position: 'absolute', zIndex: 100, right: 0 }}>
                            <Text style={styles.clear}>Очистить</Text>
                        </TouchableOpacity>
                    ) }
                </View>
            </View>
            {isLoad && (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="#0F3DF3" />
                </View>
            )}
            {!isLoad && (
                <>
                    {notifications && notifications.length > 0 ? (
                        <ScrollView contentContainerStyle={{ paddingBottom: 200 }}>
                            {notifications.map((item, index) => (
                                <View key={index} style={styles.notification}>
                                    <View style={styles.notificationHeader}>
                                        <Text style={styles.notificationTitle}>{item.title}</Text>
                                        <Text style={styles.notificationDate}>{new Date(item.created_at).toLocaleDateString()}</Text>
                                    </View>
                                    <Text style={styles.notificationContent}>{item.content}</Text>
                                </View>
                            ))}
                        </ScrollView>
                    ) : (
                        <View style={{ width: '100%', flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ fontSize: 20, fontFamily: 'ManporeSemibold', color: colors.text }}>У вас пока нет уведомлений</Text>
                            <Text style={{ fontSize: 16, fontFamily: 'ManporeLight', color: colors.text, textAlign: 'center' }}>Все важные обновления будут здесь.{'\n'} Следите за новостями и предложениями!</Text>
                        </View>
                    )}
                </>
            )}
            <BottomTabs />
        </SafeAreaView>
    )
};

export default NotificationScreen;