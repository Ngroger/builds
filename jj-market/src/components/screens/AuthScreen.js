import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import { SafeAreaView, Text, TouchableOpacity, View, Keyboard, TouchableWithoutFeedback } from 'react-native';
import styles from '../../styles/AuthScreenStyles';
import AuthField from '../ui/AuthField';
import CodeConfirmField from '../ui/CodeField';
import PolicyModal from '../ui/modals/Policy';
import PassField from '../ui/PassField';
import { useMessages } from '../../context/MessagesContext';
import { saveAuthToken } from '../../store/UserStorage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function AuthScreen() {
   const navigation = useNavigation();
   const [step, setStep] = useState(0);
   const [isOpenPolicy, setIsOpenPolicy] = useState(false);
   const [data, onChangeData] = useState({
      phone: '',
      password: '',
      code: ''
   });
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

   const auth = async _ => {
      try {
         const response = await fetch('https://jj-market.garcom.kz/api/v1/kz/user/auth', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               phone: data.phone,
               password: data.password
            })
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            await saveAuthToken(responseJson.access_token);
            showMessage('success', 'Добро пожаловать в аккаунт');
            navigation.navigate('Main');
         } else {
            showMessage('error', responseJson.message);
         }
      } catch (error) {
         console.log('Auth error: ', error);
      } 
   }

   const checkSmsCode = async _ => {
      navigation.navigate('Main');
   };

   return (
      <SafeAreaView style={{ backgroundColor: '#FFF' }}>
         { isOpenKeyboard && (
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
               <View style={styles.closeKeyboardBtn}/>
            </TouchableWithoutFeedback>
         ) }
         <View style={styles.content}>
            <View style={[styles.header, { flexDirection: step !== 0 && 'row' }]}>
               {step !== 0 && (
                  <TouchableOpacity onPress={() => setStep(0)} style={styles.goBack}>
                     <MaterialIcons name="arrow-back-ios-new" size={18} color="#1A1A1A" />
                  </TouchableOpacity>
               )}
               {step === 0 && (
                  <TouchableOpacity>
                     <Text style={styles.skipBtnTxt}>Пропустить</Text>
                  </TouchableOpacity>
               )}
            </View>
            {step === 0 &&
               <AuthField
                  data={data}
                  onChangeData={handleChangeData}
                  onOpenPolicy={() => setIsOpenPolicy(true)}
                  onStep={setStep}
               />
            }
            {step === 1 &&
               <CodeConfirmField
                  data={data}
                  onChangeData={handleChangeData}
                  onCheck={() => checkSmsCode()}
                  type="auth"
               />
            }
            {step === 2 &&
               <PassField
                  data={data}
                  onChangeData={handleChangeData}
                  onStep={setStep}
                  onAuth={() => auth()}
               />
            }
         </View>
         <View style={[styles.noAccount, { marginBottom: insets.bottom }]}>
            <TouchableOpacity onPress={() => navigation.navigate('Reg')}>
               <Text style={styles.noAccountTxt}>
                  Нет аккаунта? <Text style={{ color: '#3D61F2' }}>Зарегистрируйтесь</Text>
               </Text>
            </TouchableOpacity>
         </View>
         <PolicyModal modalVisible={isOpenPolicy} onClose={() => setIsOpenPolicy(false)} />
      </SafeAreaView>
   )
};

export default AuthScreen;