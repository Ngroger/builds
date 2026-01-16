import { Animated, Easing, Image, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/DisasterScreen';
import Navbar from '../../ux/Navbar';

import { useFocusEffect, useRoute } from '@react-navigation/native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import UserStorage from '../../../store/UserStorage';
import { useTheme } from '../../../themes/ThemeProvider';
import Comment from '../../ux/Comment';
import WriteComment from '../../ux/WriteComment';

function DisasterScreen() {
    const route = useRoute();
    const { data } = route.params;
    const [comments, setComments] = useState([]);
    const [isAllComments, setIsAllComments] = useState(false);
    const { t } = useTranslation();
    const { colors } = useTheme();

    const keyboardHeight = useRef(new Animated.Value(0)).current;
    const insets = useSafeAreaInsets();

    useFocusEffect(
        useCallback(() => {
            fetchComments();
        }, [comments])
    );

    useEffect(() => {
        fetchUpdateView();
    }, [])

    const fetchUpdateView = async _ => {
        try {
            const userId = await UserStorage.getUserId();
            if (userId) {
                await fetch(`https://spasateli.kz/api/user/disasters/views/${userId}/${data.nat_dis_id}`);
            }
        } catch (error) {
            console.log('');
        }
    }

    const fetchComments = async () => {
        try {
            const response = await fetch(`https://spasateli.kz/api/user/disasters/${data.nat_dis_id}/messages`);
            const responseJson = await response.json();

            if (responseJson.success) {
                setComments(responseJson.comments);
            }
        } catch (error) {
            console.log("Fetch Comments Error: ", error);
        }
    };

    useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
            Animated.timing(keyboardHeight, {
                toValue: e.endCoordinates.height,
                duration: 10,
                useNativeDriver: false,
                easing: Easing.out(Easing.poly(5))
            }).start();
        });
        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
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

    const displayedComments = isAllComments ? comments : comments.slice(0, 3);

    return (
        <View style={[styles.background, { backgroundColor: colors.background, flex: 1 }]}>
            <Navbar backgroundColor='#FFF' title={t("menu-list.disasters")} isLogo={false} />
            <ScrollView
                contentContainerStyle={{ paddingBottom: 200 }}
                keyboardShouldPersistTaps="handled"
            >
                <View style={{ flex: 1 }}>
                    <View style={styles.container}>
                        <View style={styles.authorContainer}>
                            <Image source={{ uri: `https://spasateli.kz/api/user/avatar/${data.author.photo}` }} style={styles.photoProfile} />
                            <View style={{ marginLeft: 6 }}>
                                <Text style={[styles.fullname, { color: colors.text }]}>{data.author.name} {data.author.surname}</Text>
                                <Text style={[styles.typeOfAccount, { color: colors.thinText }]}>{data.author.type}</Text>
                            </View>
                        </View>
                        <Text style={[styles.date, { color: colors.thinText }]}>{t("disasters-screen.created-at")}: {data.date}</Text>
                    </View>
                    <Image source={{ uri: `https://spasateli.kz/api/user/disaster/image/${data.photo}` }} style={styles.image} />
                    <View style={[styles.container, { marginTop: 0 }]}>
                        <Text style={[styles.title, { color: colors.text }]}>{data.title}</Text>
                        <Text style={[styles.description, { color: colors.text }]}>{data.description}</Text>
                    </View>
                    <View style={[styles.container, { marginTop: 12 }]}>
                        {displayedComments.map((item, index) => (
                            <Comment key={index} data={item} />
                        ))}
                    </View>
                    {comments.length > 3 && (
                        <TouchableOpacity onPress={() => setIsAllComments(!isAllComments)} style={styles.readMoreButton}>
                            <Text style={[styles.readMoreButtonText, { color: colors.thinText }]}>{isAllComments ? t('hide-button') : t("read-more-button")}</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </ScrollView>

            <Animated.View style={{
                position: 'absolute',
                bottom: keyboardHeight,
                left: 0,
                right: 0,
                paddingBottom: insets.left
            }}>
                <WriteComment apiKey="disasters" id={data.nat_dis_id} />
            </Animated.View>
        </View>
    );
}

export default DisasterScreen;
