import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { SafeAreaView, Text, TouchableOpacity, View, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { useMessages } from '../../context/MessagesContext';
import { saveAuthToken } from '../../store/UserStorage';
import styles from '../../styles/AuthScreenStyles';
import CodeConfirmField from '../ui/CodeField';
import PolicyModal from '../ui/modals/Policy';
import PassordFields from '../ui/PasswordFields';
import RegistrationFields from '../ui/RegistrationFields';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function RegistrationScreen() {
   const navigation = useNavigation();
   const [step, setStep] = useState(0);
   const [data, onChangeData] = useState({
      fullname: '',
      surname: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
      code: '',
      push_token: 'Push-Token-Example',
   });
   const [isOpenPolicy, setIsOpenPolicy] = useState(false);
   const { showMessage } = useMessages();
   const [isOpenKeyboard, setIsOpenKeyboard] = useState(false);
   const insets = useSafeAreaInsets();

   useEffect(() => {
      const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
         setIsOpenKeyboard(true);
      });
      const hideSub = Keyboard.addListener('keyboardDidHide', () => {
         setIsOpenKeyboard(false);
      });

      return () => {
         showSub.remove();
         hideSub.remove();
      };
   }, []);

   const handleChangeData = (name, value) => {
      onChangeData(prevData => ({
         ...prevData,
         [name]: value
      }))
   };

   const registration = async _ => {
      try {
         const response = await fetch('https://jj-market.garcom.kz/api/v1/ru/user/registration', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               fullname: data.fullname,
               surname: data.surname,
               email: data.email,
               phone: data.phone,
               password: data.password,
               push_token: data.push_token,
            })
         });

         const responseJson = await response.json();
         console.log("reg responseJson: ", responseJson);

         if (responseJson.success) {
            await saveAuthToken(responseJson.access_token);
            showMessage('success', 'Вы успешно создали аккаунт');
            navigation.navigate('Main');
         } else {
            showMessage('error', responseJson.message);
         };
      } catch (error) {
         console.log('Registration error: ', error);
      }
   };

   const checkUser = async _ => {
      try {
         const response = await fetch('https://jj-market.garcom.kz/api/v1/ru/user/check', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               phone: data.phone,
               email: data.email
            })
         });

         const responseJson = await response.json();
         console.log("responseJson: ", responseJson);

         if (responseJson.success) {
            setStep(1);
         } else {
            showMessage('error', responseJson.message);
         }
      } catch (error) {
         console.log('Check User Error: ', error);
      }
   };

   const sendCode = async _ => {
      setStep(2);
   };

   const onCheckCode = async _ => {
      await registration();
   };

   return (
      <SafeAreaView style={{ backgroundColor: '#FFF' }}>
         { isOpenKeyboard && (
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
               <View style={styles.closeKeyboardBtn}/>
            </TouchableWithoutFeedback>
         ) }
         <View style={styles.content}>
            <View style={[styles.header, { flexDirection: 'row' }]}>
               <TouchableOpacity
                  onPress={() => {
                     if (step === 0) {
                        navigation.goBack();
                     } else {
                        setStep(step - 1);
                     }
                  }}
                  style={styles.goBack}
               >
                  <MaterialIcons name="arrow-back-ios-new" size={18} color="#1A1A1A" />
               </TouchableOpacity>
            </View>
            {step === 0 &&
               <RegistrationFields
                  data={data}
                  onChangeData={handleChangeData}
                  onOpenPolicy={() => setIsOpenPolicy(true)}
                  onCheckUser={() => checkUser()}
               />
            }
            {step === 1 && (
               <PassordFields
                  data={data}
                  onChangeData={handleChangeData}
                  onSendCode={() => sendCode()}
               />
            )}
            {step === 2 && (
               <CodeConfirmField
                  data={data}
                  onChangeData={handleChangeData}
                  onCheck={() => onCheckCode()}
                  type='reg'
               />
            )}
         </View>
         <View style={[styles.noAccount, { marginBottom: insets.bottom }]}>
            <TouchableOpacity onPress={() => navigation.navigate('Auth')}>
               <Text style={styles.noAccountTxt}>
                  Есть аккаунт? <Text style={{ color: '#3D61F2' }}>Войдите</Text>
               </Text>
            </TouchableOpacity>
         </View>
         <PolicyModal modalVisible={isOpenPolicy} onClose={() => setIsOpenPolicy(false)} />
      </SafeAreaView>
   )
};

export default RegistrationScreen;