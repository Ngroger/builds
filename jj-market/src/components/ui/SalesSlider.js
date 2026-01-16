import React from 'react';
import { Image, View } from 'react-native';
import Swiper from 'react-native-swiper';
import styles from '../../styles/SalesSwiperStyles';

function SalesSlider() {
   return (
      <View style={styles.sliderWrapper}>
         <Swiper
            autoplay
            loop
            dotStyle={styles.dot}
            activeDotStyle={styles.activeDot}
            paginationStyle={{ bottom: 10 }}
         >
            <Image
               source={require('../../images/sales/sale1.jpg')}
               style={styles.slide}
               imageStyle={{ borderRadius: 16 }}
            />
            <Image
               source={require('../../images/sales/sale2.jpg')}
               style={styles.slide}
               imageStyle={{ borderRadius: 16 }}
            />
            <Image
               source={require('../../images/sales/sale3.jpg')}
               style={styles.slide}
               imageStyle={{ borderRadius: 16 }}
            />
         </Swiper>
      </View>
   );
}

export default SalesSlider;
