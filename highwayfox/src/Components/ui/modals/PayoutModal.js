import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { BlurView } from 'expo-blur';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Alert, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/PayoutModalStyle';

function PayoutModal({ modalVisible, onClose, userData, fetchBalance }) {
   const [amount, onChangeAmount] = useState();
   const [bankCard, setBankCard] = useState({
      number: '',
      id: 0
   });
   const [isOpenCards, setIsOpenCards] = useState(false);
   const [isLoad, setIsLoad] = useState(true);
   const [cards, setCards] = useState([]);
   const [message, setMessage] = useState();

   const selectCard = (number, id) => {
      setBankCard({
         number: number,
         id: id
      });

      setIsOpenCards(false);
   };

   useEffect(() => {
      fetchBankCard();
   }, []);

   const fetchBankCard = async _ => {
      try {
         setIsLoad(true)
         const response = await fetch('https://amanat-global.garcom.kz/api-bankCards/217');

         const responseJson = await response.json();

         if (responseJson.success) {
            setIsLoad(false)
            setCards(responseJson.bankCards);
         }
      } catch (error) {
         console.log('fetch bank cards error: ', error);
      } finally {
         setIsLoad(false);
      }
   };

   const paymentResponse = async _ => {
      try {
         const response = await fetch('https://amanat-global.garcom.kz/api-payout', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify({
               user_id: userData.userId,
               amount: amount,
               card_id: bankCard.id
            })
         });

         const responseJson = await response.json();

         if (responseJson.success) {
            setMessage();
            fetchBalance();
            Alert.alert("Сообщение", "Запрос успешно отправлен. Деньги поступят в течении 3-х дней");
            onClose();
         } else {
            setMessage(responseJson.success)
         }
      } catch (error) {
         console.log('payment response error: ', error);
      }
   }

   return (
      <Modal
         animationType='fade'
         visible={modalVisible}
         transparent={true}
         statusBarTranslucent={true}
      >

         <BlurView
            experimentalBlurMethod='dimezisBlurView'
            intensity={10} tint='dark'
            style={styles.background}
         >
            <TouchableOpacity onPress={onClose} style={styles.goBackBtn} />
            <View pointerEvents='box-none' style={styles.container}>
               <View style={styles.content}>
                  <Text style={styles.title}>Запрос выплаты</Text>
                  <View style={styles.inputField}>
                     <TextInput
                        style={styles.input}
                        placeholder='Введите сумму'
                        value={amount}
                        onChangeText={(text) => onChangeAmount(text)}
                        keyboardType='numeric'
                     />
                  </View>
                  <View style={[styles.inputField, { marginTop: 6, borderRadius: isOpenCards ? 24 : 100 }]}>
                     <TouchableOpacity onPress={() => setIsOpenCards(!isOpenCards)} style={{ width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <TextInput
                           style={[styles.input, { width: 'auto' }]}
                           placeholder='Выберите карту'
                           value={bankCard.number}
                           editable={false}
                        />
                        <View>
                           <MaterialIcons name={isOpenCards ? "keyboard-arrow-up" : "keyboard-arrow-down"} size={24} color="#ABA9B9" />
                        </View>
                     </TouchableOpacity>
                     {isOpenCards && (
                        <>
                           {isLoad ? (
                              <View style={{ width: '100%', height: 36, justifyContent: 'center', alignItems: 'center' }}>
                                 <Text style={styles.load}>Это может занять немного времени</Text>
                              </View>
                           ) : (
                              <>
                                 {cards.length > 0 && cards ? (
                                    <ScrollView style={styles.dropMenu}>
                                       {cards.map((item, index) => (
                                          <TouchableOpacity onPress={() => selectCard(item.numberOfCard, item.id)} key={index}>
                                             <Text style={styles.card}>{item.numberOfCard}</Text>
                                          </TouchableOpacity>
                                       ))}
                                    </ScrollView>
                                 ) : (
                                    <View style={{ width: '100%', height: 48, justifyContent: 'center', alignItems: 'center' }}>
                                       <Text style={styles.load}>Не было найдено карт</Text>
                                    </View>
                                 )}
                              </>
                           )}
                        </>
                     )}
                  </View>
                  <Text style={styles.error}>{message}</Text>
                  <TouchableOpacity onPress={() => paymentResponse()} style={styles.button}>
                     <Text style={styles.buttonTxt}>Запросить</Text>
                  </TouchableOpacity>
               </View>
            </View>
         </BlurView>
         <StatusBar hidden={true} translucent={true} backgroundColor='transparent' />
      </Modal>
   )
};

export default PayoutModal;