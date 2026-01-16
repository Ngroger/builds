import { Modal, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../../../styles/SizesModalStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AntDesign } from '@expo/vector-icons';
import { moderateScale } from 'react-native-size-matters';
import { useEffect, useState } from 'react';

function SizesModal({ modalVisible, onClose, subcategory }) {
   const insets = useSafeAreaInsets();
   const [sizes, setSizes] = useState([]);

   useEffect(() => {
      fetchSizes();
   }, [])

   const fetchSizes = async _ => {
      try {
         const response = await fetch('https://jj-market.garcom.kz/api/v1/kz/products/sizes', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({ subcategory: subcategory })
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            setSizes(responseJson.sizes);
         }
      } catch (error) {
         console.log('Fetch Sizes Error: ', error);
      }
   }
   

   return (
      <Modal
         visible={modalVisible}
         animationType='fade'
         transparent={true}
         statusBarTranslucent={true}
      >
         <TouchableOpacity style={styles.closeBtn} onPress={onClose}/>
         <View style={[styles.container, { marginBottom: insets.bottom }]}>
            <View style={styles.header}>
               <Text style={styles.title}>Таблица размеров</Text>
               <TouchableOpacity onPress={onClose} style={styles.closeIconBtn}>
                  <AntDesign name='close' size={moderateScale(16)} color='#1A1A1A'/>
               </TouchableOpacity>
            </View>
            { sizes && sizes.length > 0 && (
               <ScrollView
                  horizontal={true}
                  style={styles.sizesTable}
               >
                  <View style={{ 
                     flexDirection: 'column',
                     width: sizes[0].sizes.length * moderateScale(48) + moderateScale(120) // ширина всех колонок + ширина заголовка
                  }}>
                     { sizes.map((item, index) => (
                        <View key={index} style={styles.sizeContainer}>
                           <Text style={styles.sizeTitle}>{item.title}</Text>
                           { item.sizes.map((size, indexSize) => (
                              <Text key={indexSize} style={styles.sizeTxt}>
                                 {size}
                              </Text>
                           )) }
                        </View>
                     )) }
                  </View>
               </ScrollView>
            ) }
         </View>  
      </Modal>
   )
};

export default SizesModal;