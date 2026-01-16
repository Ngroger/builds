import { useEffect, useState } from 'react';
import { Text, View, TouchableOpacity, FlatList } from 'react-native';
import styles from '../../styles/PaymentScreenStyles';
import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import { getAuthToken } from '../../store/UserStorage';

dayjs.locale('ru');

const FILTERS = {
   month: 30,
   quarter: 90,
   year: 365
};

function Transactions({ isLoad, onLoad }) {
   const [transactions, setTransactions] = useState([]);
   const [activeFilter, setActiveFilter] = useState('month');

   const fetchTransactions = async () => {
      try {
         onLoad(true);
         const token = await getAuthToken();
         const res = await fetch('https://jj-market.garcom.kz/api/v1/kz/user/transactions', {
            method: 'GET',
            headers: {
               'Content-Type': 'application/json',
               'Authorization': `Bearer ${token}`
            }
         });

         const data = await res.json();

         if (data?.success) {
            setTransactions(data.transactions);
         }
      } catch (err) {
         console.log('❌ Ошибка:', err);
      } finally {
         onLoad(false);
      }
   };


   const filteredTx = transactions.filter(tx => {
      const daysAgo = FILTERS[activeFilter];
      ы
   });

   const renderTx = ({ item }) => (
      <View style={{
         backgroundColor: '#F6F6F6',
         borderRadius: 12,
         padding: 16,
         marginBottom: 12
      }}>
         <Text style={{ fontFamily: 'GeologicaMedium', fontSize: 18, color: '#1A1A1A' }}>
            Заказ №{item.order_id}
         </Text>
         <Text style={{ color: '#A1A1A1', marginTop: 4 }}>
            {dayjs(item.created_at).format('D MMMM, HH:mm')}
         </Text>
         <View style={{ position: 'absolute', top: 16, right: 16, alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#1A1A1A' }}>
               {Number(item.amount).toLocaleString('ru-RU')} ₸
            </Text>
            <Text style={{ color: '#A1A1A1', fontSize: 16, marginTop: 4 }}>
               •••• {item.last_4}
            </Text>
         </View>
      </View>
   );

   useEffect(() => {
      fetchTransactions();
   }, []);

   const renderFilterButton = (label, key) => (
      <TouchableOpacity
         style={[styles.tab, { backgroundColor: activeFilter === key ? '#E7D3F8' : '#F6F6F6' }]}
         onPress={() => setActiveFilter(key)}
      >
         <Text style={[styles.tabTxt, { color: activeFilter === key ? '#B367E5' : '#1A1A1A' }]}>
            {label}
         </Text>
      </TouchableOpacity>
   );

   return (
      <View style={[styles.content, { paddingBottom: 40, paddingHorizontal: 0 }]}>
         <View style={styles.tabsContainer}>
            {renderFilterButton('Месяц', 'month')}
            {renderFilterButton('Квартал', 'quarter')}
            {renderFilterButton('Год', 'year')}
         </View>

         {filteredTx.length === 0 ? (
            <View style={styles.noCards}>
               <Text style={styles.noCardsTitle}>У Вас нет транзакций</Text>
               <Text style={styles.noCardsSubtitle}>Здесь будут отображаться все ваши транзакции</Text>
            </View>
         ) : (
            <FlatList
               data={filteredTx}
               keyExtractor={(item) => item.id.toString()}
               renderItem={renderTx}
               style={{ marginTop: 24 }}
            />
         )}
      </View>
   );
}

export default Transactions;
