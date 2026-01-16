import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';
import image1 from '../../../images/achievements/2.png';
import UserStorage from '../../../store/UserStorage';
import styles from '../../../styles/AchievementsScreenStyle';
import { useTheme } from '../../../themes/ThemeProvider';

const Hexagon = ({ size, color, borderColor, borderWidth, imageSource }) => {
    const points = [
        { x: size * Math.cos(0), y: size * Math.sin(0) },
        { x: size * Math.cos((2 * Math.PI) / 6), y: size * Math.sin((2 * Math.PI) / 6) },
        { x: size * Math.cos((4 * Math.PI) / 6), y: size * Math.sin((4 * Math.PI) / 6) },
        { x: size * Math.cos((6 * Math.PI) / 6), y: size * Math.sin((6 * Math.PI) / 6) },
        { x: size * Math.cos((8 * Math.PI) / 6), y: size * Math.sin((8 * Math.PI) / 6) },
        { x: size * Math.cos((10 * Math.PI) / 6), y: size * Math.sin((10 * Math.PI) / 6) },
    ].map(point => `${point.x},${point.y}`).join(' ');

    return (
        <View style={{ width: size * 2 + borderWidth, height: size * 2 + borderWidth }}>
            <Svg
                height={size * 2 + borderWidth}
                width={size * 2 + borderWidth}
                viewBox={`-${size + borderWidth / 2} -${size + borderWidth / 2} ${size * 2 + borderWidth} ${size * 2 + borderWidth}`}
                style={{ transform: [{ rotate: '90deg' }] }}
            >
                <Polygon
                    points={points}
                    fill={color}
                    stroke={borderColor}
                    strokeWidth={borderWidth}
                />
            </Svg>
            <Image
                source={{ uri: imageSource }}
                style={[
                    styles.image,
                    { width: size, height: size }
                ]}
            />
        </View>
    );
};

function AchievementsScreen() {
    const navigation = useNavigation();
    const { t } = useTranslation();
    const { colors } = useTheme();
    const [achievements, setAchievements] = useState([]);
    const [isLoad, setIsLoad] = useState();

    useFocusEffect(
        useCallback(() => {
            fetchAchievments()
        }, [])
    );

    const fetchAchievments = async _ => {
        try {

            const user_id = await UserStorage.getUserId();
            if (user_id) {
                const response = await fetch(`https://spasateli.kz/api/user/achievement/${user_id}`);

                const responseJson = await response.json();

                if (responseJson.success) {
                    setAchievements(responseJson.achievements);
                    setIsLoad(false);
                }
            }
        } catch (error) {
            console.log('Fetch Achievements Error', error);
        } finally {
            setIsLoad(false);
        }
    };

    return (
        <SafeAreaView style={[styles.background, { backgroundColor: colors.background }]}>
            <View style={styles.navbar}>
                <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.goBack, { backgroundColor: colors.card }]}>
                        <MaterialIcons name="arrow-left" size={20} color="rgba(225, 55, 55, 1)" />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: colors.text }]}>{t("profile-screen.achievments")}</Text>
                </View>
            </View>
            {isLoad && (
                <View style={styles.loadContainer}>
                    <Text style={[styles.loadTxt, { color: colors.text }]}>
                        {t('achievments.load-txt')}
                    </Text>
                </View>
            )}
            {!isLoad && (
                <ScrollView style={{ marginTop: 12 }}>
                    <View style={styles.container}>
                        {achievements?.map((item, index) => {
                            const progressPercent = Math.min((item.progress / item.max_count) * 100, 100); // не больше 100%

                            return (
                                <View key={index} style={styles.achievement}>
                                    <Hexagon
                                        size={50}
                                        color="rgba(225, 55, 55, 0.7)"
                                        borderColor="rgba(225, 55, 55, 1)"
                                        borderWidth={5}
                                        imageSource={`https://spasateli.kz/api/user/achievement/image/${item.image_url}`}
                                    />
                                    <View style={styles.achievementInfo}>
                                        <Text style={[styles.achievementTitle, { color: colors.text }]}>{t(`achievments.${item.name}`)}</Text>
                                        <Text style={[styles.achievementSubtitle, { color: colors.text }]}>{t(`achievments.${item.description}`)}</Text>
                                        <View style={styles.progress}>
                                            <Text style={[styles.progressText, { color: colors.text }]}>{item.progress} / {item.max_count}</Text>
                                            <View style={[styles.progressBar, { backgroundColor: colors.thinText }]}>
                                                <View style={[styles.bar, { width: `${progressPercent}%` }]} />
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            );
                        })}
                    </View>

                </ScrollView>
            )}

        </SafeAreaView>
    )
};

export default AchievementsScreen;