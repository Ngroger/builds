import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Alert, Image, Platform, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import createStyles from '../../styles/AdModalStyle';
import { useTheme } from "../../theme/ThemeProvider";

function AdModal({ data, onClose, route, stopRoute, isRoute, myLocation, routeCords }) {
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const [isShowInfo, setIsShowInfo] = useState(true);
    const [isLoad, setIsLoad] = useState(false);
    const insets = useSafeAreaInsets();

    const goToRoute = async () => {
        try {
            setIsLoad(true);
            await myLocation();
            await route();
        } catch (err) {
            Alert.alert("Ошибка", "Не удалось построить маршрут.");
        } finally {
            setIsLoad(false);
        }
    };

    const customBottom = insets.bottom + (Platform.OS === 'android' && 16)

    return (
        <View style={[styles.container, { height: 'auto' }]}>
            <View style={[styles.headers, { marginBottom: isShowInfo ? 6 : 76 + customBottom }]}>
                <TouchableOpacity onPress={() => setIsShowInfo(!isShowInfo)} style={styles.hideButton}>
                    <MaterialIcons
                        name={
                            isShowInfo ?
                                "keyboard-arrow-down" :
                                "keyboard-arrow-up"
                        }
                        size={14}
                        color="#FFF"
                    />
                </TouchableOpacity>
            </View>
            {isShowInfo && (
                <>
                    <View style={styles.containerHeader}>
                        <View style={{ justifyContent: 'space-between', flex: 1 }}>
                            <View>
                                <Text style={styles.title}>{data.info.title}</Text>
                                <Text style={styles.address}>{data.location.address}</Text>
                                <View style={styles.timeContainer}>
                                    <Text style={styles.time}>
                                        {new Date(data.contactInfo.time_work_from).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                                        {new Date(data.contactInfo.time_work_to).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </Text>
                                    <View style={styles.dot} />
                                </View>
                            </View>
                            <View style={styles.starsContainer}>
                                {[1, 2, 3, 4, 5].map((item, index) => (
                                    <Ionicons
                                        key={index}
                                        style={item > 1 && { marginLeft: 4 }}
                                        name="star"
                                        color={data.reviews.totalRate >= item ? "#0F3DF3" : colors.thinText}
                                        size={16}
                                    />
                                ))}
                                <Text style={styles.totalReviews}>({data.reviews.totalReviews})</Text>
                            </View>
                        </View>
                        <Image style={styles.image} source={{ uri: `https://synqar.kz/api/washes/previewImage/${data.previews[0]}` }} />
                    </View>
                    {isRoute ? (
                        <TouchableOpacity onPress={() => stopRoute()} style={[styles.button, { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#0F3DF3', marginBottom: 76 + customBottom }]}>
                            <Text style={[styles.buttonText, { color: colors.text }]}>Отменить</Text>
                        </TouchableOpacity>
                    ) : (
                        <>
                            <TouchableOpacity
                                disabled={isLoad || routeCords.length > 0}
                                onPress={goToRoute}
                                style={[styles.button, { marginBottom: 0, opacity: isLoad ? 0.6 : 1 }]}
                            >
                                {isLoad ? (
                                    <Text style={styles.buttonText}>Прокладываем маршрут...</Text>
                                ) : (
                                    <Text style={styles.buttonText}>В путь</Text>
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity onPress={onClose} style={[styles.button, { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#0F3DF3', marginTop: 6, marginBottom: 76 + customBottom }]}>
                                <Text style={[styles.buttonText, { color: colors.text }]}>Закрыть</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </>
            )}
        </View>
    )
};

export default AdModal;
