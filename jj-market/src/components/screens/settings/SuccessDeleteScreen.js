import { View, Text, SafeAreaView, TouchableOpacity} from 'react-native';
import styles from '../../../styles/SettingsStyles';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { deleteAuthToken } from '../../../store/UserStorage';
import { useNavigation } from '@react-navigation/native';

function SuccessDeleteScreen() {
   const navigation = useNavigation();
   const insets = useSafeAreaInsets();

   const goNext = async _ => {
      await deleteAuthToken();
      navigation.navigate('Reg');
   }

   return (
      <SafeAreaView style={styles.background}>
         <View style={styles.container}>
            <View style={styles.successIcon}>
               <Ionicons name="checkmark-sharp" size={52} color="#1A1A1A" />
            </View>
            <Text style={styles.successTitle}>Ваш аккаунт успешно удален</Text>
            <Text style={styles.successSubtitle}>Все ваши данные были стерты. Спасибо, что пользовались нашим сервисом!</Text>
         </View>
         <View style={styles.btnContainer}>
            <TouchableOpacity onPress={() => goNext()} style={[styles.nextBtn, { marginBottom: insets.bottom }]}>
               <Text style={styles.nextBtnTxt}>Продолжить</Text>
            </TouchableOpacity>
         </View>
         <StatusBar style='dark'/>
      </SafeAreaView>
   )
};

export default SuccessDeleteScreen;