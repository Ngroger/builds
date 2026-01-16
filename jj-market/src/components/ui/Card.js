import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import Swiper from 'react-native-swiper';
import styles from '../../styles/CardsStyles';
import { addToCart } from '../../store/CartStorage';
import { useEffect, useState } from 'react';
import { getAuthToken } from '../../store/UserStorage';
import CurrencyStore from '../../store/CurrencyStore';
import { moderateScale } from 'react-native-size-matters';

function Card({ data }) {
   const navigation = useNavigation();
   const [isFavourite, setIsFavourite] = useState(false);
   const [convertedPrice, setConvertedPrice] = useState('');
   const [convertedOldPrice, setConvertedOldPrice] = useState('');

   useEffect(() => {
      checkFavourite();
      convertPrices();
   }, []);

   const checkFavourite = async () => {
      try {
         const token = await getAuthToken();
         const response = await fetch(`https://jj-market.garcom.kz/api/v1/kz/products/favourite/${data.info.id}`, {
            method: 'GET',
            headers: {
               'Authorization': `Bearer ${token}`
            }
         });
         const json = await response.json();
         if (json.success && json.is_favourite) {
            setIsFavourite(true);
         }
      } catch (err) {
         console.log('Ошибка при проверке избранного:', err);
      }
   };

   const toggleFavourite = async () => {
      try {
         const token = await getAuthToken();
         const response = await fetch(`https://jj-market.garcom.kz/api/v1/kz/products/favourite/${data.info.id}`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${token}`
            }
         });
         const json = await response.json();
         if (json.success) {
            setIsFavourite(!isFavourite);
         }
      } catch (err) {
         console.log('Ошибка при добавлении в избранное:', err);
      }
   };

   const convertPrices = async () => {
      try {
         const price = await CurrencyStore.convertPrice(data.info.price);
         setConvertedPrice(price);
         if (data.info.old_price > 0) {
            const oldPrice = await CurrencyStore.convertPrice(data.info.old_price);
            setConvertedOldPrice(oldPrice);
         }
      } catch (err) {
         console.log('Ошибка при конвертации цены:', err);
      }
   };

   return (
      <View style={styles.card}>
         <View pointerEvents='box-none' style={styles.sliderWrapper}>
            <TouchableOpacity style={styles.favouriteBtn} onPress={toggleFavourite}>
               <FontAwesome name="heart" size={moderateScale(20)} color={isFavourite ? '#B367E5' : '#FFF'} />
            </TouchableOpacity>
            <Swiper
               loop
               dotStyle={styles.dot}
               activeDotStyle={styles.activeDot}
               paginationStyle={{ bottom: -16 }}
            >
               {data.photos.map((image, index) => (
                  <Image
                     source={{ uri: `https://jj-market.garcom.kz/api/v1/kz/products/photo/${image}` }}
                     key={index}
                     style={styles.image}
                  />
               ))}
            </Swiper>
            {data.details.sale > 0 && (
               <View style={styles.saleContainer}>
                  <Text style={styles.saleTxt}>{data.details.sale}%</Text>
               </View>
            )}
         </View>
         <TouchableOpacity onPress={() => navigation.navigate('ProductScreen', { data: data })}>
            <View style={styles.priceContainer}>
               <Text style={styles.price}>{convertedPrice}</Text>
               {convertedOldPrice && <Text style={styles.oldPrice}>{convertedOldPrice}</Text>}
            </View>
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.description}>
               {data.info.title}
            </Text>
            <View style={styles.rateContainer}>
               <View style={styles.rate}>
                  <FontAwesome name="star" size={14} color="#FAE932" />
                  <Text style={styles.rateTxt}>{data.details.rate}</Text>
               </View>
               <View style={styles.horizontal} />
               <Text style={styles.reviewsTxt}>{data.details.reviewsCount} отзывов</Text>
            </View>
            <TouchableOpacity onPress={() => addToCart(data)} style={styles.addCartBtn}>
               <Text style={styles.addCartTxt}>В корзину</Text>
            </TouchableOpacity>
         </TouchableOpacity>
      </View>
   );
}

export default Card;
