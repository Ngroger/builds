import { Modal, View, Text, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import styles from '../../../styles/BulkModalStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AntDesign, FontAwesome } from '@expo/vector-icons';
import { moderateScale } from 'react-native-size-matters';
import { useEffect, useState } from 'react';
import { addToCart } from '../../../store/CartStorage';
import { useMessages } from '../../../context/MessagesContext';

function BulkModal({ modalVisible, onClose, data, selectedSize }) {
   const insets = useSafeAreaInsets();
   const [count, onChangeCount] = useState();
   const [message, setMessage]  = useState('');
   const { showMessage } = useMessages();
   
   const addCart = async _ => {
      setMessage('');
      if (count > 200) {
         setMessage('Значение товара превышает допустимый максимум')
      } else if (count < data.details.min_order_value) {
         setMessage('Значение не достигает мин.опт.порога')
      } else if (count > data.details.availability) {
         setMessage('Значение превышает количества товара в наличии у продавца')
      } else {
         await addToCart(data, selectedSize, count, data.info.wholesale_price);
         onChangeCount();
         onClose();
         showMessage('success', 'Товар успешно добавлен в корзину')
      }
   };

   return (
      <Modal
         visible={modalVisible}
         animationType='fade'
         transparent={true}
         statusBarTranslucent={true}
      >
         <TouchableOpacity style={styles.closeBtn} onPress={onClose}/>
         <KeyboardAvoidingView behavior={ Platform.OS === 'ios' ? 'height' : 'padding' } style={[styles.container, { marginBottom: insets.bottom }]}>
            <View style={styles.header}>
               <Text style={styles.title}>Оптовая покупка</Text>
               <TouchableOpacity onPress={onClose} style={styles.closeIconBtn}>
                  <AntDesign name='close' size={moderateScale(16)} color='#1A1A1A'/>
               </TouchableOpacity>
            </View>
            <View style={styles.costContainer}>
               <Text style={styles.costTxt}>1 шт</Text>
               <AntDesign name='close' size={moderateScale(18)} color='#1A1A1A'/>
               <Text style={styles.costTxt}>{data.info.wholesale_price} ₸</Text>
            </View>
            <View style={styles.minCountContainer}>
               <Text style={styles.minCountTxt}>минимальный порог опт.покупки</Text>
               <Text style={styles.minCountTxt}>{data.details.min_order_value} шт</Text>
            </View>
            <View style={styles.countContainer}>
               { [50, 75, 100, 150, 200].map((item, index) => (
                  <TouchableOpacity onPress={() => onChangeCount(item)} key={index} style={styles.count}>
                     <Text style={styles.countTxt}>
                        { item }
                     </Text>
                  </TouchableOpacity>
               )) }
            </View>
            <View style={styles.field}>
               <TextInput
                  style={styles.input}
                  placeholder='Введите своё количество товаров'
                  placeholderTextColor='rgba(26, 26, 26, 0.5)'
                  value={count}
                  keyboardType='numeric'
                  onChangeText={(text) => onChangeCount(text)}
                  autoCorrect={false}
                  autoComplete='off'
                  textContentType='none'
                  importantForAutofill='no'
                  inputMode='numeric'
               />
            </View>
            <TouchableOpacity
               disabled={!count}
               onPress={() => addCart()}
               style={[styles.btn, { opacity: !count ? 0.5 : 1 }]}
            >
               <Text style={styles.btnTxt}>В корзину</Text>
            </TouchableOpacity>
            <Text style={styles.message}>
               {message}
            </Text>
         </KeyboardAvoidingView>  
      </Modal>
   )
};

export default BulkModal;