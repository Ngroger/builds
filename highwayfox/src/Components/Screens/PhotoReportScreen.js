import { AntDesign, Entypo, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/PhotoReportStyle';

function PhotoReportScreen({ route }) {
    const navigate = useNavigation();
    const [photo1, setPhoto1] = useState(null);
    const [photo2, setPhoto2] = useState(null);
    const [photo3, setPhoto3] = useState(null);
    const [photo4, setPhoto4] = useState(null);
    const [photo5, setPhoto5] = useState(null);
    const [isLoad, setIsLoad] = useState(false);

    const { clientId, driverId, showMessage } = route.params;
    const navigation = useNavigation();

    const pickImage = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();

        if (status !== 'granted') {
            alert('Приложению нужен доступ к фотокамере');
            return;
        }

        if (photo5) {
            alert('Максимум 5 фотографий');
        } else {
            let result = await ImagePicker.launchCameraAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [4, 3],
                quality: 1,
            });

            if (!result.canceled) {
                if (!photo1) {
                    setPhoto1(result.assets[0].uri);
                } else if (!photo2) {
                    setPhoto2(result.assets[0].uri);
                } else if (!photo3) {
                    setPhoto3(result.assets[0].uri);
                } else if (!photo4) {
                    setPhoto4(result.assets[0].uri);
                } else if (!photo5) {
                    setPhoto5(result.assets[0].uri);
                }
            }
        }
    };

    const deletePhoto = (index) => {
        switch (index) {
            case 1:
                setPhoto1(null);
                break;
            case 2:
                setPhoto2(null);
                break;
            case 3:
                setPhoto3(null);
                break;
            case 4:
                setPhoto4(null);
                break;
            case 5:
                setPhoto5(null);
                break;
            default:
                break;
        }
    };

    const sendReport = async () => {
        setIsLoad(true);
        const formData = new FormData();
        formData.append('clientId', clientId);
        formData.append('driverId', driverId);
        formData.append('photo1', { uri: photo1, name: 'photo1.jpg', type: 'image/jpg' });
        formData.append('photo2', { uri: photo2, name: 'photo2.jpg', type: 'image/jpg' });
        formData.append('photo3', { uri: photo3, name: 'photo3.jpg', type: 'image/jpg' });
        formData.append('photo4', { uri: photo4, name: 'photo4.jpg', type: 'image/jpg' });
        formData.append('photo5', { uri: photo5, name: 'photo5.jpg', type: 'image/jpg' });

        try {
            const response = await fetch('https://amanat-global.garcom.kz/api-sendPhotoReport', {
                method: 'POST',
                body: formData,
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.ok) {
                setIsLoad(false);
                showMessage();
                navigation.navigate('Main');
            } else {
                setIsLoad(false);
                console.error('Failed to upload photos.');
            }
        } catch (error) {
            console.error('Error uploading photos:', error);
        } finally {
            setIsLoad(false);
        }
    };

    const isDisabled = photo5 === null || isLoad;

    return (
        <View style={styles.background}>
            <TouchableOpacity onPress={() => navigate.goBack()} style={styles.navbar}>
                <SimpleLineIcons style={styles.menuIconContainer} name="arrow-left" size={24} color="#412300" />
                <Text style={styles.title}>Фотоотчёт</Text>
            </TouchableOpacity>
            <View style={styles.container}>
                <View style={styles.loadPhotoContainer}>
                    <TouchableOpacity style={styles.pickPhoto} onPress={pickImage}>
                        <Entypo name="plus" size={32} color="#FFF" />
                    </TouchableOpacity>
                    <Text>Загрузить фото</Text>
                </View>
                <View style={styles.photos}>
                    {photo1 && (
                        <View style={styles.photoContainer}>
                            <TouchableOpacity style={styles.deleteButton} onPress={() => deletePhoto(1)}>
                                <AntDesign name="close" size={28} color="#000" />
                            </TouchableOpacity>
                            <Image source={{ uri: photo1 }} style={styles.photo} />
                        </View>
                    )}
                    {photo2 && (
                        <View style={styles.photoContainer}>
                            <TouchableOpacity style={styles.deleteButton} onPress={() => deletePhoto(2)}>
                                <AntDesign name="close" size={28} color="#000" />
                            </TouchableOpacity>
                            <Image source={{ uri: photo2 }} style={styles.photo} />
                        </View>
                    )}
                    {photo3 && (
                        <View style={styles.photoContainer}>
                            <TouchableOpacity style={styles.deleteButton} onPress={() => deletePhoto(3)}>
                                <AntDesign name="close" size={28} color="#000" />
                            </TouchableOpacity>
                            <Image source={{ uri: photo3 }} style={styles.photo} />
                        </View>
                    )}
                    {photo4 && (
                        <View style={styles.photoContainer}>
                            <TouchableOpacity style={styles.deleteButton} onPress={() => deletePhoto(4)}>
                                <AntDesign name="close" size={28} color="#000" />
                            </TouchableOpacity>
                            <Image source={{ uri: photo4 }} style={styles.photo} />
                        </View>
                    )}
                    {photo5 && (
                        <View style={styles.photoContainer}>
                            <TouchableOpacity style={styles.deleteButton} onPress={() => deletePhoto(5)}>
                                <AntDesign name="close" size={28} color="#000" />
                            </TouchableOpacity>
                            <Image source={{ uri: photo5 }} style={styles.photo} />
                        </View>
                    )}
                </View>
                <View style={styles.buttonContainer}>
                    <TouchableOpacity 
                        onPress={sendReport} 
                        disabled={isDisabled} 
                        style={isDisabled ? [styles.acceptButton, { opacity: 0.5 }] : styles.acceptButton}
                    >
                        <Text style={styles.buttonText}>
                            { isLoad ? 'Подождите...' : 'Отправить' }
                        </Text>
                    </TouchableOpacity>
                    <Text style={styles.notation}>Минимум 5 фотографий</Text>
                </View>
            </View>
        </View>
    );
}

export default PhotoReportScreen;