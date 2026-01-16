import { Text, View, SafeAreaView, TouchableOpacity, Platform, TextInput } from 'react-native';
import styles from '../../../styles/EditProfileScreenStyles';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons, AntDesign } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMessages } from '../../../context/MessagesContext';
import { getAuthToken } from '../../../store/UserStorage';

function EditPasswordScreen() {
   const navigation = useNavigation();
   const [isShowField, setIsShowField] = useState({
      oldPass: false,
      newPass: false,
      confirmPass: false
   });
   const insets = useSafeAreaInsets();
   const [data, onChangeData] = useState({
      oldPass: '',
      newPass: '',
      confirmPass: ''
   });
   const { showMessage } = useMessages();
   
   const fields = [
      { key: 'oldPass', placeholder: 'Старый пароль' },
      { key: 'newPass', placeholder: 'Новый пароль' },
      { key: 'confirmPass', placeholder: 'Подтвердите пароль' }
   ];
   
   const toggleShow = (key) => {
      setIsShowField(prev => ({ ...prev, [key]: !prev[key] }));
   };
   
   const handleChangeData = (name, value) => {
      onChangeData(prevData => ({
         ...prevData,
         [name]: value
      }))
   };

   const savePassword = async () => {
      const { oldPass, newPass, confirmPass } = data;

      if (!oldPass || !newPass || !confirmPass) {
         showMessage('error', 'Все поля обязательны для заполнения');
         return;
      }

      if (newPass.length < 8) {
         showMessage('error', 'Новый пароль должен содержать не менее 8 символов');
         return;
      }

      if (newPass !== confirmPass) {
         showMessage('error', 'Пароли не совпадают');
         return;
      }

      try {
         const token = await getAuthToken();

         const response = await fetch('https://jj-market.garcom.kz/api/v1/kz/user/pass/update', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ oldPass, newPass })
         });

         const responseJson = await response.json();
         console.log("responseJson: ", responseJson);

         if (responseJson.success) {
            showMessage('success', 'Пароль успешно обновлён');
            navigation.goBack();
         } else {
            showMessage('error', responseJson.message || 'Ошибка при обновлении пароля');
         }
      } catch (error) {
         console.log('Password update error:', error);
         showMessage('error', 'Произошла ошибка при подключении к серверу');
      }
   };

   const isDisabled = !data.oldPass || !data.newPass || !data.confirmPass


   return (
      <SafeAreaView style={styles.background}>
         <View
            style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>Изменение пароля</Text>
            </TouchableOpacity>
         </View>
         <View style={styles.content}>
            <View>
               <Text style={styles.text}>Придумайте безопасный пароль</Text>
               <Text style={styles.subtitle}>Обновите пароль, чтобы завершить восстановление</Text>
            </View>
            <View style={{ marginTop: 40 }}>
               {fields.map(({ key, placeholder }) => (
                  <View key={key} style={[styles.field, { marginBottom: 12 }]}>
                     <TextInput
                        style={styles.input}
                        placeholderTextColor='#1A1A1A50'
                        placeholder={placeholder}
                        secureTextEntry={!isShowField[key]}
                        value={data[key]}
                        onChangeText={(text) => handleChangeData(key, text)}
                     />
                     <TouchableOpacity onPress={() => toggleShow(key)}>
                        <AntDesign name={isShowField[key] ? 'unlock' : 'lock1'} size={24} color='#1A1A1A' />
                     </TouchableOpacity>
                  </View>
               ))}
            </View>
         </View>
         <View style={[styles.btnContainer, { bottom: insets.bottom }]}>
            <TouchableOpacity 
               disabled={isDisabled}
               onPress={() => savePassword()} 
               style={ isDisabled ? [styles.btn, { opacity: 0.5 }] : styles.btn }
            >
               <Text style={styles.btnTxt}>Подтвердить</Text>
            </TouchableOpacity>
         </View>
         <StatusBar style='dark'/>
      </SafeAreaView>
   )
};

export default EditPasswordScreen;