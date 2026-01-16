import { Text, View, SafeAreaView, TouchableOpacity, Platform, Keyboard, TextInput, TouchableWithoutFeedback } from 'react-native';
import styles from '../../../styles/EditProfileScreenStyles';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMessages } from '../../../context/MessagesContext';
import { getAuthToken } from '../../../store/UserStorage';

function EditEmailScreen() {
   const navigation = useNavigation();
   const insets = useSafeAreaInsets();
   const { showMessage } = useMessages();

   const [email, setEmail] = useState('');
   const [isShowKeyboard, setIsShowKeyboard] = useState(false);

   useEffect(() => {
      const showSub = Keyboard.addListener('keyboardDidShow', () => setIsShowKeyboard(true));
      const hideSub = Keyboard.addListener('keyboardDidHide', () => setIsShowKeyboard(false));

      return () => {
         showSub.remove();
         hideSub.remove();
      };
   }, []);

   const validateEmail = (email) => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email);
   };

   const saveEmail = async () => {
      if (!email || !validateEmail(email)) {
         showMessage('error', 'Введите корректный email');
         return;
      }

      try {
         const token = await getAuthToken();

         const response = await fetch('https://jj-market.garcom.kz/api/v1/kz/user/email/update', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ email })
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            showMessage('success', 'Почта успешно обновлена');
            navigation.goBack();
         } else {
            showMessage('error', responseJson.message || 'Ошибка при обновлении почты');
         }
      } catch (error) {
         console.log('Email update error:', error);
         showMessage('error', 'Ошибка подключения к серверу');
      }
   };

   return (
      <SafeAreaView style={styles.background}>
         {isShowKeyboard && (
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
               <View style={styles.closeKeyboardBtn}/>
            </TouchableWithoutFeedback>
         )}
         <View style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>Изменение почты</Text>
            </TouchableOpacity>
         </View>
         <View style={styles.content}>
            <View>
               <Text style={styles.text}>Обновление почты</Text>
               <Text style={styles.subtitle}>Укажите актуальный email для связи</Text>
            </View>
            <View style={[styles.field, { marginTop: 40 }]}>
               <TextInput
                  style={styles.input}
                  placeholder='example@mail.com'
                  placeholderTextColor='#1A1A1A50'
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize='none'
                  keyboardType='email-address'
               />
            </View>
         </View>
         <View style={[styles.btnContainer, { bottom: insets.bottom }]}>
            <TouchableOpacity
               disabled={!email}
               onPress={saveEmail}
               style={!email ? [styles.btn, { opacity: 0.5 }] : styles.btn}
            >
               <Text style={styles.btnTxt}>Подтвердить</Text>
            </TouchableOpacity>
         </View>
         <StatusBar style='dark'/>
      </SafeAreaView>
   )
};

export default EditEmailScreen;
