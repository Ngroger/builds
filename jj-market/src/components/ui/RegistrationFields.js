import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MaskInput from 'react-native-mask-input';
import styles from '../../styles/AuthScreenStyles';

function RegistrationFields({ data, onChangeData, onOpenPolicy, onCheckUser }) {
   
   const isDisabled = !data.fullname || !data.surname || !data.phone || !data.email;

   return (
      <KeyboardAvoidingView
         style={{ flex: 1 }}
         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
         keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
         <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 20 }}
            keyboardShouldPersistTaps='handled'
         >
            <View style={{ gap: 12, marginTop: 42 }}>
               <View>
                  <Text style={styles.title}>Создайте аккаунт за минуту</Text>
                  <Text style={styles.subtitle}>
                     Получаете доступ к оформлению заказов, персональным предложениям
                  </Text>
               </View>

               <View style={[styles.field, { marginTop: 20 }]}>
                  <TextInput
                     placeholder='Имя'
                     placeholderTextColor='rgba(26, 26, 26, 0.5)'
                     style={styles.input}
                     value={data.fullname}
                     onChangeText={(text) => onChangeData('fullname', text)}
                  />
               </View>

               <View style={styles.field}>
                  <TextInput
                     placeholder='Фамилия'
                     placeholderTextColor='rgba(26, 26, 26, 0.5)'
                     style={styles.input}
                     value={data.surname}
                     onChangeText={(text) => onChangeData('surname', text)}
                  />
               </View>

               <View style={styles.field}>
                  <MaskInput
                     style={styles.input}
                     placeholder='+7 000 000-00-00'
                     placeholderTextColor='rgba(26, 26, 26, 0.5)'
                     value={data.phone || ''}
                     mask={['+', '7', ' ', /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, '-', /\d/, /\d/]}
                     keyboardType='phone-pad'
                     onChangeText={(masked) => onChangeData('phone', masked || '')}
                  />
               </View>

               <View style={styles.field}>
                  <TextInput
                     placeholder='Email'
                     placeholderTextColor='rgba(26, 26, 26, 0.5)'
                     style={styles.input}
                     value={data.email}
                     onChangeText={(text) => onChangeData('email', text)}
                  />
               </View>

               <TouchableOpacity onPress={onOpenPolicy}>
                  <Text style={styles.agree}>
                     Продолжая, вы соглашаетесь <Text style={{ color: '#3D61F2' }}>с политикой конфиденциальности</Text>
                  </Text>
               </TouchableOpacity>

               <TouchableOpacity 
                  disabled={isDisabled}
                  onPress={() => onCheckUser()} 
                  style={[styles.btn, { opacity: isDisabled ? 0.5 : 1 }]}
               >
                  <Text style={styles.btnText}>Продолжить</Text>
               </TouchableOpacity>
            </View>
         </ScrollView>
      </KeyboardAvoidingView>
   );
};

export default RegistrationFields;
