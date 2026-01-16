import { Text, View, SafeAreaView, TouchableOpacity, Platform, Keyboard, TouchableWithoutFeedback } from 'react-native';
import styles from '../../../styles/EditProfileScreenStyles';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import MaskInput from 'react-native-mask-input';
import { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMessages } from '../../../context/MessagesContext';
import { getAuthToken } from '../../../store/UserStorage';

function EditPhoneScreen() {
   const navigation = useNavigation();
   const [phone, onChangePhone] = useState('');
   const [isShowKeyboard, setIsShowKeyboard] = useState(false);
   const insets = useSafeAreaInsets();
   const { showMessage } = useMessages();

   useEffect(() => {
      const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
         setIsShowKeyboard(true)
      });
      const hideSub = Keyboard.addListener('keyboardDidHide', () => {
         setIsShowKeyboard(false)
      });

      return () => {
         showSub.remove();
         hideSub.remove();
      };
   }, []);

   const savePhone = async () => {
      console.log("test")
      if (!phone || phone.length < 10) {
         showMessage('error', 'Введите корректный номер телефона');
         return;
      }
      console.log("test 2")

      try {
         const token = await getAuthToken();

         const response = await fetch('https://jj-market.garcom.kz/api/v1/kz/user/phone/update', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ phone: phone })
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            showMessage('success', 'Номер телефона обновлён');
            navigation.goBack();
         } else {
            showMessage('error', responseJson.message || 'Ошибка при обновлении номера');
         }
      } catch (error) {
         console.log('Phone update error:', error);
         showMessage('error', 'Ошибка подключения к серверу');
      }
   };

   
   return (
      <SafeAreaView style={styles.background}>
         { isShowKeyboard && 
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
               <View style={styles.closeKeyboardBtn}/>
            </TouchableWithoutFeedback>
         }
         <View
            style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>Изменение телефона</Text>
            </TouchableOpacity>
         </View>
         <View style={styles.content}>
            <View>
               <Text style={styles.text}>Обновление номера телефона</Text>
               <Text style={styles.subtitle}>Укажите актуальный номер телефона</Text>
            </View>
            <View style={[styles.field, { marginTop: 40 }]}>
               <MaskInput
                  style={styles.input}
                  placeholder='+7 000 000-00-00'
                  placeholderTextColor='#1A1A1A50'
                  value={phone || ''}
                  mask={[
                     '+', '7', ' ', /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, '-', /\d/, /\d/
                  ]}
                  keyboardType='phone-pad'
                  onChangeText={(masked) => {
                     onChangePhone(masked || '');
                  }}
               />
            </View>
         </View>
         <View style={[styles.btnContainer, { bottom: insets.bottom }]}>
            <TouchableOpacity 
               disabled={!phone}
               onPress={() => savePhone()} 
               style={ !phone ? [styles.btn, { opacity: 0.5 }] : styles.btn }
            >
               <Text style={styles.btnTxt}>Подтвердить</Text>
            </TouchableOpacity>
         </View>
         <StatusBar style='dark'/>
      </SafeAreaView>
   )
};

export default EditPhoneScreen;