// WelcomeScreen.tsx
import { AntDesign } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { Dimensions, Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/WelcomeScreenStyles';
import { useNavigation } from '@react-navigation/native';
import { moderateScale } from 'react-native-size-matters';

function WelcomeScreen() {
   const navigation = useNavigation();
   const [currentIndex, setCurrentIndex] = useState(1);

   const { width } = Dimensions.get('window');
   const scrollRef = useRef(null);

   const handleScroll = (event) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / width);
      setCurrentIndex(index + 1);
   };

   const slides = [
      {
         id: 1,
         title: 'Большой ассортимент для любых потребностей',
         subtitle: 'Листай каталог, находи лучшее и оформляй заказ в пару кликов',
         image: require('../../images/slides/slide1.png')
      },
      {
         id: 2,
         title: 'Оптовые покупки без лишних сложностей',
         subtitle: 'Быстрые и удобные оптовые заказы без лишних сложностей',
         image: require('../../images/slides/slide2.png')
      },
      {
         id: 3,
         title: 'Следите за каждым этапом доставки',
         subtitle: 'Детали заказа в профиле от оформления до доставки',
         image: require('../../images/slides/slide3.png')
      },
      {
         id: 4,
         title: 'Возникли вопросы? Поддержка вам поможет',
         subtitle: 'Не нашли информацию? В поддержке есть все ответы',
         image: require('../../images/slides/slide4.png')
      }
   ];

   const goToSlide = (index) => {
      scrollRef.current?.scrollTo({ x: index * width, animated: true });
      setCurrentIndex(index + 1);
   };


   return (
      <SafeAreaView style={styles.background}>
         <View style={styles.content}>
            <View style={styles.sliderNavigation}>
            { slides.map((item, index) => (
               <TouchableOpacity 
                  key={index}
                  style={[
                     styles.tab,
                     {
                        backgroundColor: index < currentIndex ? '#B367E5' : '#F6F6F6'
                     }
                  ]}
                  onPress={() => goToSlide(index)}
               />
            ))}
            </View>
         </View>
         <View style={styles.skipContainer}>
            <TouchableOpacity onPress={() => navigation.navigate('Auth')}>
               <AntDesign name='close' color='#1A1A1A' size={24} />
            </TouchableOpacity>
         </View>
         <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            snapToAlignment="center"
            scrollEventThrottle={16}
            decelerationRate="fast"
            onScroll={handleScroll}
            ref={scrollRef}
            style={styles.slider}
         >

            {slides.map((slide, index) => (
               <View key={index} style={styles.slide}>
                  <View style={{ width: moderateScale(350), gap: 2 }}>
                     <Text style={styles.title}>{slide.title}</Text>
                     <Text style={styles.subtitle}>{slide.subtitle}</Text>
                  </View>
                  <Image style={styles.image} source={slide.image} />
               </View>
            ))}
         </ScrollView>
         <StatusBar style='dark' />
      </SafeAreaView>
   );
}

export default WelcomeScreen;
