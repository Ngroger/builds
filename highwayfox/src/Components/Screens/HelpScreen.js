import { AntDesign, Feather, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, FlatList, Image, Keyboard, Platform, SafeAreaView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../styles/HelpScreenStyle';
import { getUserInfo } from '../../userStorage';
import PhotoView from '../ui/modals/PhotoView';
import ImageTools from '../ux/ImageTools';

// Компонент для отображения фотографии в контейнере
function PhotoContainer({ photo, setPhoto }) {
    const removePhoto = () => {
        setPhoto(null);
    };

    return (
        <View style={{ width: 80, height: 80, borderRadius: 26, margin: 6 }}>
            <TouchableOpacity onPress={removePhoto} style={styles.deleteButton}>
                <AntDesign size={16} name="close" color="#000" />
            </TouchableOpacity>
            {photo && <Image source={{ uri: photo }} style={{ width: '100%', height: '100%', borderRadius: 26 }} />}
        </View>
    );
}

function HelpScreen() {
    const navigate = useNavigation();
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [userData, setUserData] = useState(null);
    const [isShowClip, setIsShowClip] = useState(false);
    const [photoMessage1, setPhotoMessage1] = useState(null);
    const [photoMessage2, setPhotoMessage2] = useState(null);
    const [photoMessage3, setPhotoMessage3] = useState(null);
    const [photoMessage4, setPhotoMessage4] = useState(null);
    const [photoMessage5, setPhotoMessage5] = useState(null);
    const [isOpenPhotoView, setIsOpenPhotoView] = useState(false);
    const [selectedPhotoUrl, setSelecterPhotoUrl] = useState('');
    const keyboardHeight = useRef(new Animated.Value(0)).current;
    const [isOpenKeyboard, setIsOpenKeyboard] = useState(false);
    const insets = useSafeAreaInsets();

    useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
            setIsOpenKeyboard(true);
            Animated.timing(keyboardHeight, {
                toValue: e.endCoordinates.height,
                duration: 10,
                useNativeDriver: false,
                easing: Easing.out(Easing.poly(5))
            }).start();
        });

        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
            setIsOpenKeyboard(false);
            Animated.timing(keyboardHeight, {
                toValue: 0,
                duration: 10,
                useNativeDriver: false,
                easing: Easing.out(Easing.poly(5))
            }).start();
        });

        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);


    const pickImageFromGallery = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'images',
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            savePhoto(result.assets[0].uri);
            setIsShowClip(false);
        }
    };

    const takePhotoWithCamera = async () => {
        let result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            savePhoto(result.assets[0].uri);
            setIsShowClip(false);
        }
    };

    const savePhoto = (uri) => {
        // Находим первый свободный слот для сохранения фотографии
        if (!photoMessage1) {
            setPhotoMessage1(uri);
        } else if (!photoMessage2) {
            setPhotoMessage2(uri);
        } else if (!photoMessage3) {
            setPhotoMessage3(uri);
        } else if (!photoMessage4) {
            setPhotoMessage4(uri);
        } else if (!photoMessage5) {
            setPhotoMessage5(uri);
        }
    };

    useEffect(() => {
        fetchUserInfo();
        const interval = setInterval(fetchUserInfo, 500);

        return () => {
            clearInterval(interval);
        }
    }, []);

    const fetchUserInfo = async () => {
        try {
            const userInfo = await getUserInfo();
            if (userInfo) {
                setUserData(userInfo);
                fetchDialogs(userInfo.userId);
            }
        } catch (error) {
            console.error('Error getting user info:', error);
        }
    };

    const fetchDialogs = async (id) => {
        try {
            const response = await fetch('https://amanat-global.garcom.kz/api-getDialogsByClientId', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ clientId: id })
            });
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            setMessages(data);
        } catch (error) {
            console.error('There was a problem fetching dialogs:', error);
        }
    };

    const sendMessage = async () => {
        if (photoMessage1 === null) {
            const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
            const requestOptions = {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    clientName: `${userData.fullname} ${userData.surname}`,
                    clientPhoto: userData.photo,
                    message: newMessage.trim(),
                    clientId: userData.userId,
                    typeMessage: 'client', // Укажите тип сообщения, если требуется
                    time: currentTime
                })
            };

            fetch('https://amanat-global.garcom.kz/api-sendMessage', requestOptions)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .then(data => {
                    setNewMessage('');
                })
                .catch(error => {
                    console.error('There was a problem sending the message:', error);
                });
        } else {
            const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
            const formData = new FormData();
            formData.append('clientName', `${userData.fullname} ${userData.surname}`);
            formData.append('clientPhoto', userData.photo);
            formData.append('message', newMessage.trim());
            formData.append('clientId', userData.userId);
            formData.append('typeMessage', 'client');
            formData.append('time', currentTime);

            // Добавляем каждую фотографию, если она есть
            if (photoMessage1 !== null) {
                const photo1 = {
                    uri: photoMessage1, name: 'photo1.jpg', type: 'image/jpeg',
                };
                formData.append('photos', photo1);
            }
            if (photoMessage2 !== null) {
                const photo2 = {
                    uri: photoMessage2, name: 'photo2.jpg', type: 'image/jpeg',
                };
                formData.append('photos', photo2);
            }

            if (photoMessage3 !== null) {
                const photo3 = {
                    uri: photoMessage3, name: 'photo3.jpg', type: 'image/jpeg',
                };
                formData.append('photos', photo3);
            }

            if (photoMessage4 !== null) {
                const photo4 = {
                    uri: photoMessage4, name: 'photo4.jpg', type: 'image/jpeg',
                };
                formData.append('photos', photo4);
            }

            if (photoMessage5 !== null) {
                const photo5 = {
                    uri: photoMessage5, name: 'photo5.jpg', type: 'image/jpeg',
                };
                formData.append('photos', photo5);
            }
            // Аналогично для остальных фотографий photoMessage3, photoMessage4, photoMessage5

            try {
                const response = await fetch('https://amanat-global.garcom.kz/api-sendMessageWithImages', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                    body: formData,
                });
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setPhotoMessage1(null);
                setPhotoMessage2(null);
                setPhotoMessage3(null);
                setPhotoMessage4(null);
                setPhotoMessage5(null);
                setNewMessage('');
            } catch (error) {
                console.error('There was a problem sending the message with images:', error);
            }
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <SafeAreaView style={styles.background}>
                <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                    <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigate.goBack()}>
                        <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Помощь</Text>
                </TouchableOpacity>
                <View style={{ paddingHorizontal: 24, height: '100%' }}>
                    {messages.length > 0 ? (
                        <FlatList
                            data={messages}
                            renderItem={({ item }) => (
                                <View>
                                    {item.typeMessage === 'client' ? (
                                        <View style={{ alignItems: 'flex-end' }}>
                                            {item.isImage === 1 && (
                                                <View style={styles.imagesContainer}>
                                                    {item.photoMessage1 && (
                                                        <TouchableOpacity onPress={() => (setIsOpenPhotoView(true), setSelecterPhotoUrl(`https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage1}`))}>
                                                            <Image source={{ uri: `https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage1}` }} style={styles.image} />
                                                        </TouchableOpacity>
                                                    )}
                                                    {item.photoMessage2 && (
                                                        <TouchableOpacity onPress={() => (setIsOpenPhotoView(true), setSelecterPhotoUrl(`https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage2}`))}>
                                                            <Image source={{ uri: `https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage2}` }} style={styles.image} />
                                                        </TouchableOpacity>
                                                    )}
                                                    {item.photoMessage3 && (
                                                        <TouchableOpacity onPress={() => (setIsOpenPhotoView(true), setSelecterPhotoUrl(`https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage3}`))}>
                                                            <Image source={{ uri: `https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage3}` }} style={styles.image} />
                                                        </TouchableOpacity>
                                                    )}
                                                    {item.photoMessage4 && (
                                                        <TouchableOpacity onPress={() => (setIsOpenPhotoView(true), setSelecterPhotoUrl(`https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage4}`))}>
                                                            <Image source={{ uri: `https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage4}` }} style={styles.image} />
                                                        </TouchableOpacity>
                                                    )}
                                                    {item.photoMessage5 && (
                                                        <TouchableOpacity onPress={() => (setIsOpenPhotoView(true), setSelecterPhotoUrl(`https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage5}`))}>
                                                            <Image source={{ uri: `https://amanat-global.garcom.kz/api-chatPhoto/${item.photoMessage5}` }} style={styles.image} />
                                                        </TouchableOpacity>
                                                    )}
                                                </View>
                                            )}
                                            <View style={styles.messageContainer}>
                                                <Text style={styles.messageText}>{item.textMessage}</Text>
                                                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', marginLeft: 10, marginTop: 6 }}>
                                                    <Text style={{ color: "#FFF", fontWeight: '300' }}>{item.time}</Text>
                                                </View>
                                            </View>
                                        </View>
                                    ) : (
                                        <View style={{ alignItems: 'flex-start' }}>
                                            <View style={styles.messageContainer}>
                                                <Text style={styles.messageText}>{item.textMessage}</Text>
                                                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', marginLeft: 10, marginTop: 6 }}>
                                                    <Text style={{ color: "#FFF", fontWeight: '300' }}>{item.time}</Text>
                                                </View>
                                            </View>
                                        </View>
                                    )}
                                </View>
                            )}
                            keyExtractor={(item, index) => index.toString()}
                            style={{ marginTop: 60, width: '100%' }}
                            contentContainerStyle={{ flexGrow: 1, paddingVertical: 16 }}
                        />
                    ) : (
                        <View style={styles.noMessagesContainer}>
                            <Text style={styles.noMessageTitle}>У Вас нет сообщений</Text>
                            <Text style={styles.noMessageSubtitle}>Здесь Вы можете напрямую обратиться к тех.поддержке и ближайший модератор Вам ответит</Text>
                        </View>
                    )}


                </View>
                <Animated.View
                    style={
                        [styles.messagesContainer,
                        { marginBottom: Platform.OS === 'android' && insets.bottom, bottom: keyboardHeight }
                        ]
                    }
                >
                    {(photoMessage1 !== null || photoMessage2 !== null || photoMessage3 !== null || photoMessage4 !== null || photoMessage5 !== null) && (
                        <View style={{ width: '100%', flexDirection: 'row', flexWrap: 'wrap', position: 'absolute', zIndex: 100, bottom: 80, paddingHorizontal: 20 }}>
                            {photoMessage1 !== null && <PhotoContainer photo={photoMessage1} setPhoto={setPhotoMessage1} />}
                            {photoMessage2 !== null && <PhotoContainer photo={photoMessage2} setPhoto={setPhotoMessage2} />}
                            {photoMessage3 !== null && <PhotoContainer photo={photoMessage3} setPhoto={setPhotoMessage3} />}
                            {photoMessage4 !== null && <PhotoContainer photo={photoMessage4} setPhoto={setPhotoMessage4} />}
                            {photoMessage5 !== null && <PhotoContainer photo={photoMessage5} setPhoto={setPhotoMessage5} />}
                        </View>
                    )}
                    <View style={styles.messageField}>
                        <TextInput
                            value={newMessage}
                            onChangeText={text => setNewMessage(text)}
                            style={styles.messageInput}
                            placeholder='Введите сообщение'
                        />
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                            {photoMessage5 === null && (
                                <TouchableOpacity onPress={() => setIsShowClip(true)}>
                                    <Feather name="paperclip" size={24} color="#412300" />
                                </TouchableOpacity>
                            )}
                            {newMessage !== '' && (
                                <TouchableOpacity onPress={sendMessage}>
                                    <Feather name="send" size={24} color="#412300" />
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                </Animated.View>
                <StatusBar style='dark' />
            </SafeAreaView>
            {isShowClip && <ImageTools takePicture={takePhotoWithCamera} pickPicture={pickImageFromGallery} onClose={() => setIsShowClip(false)} />}
            {isOpenPhotoView && <PhotoView onClose={() => (setIsOpenPhotoView(false), setSelecterPhotoUrl(''))} photoUrl={selectedPhotoUrl} />}
        </View>
    );
};

export default HelpScreen;
