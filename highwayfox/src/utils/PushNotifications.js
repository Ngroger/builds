// PushNotification.js

import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { getUserInfo } from '../userStorage';

export function usePushNotifications() {
    const [expoPushToken, setExpoPushToken] = useState('');
    const [notification, setNotification] = useState(false);
    const notificationListener = useRef();
    const responseListener = useRef();
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        registerForPushNotificationsAsync().then(token => {
            setExpoPushToken(token);
            getUserInfo()
                .then(userInfo => {
                    if (userInfo) {
                        setUserData(userInfo);
                        requestPushNotificationPermission(token, userInfo.userId);
                    }
                })
                .catch(error => {
                    console.error('Error getting user info:', error);
                });
        });

        notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
            setNotification(notification);
        });

        responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {

        });

        return () => {
            Notifications.removeNotificationSubscription(notificationListener.current);
            Notifications.removeNotificationSubscription(responseListener.current);
        };
    }, []);

    async function registerForPushNotificationsAsync() {
        let token;

        if (Platform.OS === 'android') {
            await Notifications.setNotificationChannelAsync('default', {
                name: 'default',
                importance: Notifications.AndroidImportance.MAX,
                vibrationPattern: [0, 250, 250, 250],
                lightColor: '#FF231F7C',
            });
        }

        if (Device.isDevice) {
            const { status: existingStatus } = await Notifications.getPermissionsAsync();
            let finalStatus = existingStatus;
            if (existingStatus !== 'granted') {
                const { status } = await Notifications.requestPermissionsAsync();
                finalStatus = status;
            }
            if (finalStatus !== 'granted') {
                alert('Failed to get push token for push notification!');
                return;
            }
            token = (await Notifications.getExpoPushTokenAsync({ projectId: 'ba4385d0-8f5e-495b-81ba-c35ca40e9c60' })).data;

        } else {
            alert('Must use physical device for Push Notifications');
        }
        return token;
    }

    function requestPushNotificationPermission(token, id) {

        fetch('https://amanat-global.garcom.kz/api-addPushId', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ pushIdToken: token, userId: id }),
        });
    }

    async function schedulePushNotification() {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: "Тестовое уведомлен",
                body: 'Это тестовое уведомление для вашего приложения.',
                data: { data: 'goes here' },
            },
            trigger: { seconds: 2 },
        });
    }

    return { expoPushToken, notification, schedulePushNotification };
}
