import { FontAwesome } from '@expo/vector-icons';
import { Image, Text, View } from 'react-native';
import styles from '../../styles/ReviewsScreenStyles';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

function Review({ data }) {
   const { rate, created_at, author, comment } = data;
   const stars = Array.from({ length: 5 }, (_, i) => i);
   const formattedDate = format(new Date(created_at), "d MMMM yyyy 'год'", { locale: ru });

   return (
      <View style={styles.reviewContainer}>
         <View style={styles.reviewHeader}>
            <View style={styles.stars}>
               {stars.map((_, i) => (
                  <FontAwesome
                     key={i}
                     name="star"
                     size={24}
                     color={i < rate ? '#FAE932' : '#F6F6F6'}
                  />
               ))}
            </View>
            <Text style={styles.date}>{formattedDate}</Text>
         </View>
         <View style={styles.profile}>
            <Image
               source={{ uri: `https://jj-market.garcom.kz/api/v1/kz/user/avatar/${author.photo_url}` }}
               style={styles.image}
            />
            <Text style={styles.fullname}>{author.fullname} {author.surname}</Text>
         </View>
         <Text style={styles.comment}>{comment}</Text>
      </View>
   );
};

export default Review;
