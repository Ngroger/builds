import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";
import { useState } from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import createStyles from '../../styles/MyAdsScreenStyle';
import { useTheme } from "../../theme/ThemeProvider";
import WebViewModal from './modals/WebView';

function MyAdCard({ data, isPromote, setIsPromote }) {
    const navigation = useNavigation();
    const { info, location, previews, contactInfo } = data;
    const { colors } = useTheme();
    const styles = createStyles(colors);

    const [isLoad, setIsLoad] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isFailure, setIsFailure] = useState(false);
    const [url, setUrl] = useState("google.com");
    const [isOpenWebView, setIsOpenWebView] = useState(false);
    const [message, setMessage] = useState('');

    const goToPromote = async _ => {
        try {
            setIsLoad(true);
            setIsPromote();
            const response = await fetch('https://synqar.kz/api/washes/top', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    wash_id: data.info.washId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                setIsLoad(false);
                setMessage('');
                setUrl(responseJson.redirect_url);
                setIsOpenWebView(true);
            } else {
                setIsLoad(false);
                setIsFailure(true);
                setUrl(null);
                setIsOpenWebView(false);
                setMessage(responseJson.message);
            }
        } catch (error) {
            setIsLoad(false);
            setIsFailure(true);
            console.log("go to promote error: ", error);
        }
    }

    const handleBtn = () => {
        if (isPromote) {
            goToPromote();
        } else if (isSuccess) {
            Alert.alert("Успех", "Транзакция будет обрабатываться в течение 2-3 минут");
            setIsSuccess(false);
            setIsFailure(false);
            setIsLoad(false);
            setMessage('');
            setIsOpenWebView(false);
            setUrl(null);
        } else if (isFailure) {
            Alert.alert("Ошибка", "Попробуйте ещё раз");
        } else if (isLoad) {
            Alert.alert("Обработка", "Платёж ещё выполняется");
        } else {
            navigation.navigate("EditAd", { ad: data });
        }
    };



    const getButtonTxt = _ => {
        if (isPromote) return "Продвинуть в топ"
        if (isSuccess) return "Успех"
        if (isFailure) return "Произошла ошибка"
        if (isLoad) return "Обработка"
        else return "Редактировать";
    }

    const getStylesBtn = _ => {
        if (isPromote) return { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#0F3DF3' }
        if (isSuccess) return { backgroundColor: 'green', borderWidth: 0 }
        if (isFailure) return { backgroundColor: 'red', borderWidth: 0 }
        if (isLoad) return "Обработка"
        else return { backgroundColor: '#0F3DF3' }
    }

    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: `https://synqar.kz/api/washes/previewImage/${previews[0]}` }} style={styles.previewImage} />
            </View>
            <View style={styles.info}>
                <Text style={styles.cardTitle}>{info.title}</Text>
                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                    <Text style={styles.cardTitle}>
                        {new Date(contactInfo.time_work_from).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                        {new Date(contactInfo.time_work_to).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                    <View style={{ backgroundColor: '#3AFF71', width: 6, height: 6, borderRadius: 100, marginLeft: 6 }} />
                </View>
            </View>
            <View style={styles.info}>
                <View style={{ flexDirection: 'row', display: 'flex', alignItems: 'center' }}>
                    <FontAwesome name="map-marker" size={24} color="#0F3DF3" />
                    <Text style={[styles.cardTitle, { marginLeft: 6, fontFamily: 'Manpore' }]}>{location.address}</Text>
                </View>
            </View>
            <View style={styles.info}>
                <TouchableOpacity
                    disabled={isLoad}
                    onPress={() => handleBtn()}
                    style={[styles.button, getStylesBtn()]}
                >
                    <Text style={styles.buttonText}>{getButtonTxt()}</Text>
                </TouchableOpacity>
            </View>
            {message && <Text style={styles.error}>{message}</Text>}
            <WebViewModal
                url={url}
                modalVisible={isOpenWebView}
                onClose={() => setIsOpenWebView(false)}
                type='card'
                onSuccess={() => setIsSuccess(true)}
                onFailure={() => setIsFailure(false)}
            />
        </View>
    )
};

export default MyAdCard;
