import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const CART_KEY = 'JJ_CART';

// Добавить товар (если уже есть — увеличь quantity)
export const addToCart = async (product, size, quantity, bulkPrice) => {
   try {
      const cartData = await AsyncStorage.getItem(CART_KEY);
      console.log("cartData: ", cartData);
      let cart = cartData ? JSON.parse(cartData) : [];

      const productId = product.info.id;

      const existing = cart.find((item) => item.id === productId);
      if (existing) {
         Alert.alert('Внимание', 'Данный товар уже в корзине');
         return;
      }

      cart.push({
         id: productId,
         title: product.info.title,
         price: bulkPrice ? bulkPrice : product.info.price,
         oldPrice: product.info.old_price || 0,
         image: product.photos[0],
         color: 'Чёрный',
         size: size,
         quantity: quantity ? quantity : 1,
      });

      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
      Alert.alert('Сообщение', 'Товар успешно добавлен в корзину')
   } catch (err) {
      console.error('Ошибка при добавлении в корзину:', err);
   }
};



// Удалить товар по ID
export const removeFromCart = async (productId) => {
   try {
      const cartData = await AsyncStorage.getItem(CART_KEY);
      if (!cartData) return;

      const cart = JSON.parse(cartData).filter((item) => item.id !== productId);
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
   } catch (err) {
      console.error('Ошибка при удалении из корзины:', err);
   }
};

// Получить все товары
export const getCartItems = async () => {
   try {
      const cartData = await AsyncStorage.getItem(CART_KEY);
      return cartData ? JSON.parse(cartData) : [];
   } catch (err) {
      console.error('Ошибка при получении корзины:', err);
      return [];
   }
};

// Увеличить количество
export const increaseQuantity = async (productId) => {
   try {
      const cartData = await AsyncStorage.getItem(CART_KEY);
      if (!cartData) return;

      const cart = JSON.parse(cartData).map(item => {
         if (item.id === productId) {
            return { ...item, quantity: item.quantity + 1 };
         }
         return item;
      });

      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
   } catch (err) {
      console.error('Ошибка при увеличении количества:', err);
   }
};

// Уменьшить количество
export const decreaseQuantity = async (productId) => {
   try {
      const cartData = await AsyncStorage.getItem(CART_KEY);
      if (!cartData) return;

      const cart = JSON.parse(cartData).map(item => {
         if (item.id === productId && item.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
         }
         return item;
      });

      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
   } catch (err) {
      console.error('Ошибка при уменьшении количества:', err);
   }
};

export const removeMultipleFromCart = async (ids) => {
   try {
      const cartData = await AsyncStorage.getItem(CART_KEY);
      if (!cartData) return;

      const cart = JSON.parse(cartData).filter(item => !ids.includes(item.id));
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
   } catch (err) {
      console.error('Ошибка при массовом удалении из корзины:', err);
   }
};
