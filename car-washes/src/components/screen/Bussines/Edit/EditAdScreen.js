import { AntDesign, Feather, MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, Text, TextInput, TouchableOpacity, View, SafeAreaView, Platform } from 'react-native';
import UserStorage from '../../../../store/UserStorage';
import createStyles from '../../../../styles/CreateAdScreenStyle';
import { useTheme } from '../../../../theme/ThemeProvider';
import ChooiseImage from '../../../ux/modals/ChooiseImage';
import DeleteCarWash from '../../../ux/modals/DeleteCarWash';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function EditAdScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { ad } = route.params;
    const [data, setData] = useState({
        title: ad.info.title,
        photos: {
            photo1: ad.previews[0] || null,
            photo2: ad.previews[1] || null,
            photo3: ad.previews[2] || null,
            photo4: ad.previews[3] || null,
            photo5: ad.previews[4] || null,
            photo6: ad.previews[5] || null,
            photo7: ad.previews[6] || null,
            photo8: ad.previews[7] || null,
            photo9: ad.previews[8] || null,
            photo10: ad.previews[9] || null
        },
        deletedPhotos: [],
        newPhotos: [],
        description: ad.info.description,
        location: {
            address: ad.location.address,
            longitude: ad.location.longitude,
            latitude: ad.location.latitude
        },
        services: ad.services || [],
        additionalInfo: {
            owner: ad.contactInfo.owner_name,
            contactPhone: ad.contactInfo.contact_phone,
            price: {
                from: ad.contactInfo.minPrice,
                to: ad.contactInfo.maxPrice
            },
            time: {
                from: new Date(ad.contactInfo.time_work_from),
                to: new Date(ad.contactInfo.time_work_to)
            },
            payments: ad.contactInfo.payment_methods ? ad.contactInfo.payment_methods.split(', ').map(payment => payment.trim()) : [],
        }
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isDelete, setIsDelete] = useState(false);
    const { colors } = useTheme();
    const styles = createStyles(colors);
    const insets = useSafeAreaInsets();

    console.log("ad.info.washId", ad.info.washId);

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

    const handleChangeData = (path, value) => {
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
            setData(prevData => ({
                ...prevData,
                newPhotos: [...prevData.newPhotos, result.assets[0].uri]
            }));
            setIsChooseImage(false);
        }
    };

    const takeImage = async () => {
        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setData(prevData => ({
                ...prevData,
                newPhotos: [...prevData.newPhotos, result.assets[0].uri]
            }));
            setIsChooseImage(false);
        }
    };

    const handleDeletePhoto = (photoKey, name) => {
        console.log("photo name: ", name);
        console.log("photo key: ", photoKey);

        // Извлечение имени файла из полного URL
        const formattedImage = name.split('previewImage/')[1];
        console.log("formattedImage", formattedImage);

        if (name.startsWith('https://synqar.kz/api/washes/previewImage/')) {
            // Это старая фотография
            handleChangeData(`photos.${photoKey}`, null);
            setData(prevData => ({
                ...prevData,
                deletedPhotos: [...prevData.deletedPhotos, formattedImage]
            }));
        } else if (name.startsWith('file:///')) {
            // Это новая фотография
            setData(prevData => ({
                ...prevData,
                newPhotos: prevData.newPhotos.filter(photoUri => photoUri !== name)
            }));
        }
    };



    // Combine photos and newPhotos for rendering with correct order
    const combinedPhotos = [
        ...Object.keys(data.photos).filter(key => data.photos[key]).map(key => ({
            key,
            uri: `https://synqar.kz/api/washes/previewImage/${data.photos[key]}`,
            slug: data.photos[key]
        })),
        ...data.newPhotos.map((uri, index) => ({
            key: `newPhoto${index}`,
            uri
        }))
    ];

    const chooiseMethod = () => {
        if (combinedPhotos.length === 10) {
            alert("Превышен допустимый лимит фотографий")
        } else {
            setIsChooseImage(true)
        }
    };

    const saveEdit = async () => {
        const formData = new FormData();

        // Добавляем текстовые и числовые данные
        formData.append("washId", ad.info.washesId);
        formData.append("title", data.title);
        formData.append("description", data.description);
        formData.append("location[address]", data.location.address);
        formData.append("location[longitude]", data.location.longitude);
        formData.append("location[latitude]", data.location.latitude);

        formData.append("deletedPhotos", JSON.stringify(data.deletedPhotos));
        console.log("пошёл на хуй: ", JSON.stringify(data.deletedPhotos))

        data.newPhotos.forEach((photoUri, index) => {
            formData.append("preview", {
                uri: photoUri,
                name: `photo${index + 1}`,
                type: "image/jpeg"
            });
        });


        // Добавляем услуги
        data.services.forEach((service, index) => {
            formData.append(`services[${index}][title]`, service.title);
            formData.append(`services[${index}][price]`, service.price);
        });

        // Добавляем дополнительную информацию
        formData.append("additionalInfo[owner]", data.additionalInfo.owner);
        formData.append("additionalInfo[contactPhone]", data.additionalInfo.contactPhone);
        formData.append("additionalInfo[price][from]", data.additionalInfo.price.from);
        formData.append("additionalInfo[price][to]", data.additionalInfo.price.to);
        formData.append("additionalInfo[time][from]", data.additionalInfo.time.from.toISOString());
        formData.append("additionalInfo[time][to]", data.additionalInfo.time.to.toISOString());
        formData.append("additionalInfo[payments]", data.additionalInfo.payments.join(', '));


        try {
            setIsLoading(true);
            const response = await fetch('https://synqar.kz/api/washes/editWash', {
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
            } else {
                setIsLoading(false);
                Alert.alert("Error", result.message);
            }
        } catch (error) {
            setIsLoading(false);
            Alert.alert("Error", `Failed to save changes: ${error.message}`);
        } finally {
            setIsLoading(false)
        }
    };

    const deleteWash = async () => {
        try {
            const response = await fetch(`https://synqar.kz/api/washes/deleteWash/${ad.info.washId}`);
            const responseJson = await response.json();
            if (responseJson.success) {
                navigation.goBack();
                setIsDelete(false);
            }
        } catch (error) {
            console.log(error);
        }
    }


    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setIsDelete(true)} style={styles.buttonDelete}>
                    <Feather name="trash-2" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>{ad.info.title}</Text>
                    <Text style={styles.subtitle}>Редактирование</Text>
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
                        placeholderTextColor="rgba(255, 255, 255, 0.5)"
                    />
                </View>
                <TouchableOpacity onPress={() => navigation.navigate("EditAddress", { onChange: handleChangeData, data: data })} style={[styles.field, { flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }]}>
                    <TextInput
                        style={styles.input}
                        readOnly={true}
                        value='Адрес'
                    />
                    <View>
                        <MaterialIcons name="keyboard-arrow-right" size={24} color={colors.text} />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("EditService", { onChange: handleChangeData, data: data })} style={[styles.field, { flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }]}>
                    <TextInput
                        style={styles.input}
                        readOnly={true}
                        value='Добавить услугу'
                    />
                    <TouchableOpacity>
                        <MaterialIcons name="keyboard-arrow-right" size={24} color={colors.text} />
                    </TouchableOpacity>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("EditAdditional", { onChange: handleChangeData, data: data })} style={[styles.field, { flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }]}>
                    <TextInput
                        style={styles.input}
                        readOnly={true}
                        value='Добавить доп.информация'
                    />
                    <TouchableOpacity>
                        <MaterialIcons name="keyboard-arrow-right" size={24} color={colors.text} />
                    </TouchableOpacity>
                </TouchableOpacity>
                <Text style={styles.fieldTitle}>Фотографии</Text>
                <ScrollView horizontal={true} style={{ paddingVertical: 6 }}>
                    {combinedPhotos.map((photo, index) => (
                        <View key={index}>
                            <View style={index > 0 ? [styles.photoContainer, { marginLeft: 12 }] : styles.photoContainer}>
                                <Image source={{ uri: photo.uri }} style={styles.photo} />
                                <View style={styles.photoBack} />
                                <TouchableOpacity
                                    style={styles.deletePhoto}
                                    onPress={() => handleDeletePhoto(photo.key, photo.uri)}
                                >
                                    <AntDesign name='close' color="#FFF" size={24} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                    <TouchableOpacity
                        onPress={() => chooiseMethod()}
                        style={[styles.selectPhoto, { marginLeft: 12 }]}
                    >
                        <AntDesign name='plus' color={colors.text} size={24} />
                    </TouchableOpacity>
                </ScrollView>
                <Text style={styles.fieldTitle}>Описание</Text>
                <View style={styles.field}>
                    <TextInput
                        value={data.description}
                        onChangeText={(text) => handleChangeData("description", text)}
                        style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
                        placeholder='Добавить описание акции'
                        placeholderTextColor="rgba(255, 255, 255, 0.5)"
                        multiline={true}
                    />
                </View>
            </ScrollView>
            <View style={[styles.container, { marginBottom: Platform.OS === 'android' && insets.bottom }]}>
                {isSuccess ? (
                    <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.button, { borderRadius: 100, marginTop: 16, backgroundColor: '#3ad11f', borderWidth: 0 }]}>
                        <Text style={styles.buttonText}>Готово</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity onPress={() => saveEdit()} style={[styles.button, { borderRadius: 100, marginTop: 16, backgroundColor: '#0F3DF3' }]}>
                        {isLoading ? (
                            <ActivityIndicator size="large" color="#FFF" />
                        ) : (
                            <Text style={styles.buttonText}>Сохранить</Text>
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
            {isDelete && <DeleteCarWash onClose={() => setIsDelete(false)} accept={deleteWash} />}
        </SafeAreaView>
    );
}

export default EditAdScreen;
