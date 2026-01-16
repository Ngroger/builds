import { BlurView } from 'expo-blur';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/PhotoReport';
import PhotoView from './PhotoView';

function PhotoReport({ onClose, clientId, driverId, photoReport }) {
    const [data, setData] = useState({});
    const [isShowPhotoView, setIsShowPhotoView] = useState(false);
    const [selectedPhotoUrl, setSelectedPhotoUrl] = useState();
    const [isLoad, setIsLoad] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoad(true);
            try {
                const response = await fetch(`https://amanat-global.garcom.kz/api-getPhotoReport?reportId=${photoReport}`);
                const responseData = await response.json();
                if (responseData.success) {
                    setData(responseData.photoReport);
                    setIsLoad(false);
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setIsLoad(false);
            }
        };

        fetchData();
    }, []);

    const acceptReport = async () => {
        const updateStatusData = {
            clientId: clientId,
            driverId: driverId,
            status: 'В пути к месту разгрузки'
        };
        await fetch('https://amanat-global.garcom.kz/api-changeStatusOrder', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateStatusData)
        });
        onClose();
    }

    return (
        <BlurView intensity={10} style={styles.background}>
            <View style={styles.container}>
                <Text style={styles.title}>Водитель отправил фото отчёт с места погрузки</Text>
                { isLoad ? (
                    <View style={{ width: '100%', paddingVertical: 48, justifyContent: 'center', alignItems: 'center' }}>
                        <ActivityIndicator size='large' color='#FF8800'/>
                    </View>
                ) : (
                    <View style={styles.photoContainer}>
                        {Object.values(data).filter(photo => typeof photo === 'string').map((photo, index) => (
                            <TouchableOpacity onPress={() => (setIsShowPhotoView(true), setSelectedPhotoUrl(`https://amanat-global.garcom.kz/api-photoReport/${photo}`))} key={index}>
                                <Image style={styles.photo} source={{ uri: `https://amanat-global.garcom.kz/api-photoReport/${photo}` }} />
                            </TouchableOpacity>
                        ))}
                    </View>
                ) }
                <TouchableOpacity onPress={acceptReport} style={styles.buttonConfirm}>
                    <Text style={styles.buttonConfirmText}>Принять</Text>
                </TouchableOpacity>
            </View>
            {isShowPhotoView && <PhotoView onClose={() => setIsShowPhotoView(false)} photoUrl={selectedPhotoUrl} />}
        </BlurView>
    )
};

export default PhotoReport;