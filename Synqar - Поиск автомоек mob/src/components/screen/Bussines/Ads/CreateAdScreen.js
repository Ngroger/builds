import { AntDesign, MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState, useRef } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, View, SafeAreaView, Platform } from 'react-native';
import UserStorage from '../../../../store/UserStorage';
import createStyles from '../../../../styles/CreateAdScreenStyle';
import { useTheme } from '../../../../theme/ThemeProvider';
import ChooiseImage from '../../../ux/modals/ChooiseImage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function CreateAdScreen() {
    const navigation = useNavigation();
    const [data, setData] = useState({
        title: "",
        photos: {
            photo1: null,
            photo2: null,
            photo3: null,
            photo4: null,
            photo5: null,
            photo6: null,
            photo7: null,
            photo8: null,
            photo9: null,
            photo10: null
        },
        description: "",
        location: {
            address: "",
            longitude: "",
            latitude: ""
        },
        services: [],
        additionalInfo: {
            owner: "",
            contactPhone: "",
            price: {
                from: "",
                to: ""
            },
            time: {
                from: new Date(),
                to: new Date()
            },
            payments: [],
            qr: {
                url: ""
            }
        },
        userInfo: {
            userId: "",
        }
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaInsets();
    const isForceLeave = useRef(false);

    const isDataTouched = () => {
        return (
            data.title !== "" ||
            Object.values(data.photos).some(photo => photo !== null) ||
            data.description !== "" ||
            data.location.address !== "" ||
            data.services.length > 0 ||
            data.additionalInfo.owner !== "" ||
            data.additionalInfo.contactPhone !== "" ||
            data.additionalInfo.price.from !== "" ||
            data.additionalInfo.price.to !== "" ||
            data.additionalInfo.payments.length > 0 ||
            data.additionalInfo.qr.url !== ""
        );
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener('beforeRemove', (e) => {
            if (isForceLeave.current) return;

            if (!isDataTouched()) return;

            e.preventDefault();

            Alert.alert(
                'Внимание',
                'Все несохранённые изменения будут стёрты. Продолжить?',
                [
                    { text: 'Нет', style: 'cancel' },
                    {
                        text: 'Да',
                        style: 'destructive',
                        onPress: () => navigation.dispatch(e.data.action),
                    },
                ]
            );
        });

        return unsubscribe;
    }, [navigation, data]);

    useEffect(() => {
        fetchUserInfo();
    }, []);

    const fetchUserInfo = async () => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            handleChangeData("userInfo.userId", userId);
        }
    }

    const [isChooseImage, setIsChooseImage] = useState(false);
    const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

    const handleChangeData = (path, value) => {
        console.log(path, value)
        setData(prevData => {
            const updateData = (data, path, value) => {
                const [first, ...rest] = path.split('.');

                if (rest.length === 0) {
                    return {
                        ...data,
                        [first]: value
                    };
                }

                return {
                    ...data,
                    [first]: Array.isArray(data[first])
                        ? data[first].map((item, index) =>
                            index === Number(rest[0])
                                ? updateData(item, rest.slice(1).join('.'), value)
                                : item
                        )
                        : updateData(data[first], rest.join('.'), value)
                };
            };

            return updateData(prevData, path, value);
        });
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            handleChangeData(`photos.photo${selectedPhotoIndex + 1}`, result.assets[0].uri);
            setIsChooseImage(false);
        }
    };

    const takeImage = async () => {
        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            handleChangeData(`photos.photo${selectedPhotoIndex + 1}`, result.assets[0].uri);
            setIsChooseImage(false);
        }
    };

    const handleDeletePhoto = (photoKey) => {
        handleChangeData(`photos.${photoKey}`, null);
    };

    const createWash = async () => {
        const formData = new FormData();

        formData.append("title", data.title);
        formData.append("description", data.description);
        formData.append("location[address]", data.location.address);
        formData.append("location[longitude]", data.location.longitude);
        formData.append("location[latitude]", data.location.latitude);

        Object.keys(data.photos).forEach((key, index) => {
            if (data.photos[key]) {
                formData.append("preview", {
                    uri: data.photos[key],
                    name: `photo${index + 1}`,
                    type: "image/jpeg"
                });
            }
        });

        data.services.forEach((service, index) => {
            formData.append(`services[${index}][title]`, service.title);
            formData.append(`services[${index}][price]`, service.price);
        });

        formData.append("additionalInfo[owner]", data.additionalInfo.owner);
        formData.append("additionalInfo[contactPhone]", data.additionalInfo.contactPhone);
        formData.append("additionalInfo[price][from]", data.additionalInfo.price.from);
        formData.append("additionalInfo[price][to]", data.additionalInfo.price.to);
        formData.append("additionalInfo[time][from]", data.additionalInfo.time.from.toISOString());
        formData.append("additionalInfo[time][to]", data.additionalInfo.time.to.toISOString());
        formData.append("additionalInfo[payments]", data.additionalInfo.payments.join(', '));
        formData.append("additionalInfo[qr][url]", data.additionalInfo.qr.url);
        formData.append("userInfo[userId]", data.userInfo.userId);

        try {
            setIsLoading(true)
            const response = await fetch('https://synqar.kz/api/washes/createWash', {
                method: 'POST',
                headers: {
                    'Content-Type': 'multipart/form-data'
                },
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                setIsLoading(false);
                setIsSuccess(true);
                isForceLeave.current = true;
                navigation.goBack();
            } else {
                Alert.alert("Error", result.message);
            }
        } catch (error) {
            setIsLoading(false)
            Alert.alert("Error", `Failed to create wash: ${error.message}`);
        }
    };

    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Профиль</Text>
                    <Text style={styles.subtitle}>Выложить объявление</Text>
                </View>
            </View>
            <ScrollView 
                style={styles.container}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ paddingBottom: 200 }}
            >
                <View style={styles.field}>
                    <TextInput
                        value={data.title}
                        onChangeText={(text) => handleChangeData("title", text)}
                        style={styles.input}
                        placeholder='Добавить заголовок акции'
                        placeholderTextColor={colors.text}
                    />
                </View>
                <TouchableOpacity onPress={() => navigation.navigate("AddressScreen", { onChange: handleChangeData, data: data })} style={[styles.field, { flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }]}>
                    <TextInput
                        style={styles.input}
                        readOnly={true}
                        value='Адрес'
                    />
                    <View>
                        <MaterialIcons name="keyboard-arrow-right" size={24} color={colors.thinText} />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("Services", { onChange: handleChangeData, data: data })} style={[styles.field, { flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }]}>
                    <TextInput
                        style={styles.input}
                        readOnly={true}
                        value='Добавить услугу'
                    />
                    <TouchableOpacity>
                        <MaterialIcons name="keyboard-arrow-right" size={24} color={colors.thinText} />
                    </TouchableOpacity>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("AdditionalInfo", { onChange: handleChangeData, data: data })} style={[styles.field, { flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }]}>
                    <TextInput
                        style={styles.input}
                        readOnly={true}
                        value='Добавить доп.информация'
                    />
                    <TouchableOpacity>
                        <MaterialIcons name="keyboard-arrow-right" size={24} color={colors.thinText} />
                    </TouchableOpacity>
                </TouchableOpacity>
                <Text style={styles.fieldTitle}>Фотографии</Text>
                <ScrollView horizontal={true} style={{ paddingVertical: 6 }}>
                    {Object.keys(data.photos).map((key, index) => (
                        <View key={index}>
                            {data.photos[key] ? (
                                <View style={index > 0 ? [styles.photoContainer, { marginLeft: 12 }] : styles.photoContainer}>
                                    <Image source={{ uri: data.photos[key] }} style={styles.photo} />
                                    <View style={styles.photoBack} />
                                    <TouchableOpacity
                                        style={styles.deletePhoto}
                                        onPress={() => handleDeletePhoto(key)}
                                    >
                                        <AntDesign name='close' color={colors.thinText} size={24} />
                                    </TouchableOpacity>
                                </View>
                            ) : (
                                <TouchableOpacity
                                    onPress={() => {
                                        setSelectedPhotoIndex(index);
                                        setIsChooseImage(true);
                                    }}
                                    style={index > 0 ? [styles.selectPhoto, { marginLeft: 12 }] : styles.selectPhoto}
                                >
                                    <AntDesign name='plus' color={colors.thinText} size={24} />
                                </TouchableOpacity>
                            )}
                        </View>
                    ))}
                </ScrollView>
                <Text style={styles.fieldTitle}>Описание</Text>
                <View style={styles.field}>
                    <TextInput
                        value={data.description}
                        multiline={true}
                        onChangeText={(text) => handleChangeData("description", text)}
                        style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
                        placeholder='Добавить описание автомойки'
                        placeholderTextColor={colors.text}

                    />
                </View>
            </ScrollView>
            <View style={[styles.container, { marginBottom: Platform.OS === 'android' && insets.bottom }]}>
                {isSuccess ? (
                    <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.button, { borderRadius: 100, marginTop: 16, backgroundColor: '#3ad11f', borderWidth: 0 }]}>
                        <Text style={styles.buttonText}>Готово</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity onPress={() => createWash()} style={[styles.button, { borderRadius: 100, marginTop: 16, backgroundColor: '#0F3DF3' }]}>
                        {isLoading ? (
                            <ActivityIndicator size="large" color="#FFF" />
                        ) : (
                            <Text style={styles.buttonText}>Выложить объявление</Text>
                        )}
                    </TouchableOpacity>
                )}
            </View>

            <ChooiseImage
                modalVisible={isChooseImage}
                onClose={() => setIsChooseImage(false)}
                takeImage={takeImage}
                pickImage={pickImage}
            />
        </SafeAreaView>
    );
}

export default CreateAdScreen;
