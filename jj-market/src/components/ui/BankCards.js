import { Text, View, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import styles from '../../styles/PaymentScreenStyles';
import { useEffect, useState } from 'react';
import { getAuthToken } from '../../store/UserStorage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';

function BankCards({ onLoad, isLoad }) {
   const [cards, setCards] = useState([]);
   const [selectedCardId, setSelectedCardId] = useState(null);
   const insets = useSafeAreaInsets();

   useEffect(() => {
      fetchCards();
   }, []);

   const fetchCards = async () => {
      onLoad(true);
      try {
         const token = await getAuthToken();
         const res = await fetch(`https://jj-market.garcom.kz/api/v1/kz/user/cards`, {
            headers: {
               Authorization: `Bearer ${token}`
            }
         });
         const json = await res.json();
         if (json.success) setCards(json.cards);
      } catch (err) {
         console.log('Ошибка загрузки карт:', err);
      }
      onLoad(false);
   };

   if (isLoad) {
      return <ActivityIndicator size="large" color="#B367E5" style={{ marginTop: 40 }} />;
   }

   if (cards.length === 0) {
      return (
         <View style={styles.noCards}>
            <Text style={styles.noCardsTitle}>Привяжите карту для удобных покупок</Text>
            <Text style={styles.noCardsSubtitle}>Добавьте карту и оплачивайте покупки в один клик</Text>
            <TouchableOpacity style={styles.addBtn}>
               <Text style={styles.addBtnTxt}>Добавить карту</Text>
            </TouchableOpacity>
         </View>
      );
   }

   return (
      <View style={{ flex: 1 }}>
         {cards.map((card) => (
            <TouchableOpacity
               key={card.id}
               onPress={() => setSelectedCardId(card.id)}
               style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: '#F6F6F6',
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 12
               }}
            >
               <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Text style={{ fontSize: 18, fontFamily: 'GeologicaMedium' }}>•••• {card.card_number.slice(-4)}</Text>
               </View>
               <TouchableOpacity>
                  <Feather name="trash-2" size={24} color="#1A1A1A" />
               </TouchableOpacity>
            </TouchableOpacity>
         ))}

         <View style={[styles.btnContainer, { bottom: insets.bottom }]}>
            <TouchableOpacity style={styles.addBtn}>
               <Text style={styles.addBtnTxt}>Добавить карту</Text>
            </TouchableOpacity>
         </View>
      </View>
   );
}

export default BankCards;
