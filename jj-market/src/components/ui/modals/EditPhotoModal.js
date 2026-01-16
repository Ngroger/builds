import { AntDesign } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { useMessages } from '../../../context/MessagesContext';
import styles from '../../../styles/EditPhotoModalStyles';
import * as FileSystem from 'expo-file-system';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function EditPhotoModal({ modalVisible, onClose, accessToken, onUpdate, userId }) {
   const { showMessage } = useMessages();
   const insets = useSafeAreaInsets();

   const updatePhoto = async () => {
      const result = await ImagePicker.launchImageLibraryAsync({
         mediaTypes: 'images',
         allowsEditing: true,
         aspect: [4, 3],
         quality: 1,
      });

      if (!result.canceled) {
         const asset = result.assets[0];
         const fileUri = asset.uri;
         const fileInfo = await FileSystem.getInfoAsync(fileUri);

         if (!fileInfo.exists) {
            showMessage('error', 'Файл не найден');
            return;
         }

         const formData = new FormData();
         formData.append('avatar', {
            uri: fileUri,
            type: 'image/png',
            name: 'avatar.png',
         });

         try {
            const response = await fetch(`https://jj-market.garcom.kz/api/v1/kz/user/avatar/update/${userId}`, {
               method: 'POST',
               headers: {
                  'Authorization': `Bearer ${accessToken}`,
               },
               body: formData,
            });

            const responseJson = await response.json();
            console.log("responseJson: ", responseJson);

            if (responseJson.success) {
               showMessage('success', 'Фото успешно обновлено');
               onClose();
               onUpdate();
            } else {
               showMessage('error', responseJson.message || 'Ошибка обновления');
            }
         } catch (error) {
            console.error('Ошибка при обновлении аватара:', error);
            showMessage('error', 'Произошла ошибка при отправке');
         }
      }
   };

   const deletePhoto = async _ => {
      try {
         const response = await fetch('https://jj-market.garcom.kz/api/v1/ru/user/avatar', {
            method: 'DELETE',
            headers: {
               'Authorization': `Bearer ${accessToken}`
            }
         });

         const responseJson = await response.json();
         if (responseJson.success) {
            showMessage('success', 'Фото успешно удалено');
            onClose();
            onUpdate();
         } else {
            showMessage('error', responseJson.message);
         }
      } catch (error) {
         console.log('Delete Image error', error);
      }
   }

   return (
      <Modal
         visible={modalVisible}
         transparent={true}
         statusBarTranslucent={true}
         animationType='fade'
      >
         <TouchableOpacity style={styles.background} onPress={onClose} />
         <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            <View style={styles.header}>
               <Text style={styles.title}>Редактирование</Text>
               <TouchableOpacity onPress={onClose}>
                  <AntDesign name='close' color='#1A1A1A' size={18} />
               </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => updatePhoto()} style={[styles.btn, { backgroundColor: '#F6F6F6' }]}>
               <Text style={[styles.btnTxt, { color: '#1A1A1A' }]}>Изменить фотографию</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deletePhoto()} style={[styles.btn, { backgroundColor: '#E82B2B10' }]}>
               <Text style={[styles.btnTxt, { color: '#E82B2B' }]}>Удалить фотографию</Text>
            </TouchableOpacity>
         </View>
      </Modal>
   )
};

export default EditPhotoModal;