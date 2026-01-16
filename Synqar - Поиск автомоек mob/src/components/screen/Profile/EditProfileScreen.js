import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import UserStorage from '../../../store/UserStorage';
import styles from '../../../styles/EditProfileStyle';
import { useTheme } from '../../../theme/ThemeProvider';
import ChooiseImage from '../../ux/modals/ChooiseImage';
import DeleteAccount from '../../ux/modals/DeleteAccount';
import SuccessEdit from '../../ux/modals/SuccessEdit';

function EditProfileScreen() {
    const navigation = useNavigation();
    const [isOpenDeleteAccount, setIsOpenDeleteAccount] = useState(false);
    const route = useRoute();
    const { userData } = route.params;
    const [isSave, setIsSave] = useState(false)
    const [data, setData] = useState({
        fullname: userData.name,
        surname: userData.surname,
        phone: userData.phone_number,
        email: userData.email,
        photo: null
    });
    const [isOpenSuccessEdit, setIsOpenSuccessEdit] = useState(false);
    const [userId, setUserId] = useState();
    const [isOpenChoose, setIsOpenChoose] = useState(false);
    const { colors } = useTheme();

    useEffect(() => {
        checkIfModified();
        fetchUserId();
    }, [data]);

    const fetchUserId = async () => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            setUserId(userId);
        }
    }

    const checkIfModified = () => {
        const modified =
            data.fullname !== userData.name ||
            data.surname !== userData.surname ||
            data.phone !== userData.phone_number ||
            data.email !== userData.email;

        console.log(modified);
        setIsSave(modified);
    };

    const handleChangeData = (name, value) => {
        setData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const updateData = async _ => {
        try {
            const response = await fetch('https://synqar.kz/api/user/edit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: data.fullname,
                    surname: data.surname,
                    email: data.email,
                    phone_number: data.phone,
                    user_id: userId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                setIsOpenSuccessEdit(true);
            }
        } catch (error) {
            console.log("update data: ", error);
        }
    };

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== 'granted') {
            Alert.alert('Ошибка доступа', 'Требуется доступ к галерее для выбора фото.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            handleChangeData("photo", result.assets[0].uri);
            setIsOpenChoose(false);
        }
    };

    const takeImage = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();

        if (status !== 'granted') {
            Alert.alert('Ошибка доступа', 'Требуется доступ к камере для съёмки.');
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            handleChangeData("photo", result.assets[0].uri);
            setIsOpenChoose(false);
        }
    };


    const savePhoto = async () => {
        try {
            const formData = new FormData();
            formData.append('newImage', {
                uri: data.photo,
                name: `newImage`,
                type: "image/jpeg"
            });
            formData.append("user_id", userId);

            const response = await fetch("https://synqar.kz/api/user/updatePhoto", {
                method: "POST",
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                body: formData
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                handleChangeData("photo", null);
                Alert.alert("Сообщение", "Фотография профиля успешно изменена");
            }
        } catch (error) {
            console.log("save photo error: ", error);
        }
    };

    return (
        <View style={[styles.background, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.buttonBack, { backgroundColor: colors.backButton }]}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={[styles.title, { color: colors.text }]}>Профиль</Text>
                    <Text style={[styles.subtitle, { color: colors.thinText }]}>Редактирование</Text>
                </View>
            </View>
            <View style={styles.imageContainer}>
                {data.photo ? (
                    <>
                        <Image source={{ uri: data.photo }} style={styles.image} />
                        <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                            <TouchableOpacity onPress={() => handleChangeData("photo", null)}>
                                <Text style={[styles.editImageButtonText, { color: colors.text }]}>Отменить</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={{ marginLeft: 12 }} onPress={() => savePhoto()}>
                                <Text style={[styles.editImageButtonText, { color: colors.text }]}>Сохранить</Text>
                            </TouchableOpacity>
                        </View>
                    </>
                ) : (
                    <>
                        <Image source={{ uri: `https://synqar.kz/api/user/profileImage/${userData.photo_profile}` }} style={styles.image} />
                        <TouchableOpacity onPress={() => setIsOpenChoose(true)}>
                            <Text style={[styles.editImageButtonText, { color: colors.text }]}>Изменить фото профиля</Text>
                        </TouchableOpacity>
                    </>
                )}

            </View>
            <View style={styles.container}>
                <View style={styles.fieldsContainer}>
                    <View style={[styles.field, { width: '48%', backgroundColor: colors.card }]}>
                        <TextInput
                            value={data.fullname}
                            onChangeText={(text) => handleChangeData("fullname", text)}
                            style={[styles.input, { color: colors.text }]}
                            placeholderTextColor={colors.text}
                        />
                    </View>
                    <View style={[styles.field, { width: '48%', backgroundColor: colors.card }]}>
                        <TextInput
                            value={data.surname}
                            onChangeText={(text) => handleChangeData("surname", text)}
                            style={[styles.input, { color: colors.text }]}
                            placeholderTextColor={colors.text}
                        />
                    </View>
                </View>
                <View style={[styles.field, { marginTop: 16, backgroundColor: colors.card }]}>
                    <TextInput
                        value={data.phone}
                        onChangeText={(text) => handleChangeData("phone", text)}
                        style={[styles.input, { color: colors.text }]}
                        placeholderTextColor={colors.text}
                    />
                </View>
                <View style={[styles.field, { marginTop: 16, backgroundColor: colors.card }]}>
                    <TextInput
                        value={data.email}
                        onChangeText={(text) => handleChangeData("email", text)}
                        style={[styles.input, { color: colors.text }]}
                        placeholderTextColor={colors.text}
                    />
                </View>
                <TouchableOpacity onPress={() => navigation.navigate("EditPassword")} style={[styles.field, { marginTop: 16, flexDirection: 'row', alignItems: 'center', display: 'flex', justifyContent: 'space-between', backgroundColor: colors.card, padding: 16, paddingHorizontal: 18 }]}>
                    <Text style={[styles.input, { color: colors.text }]}>Изменить пароль</Text>
                    <TouchableOpacity onPress={() => navigation.navigate("EditPassword")}>
                        <SimpleLineIcons name="arrow-right" size={16} color={colors.thinText} />
                    </TouchableOpacity>
                </TouchableOpacity>
                {isSave && (
                    <TouchableOpacity onPress={() => updateData()} style={styles.buttonSave}>
                        <Text style={styles.buttonText}>Сохранить</Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => setIsOpenDeleteAccount(true)} style={styles.buttonDelete}>
                    <Text style={[styles.buttonText, { color: '#FF6464' }]}>Удалить аккаунт</Text>
                </TouchableOpacity>
            </View>
            {isOpenDeleteAccount && <DeleteAccount onClose={() => setIsOpenDeleteAccount(false)} />}
            {isOpenSuccessEdit && <SuccessEdit onClose={() => (setIsOpenSuccessEdit(false), navigation.goBack())} />}
            <ChooiseImage
                modalVisible={isOpenChoose}
                onClose={() => setIsOpenChoose(false)}
                pickImage={pickImage}
                takeImage={takeImage}
            />

        </View>
    )
};

export default EditProfileScreen;
