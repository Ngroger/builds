import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import { Image, Platform, SafeAreaView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { deleteAuthToken, getAuthToken } from '../../../store/UserStorage';
import styles from '../../../styles/EditProfileScreenStyles';
import LoadModal from '../../ui/modals/LoadModal';
import { useMessages } from '../../../context/MessagesContext';
import EditPhotoModal from '../../ui/modals/EditPhotoModal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function EditProfileScreen() {
   const navigation = useNavigation();
   const [userData, setUserData] = useState(null);
   const [fields, onChangeFields] = useState([
      { name: 'fullname', title: 'Имя', value: userData?.fullname, init: userData?.fullname, isEdit: true },
      { name: 'surname', title: 'Фамилия', value: '', init: '', isEdit: true },
      { name: 'phone', title: 'Номер телефона', value: '', init: '', isEdit: false, screen: 'EditPhone' },
      { name: 'email', title: 'Почта', value: '', init: '', isEdit: false, screen: 'EditEmail' },
   ]);
   const [isLoad, setIsLoad] = useState(true);
   const { showMessage } = useMessages();
   const [isEditPhoto, setIsEditPhoto] = useState(false);
   const [token, setToken] = useState(null);
   const insets = useSafeAreaInsets();

   useEffect(() => {
      fetchUserData();
   }, []);

   const fetchUserData = async _ => {
      try {
         const access_token = await getAuthToken();
         setToken(access_token);
         if (access_token) {
            const response = await fetch('https://jj-market.garcom.kz/api/v1/ru/user', {
               method: 'GET',
               headers: {
                  'Authorization': `Bearer ${access_token}`
               }
            });

            const responseJson = await response.json();

            if (responseJson.success) {
               const user = responseJson.user;
               setUserData(user);

               onChangeFields(prevFields =>
                  prevFields.map(field => ({
                     ...field,
                     value: user[field.name] ?? '',
                     init: user[field.name] ?? ''
                  }))
               );

               setIsLoad(false);
            }
         }
      } catch (error) {
         console.log('Fetch user data error: ', error);
      }
   }

   const handleChangeData = (name, value) => {
      onChangeFields(prevFields =>
         prevFields.map(field =>
            field.name === name ? { ...field, value } : field
         )
      );
   };

   const edit = async _ => {
      try {
         const fv = n => Object.fromEntries(fields.map(f => [f.name, f.value]));
         const response = await fetch('https://jj-market.garcom.kz/api/v1/ru/user/edit', {
            method: 'PATCH',
            headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${access_token}`
            },
            body: JSON.stringify({
               fullname: fv().fullname,
               surname: fv().surname
            })
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            await fetchUserData();
            showMessage('success', 'Данные успешно изменены');
         } else {
            showMessage('error', responseJson.message);
         }
      } catch (error) {
         console.log('Edit error: ', error);
      }
   }

   const logout = async _ => {
      await deleteAuthToken();
      navigation.navigate('Auth');
   };

   const isSave = !fields.some(f => ['fullname', 'surname'].includes(f.name) && f.value !== f.init);

   return (
      <>
         <SafeAreaView style={styles.background}>
            <View
               style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}
            >
               <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                  <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
                  <Text style={styles.title}>Коррекция данных</Text>
               </TouchableOpacity>
            </View>
            <View style={styles.content}>
               <View style={styles.infoContainer}>
                  <Image source={{ uri: `https://jj-market.garcom.kz/api/v1/kz/user/avatar/${userData?.photo_url}` }} style={styles.photo} />
                  <View style={styles.info}>
                     <View>
                        <Text style={styles.fullname}>{userData?.fullname} {userData?.surname}</Text>
                        <Text style={styles.phone}>{userData?.phone}</Text>
                     </View>
                     <TouchableOpacity onPress={() => setIsEditPhoto(true)}>
                        <Text style={styles.editPhotoTxt}>Изменить фото</Text>
                     </TouchableOpacity>
                  </View>
               </View>
               {fields.map((item, index) => (
                  <View key={index} style={styles.fieldContainer}>
                     <Text style={styles.fieldTitle}>{item.title}</Text>
                     <View style={styles.field}>
                        <TextInput
                           placeholder={item.title}
                           placeholderTextColor='#1A1A1A50'
                           value={item.value}
                           editable={item.isEdit}
                           style={styles.input}
                           onChangeText={(text) => handleChangeData(item.name, text)}
                        />
                        {!item.isEdit && (
                           <TouchableOpacity onPress={() => navigation.navigate(item.screen)}>
                              <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                           </TouchableOpacity>
                        )}
                     </View>
                  </View>
               ))}
               <View style={[styles.field, { marginTop: 8 }]}>
                  <TextInput
                     style={styles.input}
                     value='Изменить пароль'
                     readOnly={true}
                  />
                  <TouchableOpacity onPress={() => navigation.navigate('EditPass')}>
                     <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
                  </TouchableOpacity>
               </View>
               <TouchableOpacity onPress={() => logout()} style={styles.logout}>
                  <Text style={styles.logoutTxt}>Выйти из аккаунта</Text>
               </TouchableOpacity>
            </View>
            <View style={[styles.btnContainer, { paddingBottom: insets.bottom }]}>
               <TouchableOpacity 
                  disabled={isSave}
                  onPress={() => edit()} 
                  style={[styles.btn, { opacity: !isSave ? 1 : 0.5 }]}
               >
                  <Text style={styles.btnTxt}>Сохранить изменения</Text>
               </TouchableOpacity>
            </View>
            <LoadModal modalVisible={isLoad} />
            
         </SafeAreaView>
         <EditPhotoModal 
            modalVisible={isEditPhoto} 
            onClose={() => setIsEditPhoto(false)}
            accessToken={token}
            onUpdate={() => fetchUserData()}
            userId={userData?.id}
         />
      </>
   )
};

export default EditProfileScreen;