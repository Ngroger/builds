import { FontAwesome, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ActivityIndicator, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/ReviewsScreenStyles';
import { ScrollView } from 'react-native-gesture-handler';
import Review from '../ui/Review';
import { useEffect, useState } from 'react';
import ReviewsFiltersModal from '../ui/modals/ReviewsFiltersModal';

function ReviewsScreen() {
   const navigation = useNavigation();
   const route = useRoute();
   const { product_id } = route.params;
   const [filteredReviews, setFilteredReviews] = useState([]);
   const [isLoad, setIsLoad] = useState(false);
   const [filter, setFilter] = useState('new');
   const [isShowFiltes, setIsShowFilters] = useState(false);

   useEffect(() => {
      fetchReviews();
   }, []);

   useEffect(() => {
      filterReviews();
   }, [filter]);

   const filterReviews = () => {
      console.log('filter: ', filter);
      if (!filteredReviews || filteredReviews.length === 0) return;

      let sorted = [...filteredReviews];

      switch (filter) {
         case 'new':
            sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            break;
         case 'old':
            sorted.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
            break;
         case 'high':
            sorted.sort((a, b) => b.rate - a.rate);
            break;
         case 'low':
            sorted.sort((a, b) => a.rate - b.rate);
            break;
      }

      setFilteredReviews(sorted);
   };

   const fetchReviews = async _ => {
      try {
         setIsLoad(true)
         const response = await fetch(`https://jj-market.garcom.kz/api/v1/kz/products/reviews/${product_id}`, {
            method: 'GET',
            headers: {
               'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InRlc3RfZW1haWxfdjVAZ21haWwuY29tIiwiaWF0IjoxNzQ0NTQ0NTI1LCJleHAiOjE3NDUxNDkzMjV9.7odeGwppLsUYHEp-03g5ZTezmCJ8AUVCULymen5ZyLg'
            }
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            setFilteredReviews(responseJson.reviews);
            setIsLoad(false);
         }
      } catch (error) {
         console.log('Fetch Reviews Error', error);
      } finally {
         setIsLoad(false);
      }
   };

   const getTotalRate = () => {
      if (filteredReviews.length === 0) return '0.0';
      const total = filteredReviews.reduce((sum, r) => sum + (r.rate || 0), 0);
      const avg = total / filteredReviews.length;
      return avg.toFixed(1);
   };

   return (
      <>
         <SafeAreaView style={styles.background}>
            <View style={styles.header}>
               <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <MaterialIcons name="arrow-back-ios-new" size={24} color="black" />
                  <Text style={styles.title}>
                     Отзывы
                     <Text style={{ fontFamily: 'GeologicaLight', color: '#1A1A1A80', fontSize: 18 }}>
                        ({filteredReviews.length})
                     </Text>
                  </Text>
               </TouchableOpacity>
               <TouchableOpacity onPress={() => setIsShowFilters(true)}>
                  <Ionicons name="swap-vertical" size={24} color="#1A1A1A" />
               </TouchableOpacity>
            </View>
            { isLoad && (
               <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                  <ActivityIndicator size="large" color="#B367E5" />
               </View>
            ) }
            { !isLoad && (
               <>
                  { filteredReviews && filteredReviews.length > 0 ? ( 
                     <>
                        <View style={styles.statsContainer}>
                           <View style={styles.rate}>
                              <FontAwesome name="star" size={24} color="#FAE932" />
                              <Text style={styles.rateTxt}>{getTotalRate()} / 5</Text>
                           </View>
                           <Text style={styles.stat}>{filteredReviews.length} комментариев</Text>
                           <Text style={styles.stat}>{filteredReviews.length} оценки</Text>
                        </View>
                        <ScrollView style={{ paddingHorizontal: 20 }}>
                           { filteredReviews.map((item, index) => (
                              <Review key={index} data={item}/>
                           )) }
                        </ScrollView>
                     </>
                  ) : (
                     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={styles.noDataTitle}>Отзывов не найдено</Text>
                        <Text style={styles.noDataSubtitle}>Здесь будут отображаться все отзывы на данный товар</Text>
                     </View>
                  ) }
               </>
            ) }
         </SafeAreaView>
         { isShowFiltes && 
            <ReviewsFiltersModal
               modalVisible={isShowFiltes}
               onClose={() => setIsShowFilters(false)} 
               filter={filter}
               setFilter={setFilter}
            /> 
         }
      </>
   )
};

export default ReviewsScreen;