import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Platform, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/FaqScreenStyles';
import Accordion from '../ui/Accordion';

function FaqScreen() {
   const navigation = useNavigation();

   const faq = [
      {
         question: "Как стать продавцом на платформе?",
         answer: "Чтобы начать продавать на нашем сервисе, вам необходимо скачать и установить приложение JJ Seller. В нем вы сможете зарегистрироваться, добавить товары и управлять заказами"
      },
      {
         question: "Как оформить заказ?",
         answer: "Чтобы оформить заказ, выберите товары, добавьте их в корзину и перейдите к оформлению. Укажите адрес доставки, выберите способ оплаты и подтвердите покупку"
      },
      {
         question: "Как выбрать подходящий размер?",
         answer: "Используйте таблицу размеров в карточке товара. Там указаны параметры для каждого размера, чтобы вы могли выбрать подходящий"
      },
      {
         question: "Как отследить статус заказа?",
         answer: "Вы можете отслеживать статус вашего заказа в разделе «Мои заказы». Там отображается информация о текущем статусе доставки"
      },
      {
         question: "Как изменить или отменить заказ?",
         answer: "Вы можете изменить или отменить заказ, пока он не передан в доставку. Для этого свяжитесь с нашей поддержкой через чат"
      },
   ]

   return (
      <SafeAreaView style={styles.background}>
         <View
            style={{ paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Platform.OS === 'android' && 32 }}
         >
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
               <MaterialIcons name="arrow-back-ios-new" size={24} color="#1A1A1A" />
               <Text style={styles.title}>Поддержка</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Support')}>
               <Ionicons name="chatbubble-ellipses-outline" size={24} color="black" />
            </TouchableOpacity>
         </View>
         <ScrollView style={styles.content}>
            <Text style={styles.title}>Часто задаваемые вопросы</Text>
            {faq.map((item, index) =>
               <Accordion
                  question={item.question}
                  answer={item.answer}
                  key={index} />)
            }
            <View style={styles.accordion}>
               <Text style={[styles.title, { fontSize: 18 }]}>Поддержка всегда на связи</Text>
               <Text style={styles.answer}>
                  Наши специалисты помогут решить ваш вопрос. Просто напишите в чат
               </Text>
               <TouchableOpacity onPress={() => navigation.navigate('Support')} style={styles.btn}>
                  <Text style={styles.btnTxt}>Помощь в чате</Text>
               </TouchableOpacity>
            </View>
            <View style={{ marginBottom: 48 }}/>
         </ScrollView>
      </SafeAreaView>
   )
};

export default FaqScreen;