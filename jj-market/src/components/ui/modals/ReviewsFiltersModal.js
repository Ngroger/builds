import { Modal, View, Text, TouchableOpacity } from 'react-native';
import styles from '../../../styles/ReviewsFiltersModalStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AntDesign } from '@expo/vector-icons';
import { moderateScale } from 'react-native-size-matters';

function ReviewsFiltersModal({ modalVisible, onClose, filter, setFilter }) {
   const insets = useSafeAreaInsets();
   const filters = [
      { id: 1, title: 'Сначала новые', slug: 'new' },
      { id: 2, title: 'Сначала старые', slug: 'old' },
      { id: 3, title: 'Высокий рейтинг', slug: 'high' },
      { id: 4, title: 'Низкий рейтинг', slug: 'low' }
   ];

   const selectFilter = (slug) => {
      setFilter(slug);
      onClose();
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
               <Text style={styles.title}>Сортировка</Text>
               <TouchableOpacity onPress={onClose} style={styles.closeIconBtn}>
                  <AntDesign name='close' size={moderateScale(16)} color='#1A1A1A'/>
               </TouchableOpacity>
            </View>
            { filters.map((item, index) => (
               <TouchableOpacity
                  key={index}
                  style={styles.filterContainer}
                  onPress={() => selectFilter(item.slug)}
                  disabled={item.slug === filter}
               >
                  <Text style={styles.filterTxt}>
                     {item.title}
                  </Text>
                  <View style={[styles.selector, { backgroundColor: item.slug === filter ? '#ECDAFA' : '#F6F6F6' }]}>
                     { item.slug === filter && <View style={styles.dot}/> }
                  </View>
               </TouchableOpacity>
            )) }
         </View>
      </Modal>
   )
};

export default ReviewsFiltersModal;