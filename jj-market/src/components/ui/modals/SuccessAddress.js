import { Modal, View, TouchableOpacity, Text, BackHandler } from 'react-native';
import styles from '../../../styles/SelectAddressStyles';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEffect } from 'react';

function SuccessAddress({ modalVisible, onClose }) {
   const navigation = useNavigation();
   const insets = useSafeAreaInsets();

   
   useEffect(() => {
      const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true);

      return () => backHandler.remove();
   }, []);
   
   const goToAddresses = () => {
      navigation.navigate('AddressScreen');
      onClose();
   }

   return (
      <Modal
         transparent={true}
         visible={modalVisible}
         animationType='fade'
         statusBarTranslucent={true}
      >
         <View style={styles.modalBackground}/>
         <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
               <TouchableOpacity onPress={() => goToAddresses()} style={styles.modalCloseBtn}>
                  <AntDesign name='close' size={16} color='#1A1A1A'/>
               </TouchableOpacity>
            </View>
            <View style={styles.modalContent}>
               <View style={styles.successIcon}>
                  <Ionicons name="checkmark-sharp" size={52} color="#1A1A1A" />
               </View>
               <Text style={styles.successTitle}>Адрес для доставки сохранен</Text>
               <Text style={styles.successSubtitle}>Теперь вы можете выбрать этот адрес при оформлении заказа</Text>
            </View>
            <TouchableOpacity onPress={() => goToAddresses()} style={[styles.nextBtn, { marginBottom: insets.bottom }]}>
               <Text style={styles.nextBtnTxt}>Продолжить</Text>
            </TouchableOpacity>
         </View>
      </Modal>
   )
};

export default SuccessAddress;