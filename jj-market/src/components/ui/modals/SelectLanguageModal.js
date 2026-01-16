import { Text, View, Modal, TouchableOpacity } from 'react-native';
import styles from '../../../styles/SelectLanguageModalStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AntDesign } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import LangStore from '../../../store/LangStore';
import i18n from '../../../i18';
import { useTranslation } from 'react-i18next';

function SelectLanguageModal({ modalVisible, onClose }) {
   const insets = useSafeAreaInsets();
   const {t} = useTranslation();
   const [lang, setLang] = useState('ru');

   const languages = [
      { id: 1, slug: 'ru', title: t('languages.ru') },
      { id: 2, slug: 'kz', title: t('languages.kz') },
      { id: 3, slug: 'eng', title: t('languages.eng') },
      { id: 4, slug: 'tr', title: t('languages.tr') }
   ];

   useEffect(() => {
      getLanguage();
   });

   const getLanguage = async () => {
      const lang_code = await LangStore.getLanguage();
      setLang(lang_code);
   }

   const selectLanguage = async (slug) => {
      i18n.changeLanguage(slug);
      await LangStore.saveLanguage(slug);
      getLanguage();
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
               <Text style={styles.title}>Смена языка</Text>
               <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <AntDesign size={16} color='#1A1A1A' name='close'/>
               </TouchableOpacity>
            </View>
            { languages.map((item, index) => (
               <TouchableOpacity onPress={() => selectLanguage(item.slug)} key={index} style={styles.languageContainer}>
                  <Text style={styles.language}>{item.title}</Text>
                  <View style={ lang === item.slug ? [styles.selector, { backgroundColor: '#ECDAFA' }] : [styles.selector, { backgroundColor: '#F6F6F6' }] }>
                     { lang === item.slug && <View style={styles.dot}/> }
                  </View>
               </TouchableOpacity>
            )) }
         </View>
      </Modal>
   )
};

export default SelectLanguageModal;