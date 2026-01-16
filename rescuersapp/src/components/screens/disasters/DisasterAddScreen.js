import { Alert, Image, Keyboard, SafeAreaView, Text, TextInput, TouchableWithoutFeedback, TouchableOpacity, View } from 'react-native';
import createStyles from '../../../styles/DisasterAddScreenStyle';
import Navbar from '../../ux/Navbar';

import { AntDesign } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import UserStorage from '../../../store/UserStorage';
import { useTheme } from '../../../themes/ThemeProvider';
import PhotoChooiseModal from '../../ux/modals/PhotoChooiseModal';

function DisasterAddScreen() {
    const [data, setData] = useState({
        title: "",
        description: "",
        photo1: null,
        photo2: null
    });
    const [isOpenChooise, setIsOpenChooise] = useState(false);
    const [selectedPhoto, setSelectdPhoto] = useState();
    const [userId, setUserId] = useState();
    const navigation = useNavigation();
    const { t } = useTranslation();
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaInsets();
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

    useEffect(() => {
        const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
            setIsKeyboardVisible(true);
        });
        const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
            setIsKeyboardVisible(false);
        });

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);

    useEffect(() => {
        fetchUserId();
    }, []);

    const fetchUserId = async () => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            setUserId(userId);
        }
    }

    const handleChangeInput = (name, value) => {
        setData(prevData => ({
            ...prevData,
            [name]: value
        }));
    }

    const takePhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Camera permissions are required to take a photo.');
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 1,
        });

        if (!result.canceled) {
            setData(prevData => ({
                ...prevData,
                [selectedPhoto]: result.assets[0].uri
            }));
        }
        setIsOpenChooise(false);
    };

    const pickPhoto = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'Media Library permissions are required to pick a photo.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 1,
        });

        if (!result.canceled) {
            setData(prevData => ({
                ...prevData,
                [selectedPhoto]: result.assets[0].uri
            }));
        }
        setIsOpenChooise(false);
    };

    const openChooise = (photo) => {
        setSelectdPhoto(photo);
        setIsOpenChooise(true);
    }

    const removePhoto = (photo) => {
        setData(prevData => ({
            ...prevData,
            [photo]: null
        }));
    }

    const addDisaster = async () => {
        const formData = new FormData();
        formData.append('photo', {
            uri: data.photo1,
            name: 'photo.jpg',
            type: 'image/jpeg'
        });
        formData.append('photo_preview', {
            uri: data.photo2,
            name: 'photo.jpg',
            type: 'image/jpeg'
        });
        formData.append("title", data.title);
        formData.append("description", data.description);
        formData.append("type", "Пользовательские");
        formData.append("user_id", userId);
        formData.append("date", new Date().toLocaleDateString()); // Используйте ISO формат даты

        try {
            const response = await fetch('https://spasateli.kz/api/user/disasters/add-disaster', {
                method: 'POST',
                body: formData
            });

            const responseJson = await response.json();
            console.log(responseJson);

            if (responseJson.success) {
                navigation.goBack();
            }
        } catch (error) {
            console.log("addDisaster: ", error);
        }
    };


    return (
        <View style={[styles.background, { backgroundColor: colors.background }]}>
            <Navbar position='relative' title={t("menu-list.disasters")} isLogo={false} />
            { isKeyboardVisible && 
                <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                    <View style={styles.closeKeyboardBtn} />
                </TouchableWithoutFeedback>
            }
            <View style={styles.container}>
                <Text style={[styles.title, { color: colors.text }]}>{t("add-disasters.title")}</Text>
                <View style={[styles.field, { borderBottomColor: colors.text }]}>
                    <Text style={[styles.fieldTitle, { color: colors.text }]}>{t("add-disasters.title-title")}</Text>
                    <TextInput placeholderTextColor={colors.thinText} name="title" value={data.title} onChangeText={(text) => handleChangeInput("title", text)} placeholder={t("add-disasters.title-placeholder")} style={styles.input} />
                </View>
                <View style={{ marginTop: 12 }}>
                    <Text style={[styles.fieldTitle, { color: colors.text }]}>Фото</Text>
                    <View style={styles.photoContainer}>
                        {data.photo1 ? (
                            <View style={styles.selectedImageContainer}>
                                <Image source={{ uri: data.photo1 }} style={styles.selectedImage} />
                                <TouchableOpacity onPress={() => removePhoto("photo1")} style={styles.addPhoto}>
                                    <AntDesign name='close' color='#FFF' size={20} />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <View style={[styles.photoSelect, { backgroundColor: colors.card }]}>
                                <TouchableOpacity onPress={() => openChooise("photo1")} style={styles.addPhoto}>
                                    <AntDesign name='plus' color='#FFF' size={20} />
                                </TouchableOpacity>
                            </View>
                        )}
                        {data.photo2 ? (
                            <View style={[styles.selectedImageContainer, { marginLeft: 12 }]}>
                                <Image source={{ uri: data.photo2 }} style={styles.selectedImage} />
                                <TouchableOpacity onPress={() => removePhoto("photo2")} style={styles.addPhoto}>
                                    <AntDesign name='close' color='#FFF' size={20} />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <View style={[styles.photoSelect, { marginLeft: 12, backgroundColor: colors.card }]}>
                                <TouchableOpacity onPress={() => openChooise("photo2")} style={styles.addPhoto}>
                                    <AntDesign name='plus' color='#FFF' size={20} />
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
                <View style={[styles.field, { borderBottomColor: colors.text }]}>
                    <Text style={[styles.fieldTitle, { color: colors.text }]}>{t("add-disasters.description-title")}</Text>
                    <TextInput placeholderTextColor={colors.thinText} name="description" value={data.description} onChangeText={(text) => handleChangeInput("description", text)} multiline={true} placeholder={t("add-disasters.description-placeholder")} style={[styles.input, { height: 150, textAlignVertical: 'top' }]} />
                </View>
            </View>
            <View style={[styles.buttonContainer, { paddingBottom: insets.bottom }]}>
                <TouchableOpacity onPress={() => addDisaster()} style={styles.button}>
                    <Text style={styles.buttonText}>{t("public-button")}</Text>
                </TouchableOpacity>
            </View>
            <PhotoChooiseModal takePhoto={takePhoto} pickPhoto={pickPhoto} modalVisible={isOpenChooise} closeModal={() => setIsOpenChooise(false)} />
        </View>
    )
};

export default DisasterAddScreen;