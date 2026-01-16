import AsyncStorage from '@react-native-async-storage/async-storage';

const CurrencyStore = {
   // Сохранить выбранную валюту
   saveCurrency: async (currencyCode) => {
      try {
         await AsyncStorage.setItem('Currency', currencyCode);
      } catch (error) {
         console.log('Error saving Currency:', error);
      }
   },

   // Получить выбранную валюту (по умолчанию KZT)
   getCurrency: async () => {
      try {
         const currencyCode = await AsyncStorage.getItem('Currency');
         return currencyCode !== null ? currencyCode : 'KZT';
      } catch (error) {
         console.log('Error getting Currency:', error);
         return 'KZT';
      }
   },

   /**
      * Конвертирует цену из KZT в выбранную валюту по курсам на июнь 2025 года
      * @param {number} priceKzt - цена в тенге (KZT)
      * @returns {Promise<string>} - строка с отформатированной суммой и символом валюты
      */
   convertPrice: async (priceKzt) => {
      const currency = await CurrencyStore.getCurrency();
      const RATES = {
         KZT: 1,
         USD: 0.00192,   // 1 KZT = 0.00192 USD
         RUB: 0.152,    // 1 KZT = 0.152 RUB
         TRY: 0.07640,  // 1 KZT = 0.07640 TRY
         USDT: 0.00193  // 1 KZT = 0.00193 USDT
      };
      const SYMBOLS = {
         KZT: '₸',
         USD: '$',
         RUB: '₽',
         TRY: '₺',
         USDT: ' USDT'
      };
      const rate = RATES[currency] ?? 1;
      const symbol = SYMBOLS[currency] ?? '';
      const converted = priceKzt * rate;
      const formatted = currency === 'KZT'
         ? Math.round(converted)
         : converted.toFixed(2);
      return `${formatted}${symbol}`;
   }
};

export default CurrencyStore;
