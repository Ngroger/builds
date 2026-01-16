import { Text, View, Modal, TouchableOpacity } from 'react-native';
import styles from '../../../styles/SelectLanguageModalStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AntDesign } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import LangStore from '../../../store/LangStore';
import CurrencyStore from '../../../store/CurrencyStore';

function SelectCurrencyModal({ modalVisible, onClose, onUpdate }) {
   const insets = useSafeAreaInsets();
   const [currency, setCurrency] = useState('KZT');

   const languages = [
      { id: 1, slug: 'USD', title: 'Доллар USD'},
      { id: 2, slug: 'KZT', title: 'Тенге KZT' },
      { id: 3, slug: 'RUB', title: 'Рубль RUB' },
      { id: 4, slug: 'TRY', title: 'Лира TRY' }
   ];

   useEffect(() => {
      getCurrency();
   });

   const getCurrency = async () => {
      const currency_code = await CurrencyStore.getCurrency();
      setCurrency(currency_code);
   }

   const selectLanguage = async (slug) => {
      await CurrencyStore.saveCurrency(slug)
      getCurrency();
      onUpdate();
   };
   
   return (
      <Modal
         visible={modalVisible}
         statusBarTranslucent={true}
         transparent={true}
         animationType='fade'
      >
         <TouchableOpacity onPress={onClose} style={styles.background}/>
         <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            <View style={styles.header}>
               <Text style={styles.title}>Смена валюты</Text>
               <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <AntDesign size={16} color='#1A1A1A' name='close'/>
               </TouchableOpacity>
            </View>
            { languages.map((item, index) => (
               <TouchableOpacity onPress={() => selectLanguage(item.slug)} key={index} style={styles.languageContainer}>
                  <Text style={styles.language}>{item.title}</Text>
                  <View style={ currency === item.slug ? [styles.selector, { backgroundColor: '#ECDAFA' }] : [styles.selector, { backgroundColor: '#F6F6F6' }] }>
                     { currency === item.slug && <View style={styles.dot}/> }
                  </View>
               </TouchableOpacity>
            )) }
         </View>
      </Modal>
   )
};

export default SelectCurrencyModal;