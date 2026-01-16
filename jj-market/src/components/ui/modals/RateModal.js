import { Modal, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../../../styles/RateModalStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AntDesign, FontAwesome } from '@expo/vector-icons';
import { moderateScale } from 'react-native-size-matters';
import { useEffect, useState } from 'react';

function RateModal({ modalVisible, onClose, product_id }) {
   const insets = useSafeAreaInsets();
   const [reviews, setReviews] = useState([]);

   useEffect(() => {
      fetchReviews();
   }, [])
   
   const fetchReviews = async _ => {
      try {
         const response = await fetch(`https://jj-market.garcom.kz/api/v1/kz/products/reviews/${product_id}`, {
            method: 'GET',
            headers: {
               'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InRlc3RfZW1haWxfdjVAZ21haWwuY29tIiwiaWF0IjoxNzQ0NTQ0NTI1LCJleHAiOjE3NDUxNDkzMjV9.7odeGwppLsUYHEp-03g5ZTezmCJ8AUVCULymen5ZyLg'
            }
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            setReviews(responseJson.reviews);
         }
      } catch (error) {
         console.log('Fetch Reviews Error', error);
      }
   };
   
   const getTotalRate = () => {
      if (reviews.length === 0) return '0.0';
      const total = reviews.reduce((sum, r) => sum + (r.rate || 0), 0);
      const avg = total / reviews.length;
      return avg.toFixed(1);
   };

   const calculateStats = () => {
      const counts = [0, 0, 0, 0, 0]; // [1★, 2★, 3★, 4★, 5★]
      reviews.forEach(r => {
         if (r.rate >= 1 && r.rate <= 5) counts[r.rate - 1]++;
      });

      const total = reviews.length || 1;

      return counts.map((count, index) => ({
         id: index + 1,
         stars: 5 - index,
         count: counts[4 - index],
         progress: `${(counts[4 - index] / total * 100).toFixed(1)}%`
      }));
   };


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
               <Text style={styles.title}>Оценки {getTotalRate()} / 5</Text>
               <TouchableOpacity onPress={onClose} style={styles.closeIconBtn}>
                  <AntDesign name='close' size={moderateScale(16)} color='#1A1A1A'/>
               </TouchableOpacity>
            </View>
            { calculateStats().map((item, index) => (
               <View key={index} style={styles.rateContainer}>
                  <View style={styles.rateHeader}>
                     {Array(item.stars).fill(0).map((_, i) => (
                        <FontAwesome key={i} name="star" size={24} color="#FAE932" />
                     ))}
                  </View>
                  <View style={styles.progressContainer}>
                     <View style={styles.progressBar}>
                        <View style={[styles.progress, { width: item.progress }]}/>
                     </View>
                     <Text style={styles.count}>{item.count}</Text>
                  </View>
               </View>
            )) }
         </View>  
      </Modal>
   )
};

export default RateModal;