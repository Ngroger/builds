import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Platform, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/SettingsStyles';
import { useEffect, useState } from 'react';
import SelectCurrencyModal from '../../ui/modals/SelectCurrencyModal';
import CurrencyStore from '../../../store/CurrencyStore';

function SettingsScreen() {
   const navigation = useNavigation();
   const [isPush, setIsPush] = useState(false);
   const [isTranslator, setIsTranslator] = useState(false);
   const [isShowCurrency, setIsShowCurrency] = useState(false);
   const [currency, setCurrency] = useState(null);

   useEffect(() => {
      getCurrency();
   }, [currency]);

   const getCurrency = async () => {
      const currency_code = await CurrencyStore.getCurrency();
      setCurrency(currency_code);
   }

   return (
      <>
         <SafeAreaView style={styles.background}>
            <View
               style={{ paddingHorizontal: 20, marginTop: Platform.OS === 'android' && 32 }}
            >
               <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                  <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
                  <Text style={styles.title}>Насройки</Text>
               </TouchableOpacity>
            </View>
            <View style={styles.content}>
               <TouchableOpacity style={styles.btn}>
                  <Text style={styles.btnTxt}>Добавить адрес достави</Text>
                  <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
               </TouchableOpacity>
               <View style={styles.pushContainer}>
                  <Text style={styles.btnTxt}>Получать push - уведомления</Text>
                  <TouchableOpacity onPress={() => setIsPush(!isPush)} style={[styles.switch, { alignItems: isPush ? 'flex-end' : 'flex-start', backgroundColor: isPush ? '#B367E520' : '#F6F6F6' }]}>
                     <View style={[styles.dotSwith, { backgroundColor: isPush ? '#B367E5' : '#FFF' }]} />
                  </TouchableOpacity>
               </View>
               <View style={styles.pushContainer}>
                  <Text style={styles.btnTxt}>Внутренний переводчик</Text>
                  <TouchableOpacity onPress={() => setIsTranslator(!isTranslator)} style={[styles.switch, { alignItems: isTranslator ? 'flex-end' : 'flex-start', backgroundColor: isTranslator ? '#B367E520' : '#F6F6F6' }]}>
                     <View style={[styles.dotSwith, { backgroundColor: isTranslator ? '#B367E5' : '#FFF' }]} />
                  </TouchableOpacity>
               </View>
               <TouchableOpacity style={styles.btn}>
                  <Text style={styles.btnTxt}>Пользовательское соглашение</Text>
                  <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
               </TouchableOpacity>
               <TouchableOpacity style={styles.btn}>
                  <Text style={styles.btnTxt}>Политика конфиденциальности</Text>
                  <MaterialIcons name="keyboard-arrow-right" size={24} color="#1A1A1A" />
               </TouchableOpacity>
               <TouchableOpacity onPress={() => setIsShowCurrency(true)} style={styles.btn}>
                  <Text style={styles.btnTxt}>Валюта в приложении</Text>
                  <Text style={styles.btnTxt}>{currency ? currency : ''}</Text>
               </TouchableOpacity>
               <TouchableOpacity onPress={() => navigation.navigate('Delete')} style={styles.deleteBtn}>
                  <Text style={styles.deleteBtnTxt}>Удалить аккаунт</Text>
               </TouchableOpacity>
            </View>
         </SafeAreaView>
         <SelectCurrencyModal onUpdate={getCurrency} modalVisible={isShowCurrency} onClose={() => setIsShowCurrency(false)}/>
      </>
   )
};

export default SettingsScreen;