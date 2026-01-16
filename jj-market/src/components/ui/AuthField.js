import { Text, TouchableOpacity, View } from 'react-native';
import MaskInput from 'react-native-mask-input';
import styles from '../../styles/AuthScreenStyles';

function AuthField({ onOpenPolicy, data, onStep, onChangeData }) {
   return (
      <View style={{ gap: 12, marginTop: 42 }}>
         <View>
            <Text style={styles.title}>Введите номер{'\n'}телефона</Text>
            <Text style={styles.subtitle}>
               Чтобы оформить заказ и пользоваться всеми возможностями приложения
            </Text>
         </View>
         <View style={[styles.field, { marginTop: 20 }]}>
            <MaskInput
               style={styles.input}
               placeholder='+7 000 000-00-00'
               placeholderTextColor='rgba(26, 26, 26, 0.5)'
               value={data.phone || ''}
               mask={[
                  '+', '7', ' ', /\d/, /\d/, /\d/, ' ', /\d/, /\d/, /\d/, '-', /\d/, /\d/, '-', /\d/, /\d/
               ]}
               keyboardType='phone-pad'
               onChangeText={(masked) => {
                  onChangeData('phone', masked || '');
               }}
               
            />
         </View>
         <TouchableOpacity 
            onPress={() => onStep(2)}
            disabled={!data.phone} 
            style={[styles.btn, { opacity: !data.phone ? 0.5 : 1 }]}
         >
            <Text style={styles.btnText}>Продолжить</Text>
         </TouchableOpacity>
         <TouchableOpacity onPress={onOpenPolicy}>
            <Text style={styles.agree}>
               Продолжая, вы соглашаетесь <Text style={{ color: '#3D61F2' }}>с политикой конфиденциальности</Text>
            </Text>
         </TouchableOpacity>
      </View>
   )
};

export default AuthField;