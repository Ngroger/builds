import { KeyboardAvoidingView, Platform, ScrollView, Text, View, TextInput, TouchableOpacity } from 'react-native';
import styles from '../../styles/AuthScreenStyles';
import { useState } from 'react';
import { AntDesign } from '@expo/vector-icons';
import { moderateScale } from 'react-native-size-matters';

function PassordFields({ data, onChangeData, onSendCode }) {
   const [isSecurePass, setIsSecurePass] = useState(true);
   const [isSecureConfirmPass, setIsSecureConfirmPass] = useState(true);

   const isDisabled = !data.password || !data.confirmPassword;
   
   return (
      <KeyboardAvoidingView
         style={{ flex: 1 }}
         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
         <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 20 }}
            keyboardShouldPersistTaps='handled'
         >
            <View style={{ gap: 12, marginTop: 42 }}>
               <View>
                  <Text style={styles.title}>Придумайте и подтвердите пароль</Text>
                  <Text style={styles.subtitle}>
                     Введите надежный пароль для защиты вашего аккаунта
                  </Text>
               </View>

               <View style={[styles.field, { marginTop: 20 }]}>
                  <TextInput
                     placeholder='Пароль'
                     placeholderTextColor='rgba(26, 26, 26, 0.5)'
                     style={[styles.input, { width: '85%' }]}
                     value={data.password}
                     onChangeText={(text) => onChangeData('password', text)}
                     secureTextEntry={isSecurePass}
                  />
                  <TouchableOpacity onPress={() => setIsSecurePass(!isSecurePass)}>
                     <AntDesign name={ isSecurePass ? "lock1" : "unlock" } size={moderateScale(20)} color='#1A1A1A'/>
                  </TouchableOpacity>
               </View>

               <View style={styles.field}>
                  <TextInput
                     placeholder='Подтвердите пароль'
                     placeholderTextColor='rgba(26, 26, 26, 0.5)'
                     style={[styles.input, { width: '85%' }]}
                     value={data.confirmPassword}
                     onChangeText={(text) => onChangeData('confirmPassword', text)}
                     secureTextEntry={isSecureConfirmPass}
                  />
                  <TouchableOpacity onPress={() => setIsSecureConfirmPass(!isSecureConfirmPass)}>
                     <AntDesign name={ isSecureConfirmPass ? "lock1" : "unlock" } size={moderateScale(20)} color='#1A1A1A'/>
                  </TouchableOpacity>
               </View>

               <TouchableOpacity 
                  disabled={isDisabled}
                  onPress={() => onSendCode()} 
                  style={[styles.btn, { opacity: isDisabled ? 0.5 : 1 }]}
               >
                  <Text style={styles.btnText}>Продолжить</Text>
               </TouchableOpacity>
            </View>
         </ScrollView>
      </KeyboardAvoidingView>
   )
};

export default PassordFields;