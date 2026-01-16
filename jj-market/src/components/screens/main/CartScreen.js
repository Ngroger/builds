import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { decreaseQuantity, getCartItems, increaseQuantity, removeFromCart, removeMultipleFromCart } from '../../../store/CartStorage';
import styles from '../../../styles/main/CartScreenStyles';
import BottomTabs from '../../ui/BottomTabs';
import CurrencyStore from '../../../store/CurrencyStore';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

function CartScreen() {
  const navigation = useNavigation();
  const [cartItems, setCartItems] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();

  const loadCart = async () => {
    setLoading(true);
    const items = await getCartItems();
    setCartItems(items);
    setLoading(false);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const toggleSelect = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const deleteItem = async (id) => {
    await removeFromCart(id);
    await loadCart();
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalOldPrice = cartItems.reduce((acc, item) => acc + item.oldPrice * item.quantity, 0);
  const discount = totalOldPrice - totalPrice;
  const delivery = cartItems.length > 0 ? 1500 : 0;
  const grandTotal = totalPrice + delivery;

  const handleIncrease = async (id) => {
    await increaseQuantity(id);
    await loadCart();
  };

  const handleDecrease = async (id) => {
    await decreaseQuantity(id);
    await loadCart();
  };

  const deleteSelected = async () => {
    if (selectedItems.length === 0) return;
    await removeMultipleFromCart(selectedItems);
    setSelectedItems([]); // сбросим выбранные
    await loadCart();
  };


  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedItems([]);
    } else {
      const allIds = cartItems.map(item => item.id);
      setSelectedItems(allIds);
    }
    setIsAllSelected(!isAllSelected);
  };

  const exchangeCurrency = async (amount) => {
    const currency = await CurrencyStore.convertPrice(amount);
    return currency;
  }


  return (
    <SafeAreaView style={styles.background}>
      <View
        style={{
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          marginTop: Platform.OS === 'android' ? 32 : 0,
        }}
      >
        <Text style={styles.title}>Корзина</Text>
        <Text style={styles.cartCountTxt}>({cartItems.length})</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.selectorContainer}>
          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              onPress={() => toggleSelectAll()}
              style={[
                styles.checkbox,
                { backgroundColor: isAllSelected ? '#B367E5' : 'transparent' },
              ]}
            >
              <Feather name="check" size={12} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.checkboxTitle}>Выбрать все</Text>
          </View>
            {isAllSelected && selectedItems.length > 0 && (
              <TouchableOpacity onPress={deleteSelected}>
                  <Text style={styles.deleteBtn}>Удалить выбранное</Text>
              </TouchableOpacity>
            )}
        </View>

        <View style={styles.addressContainer}>
          <Text style={styles.address}>Выберите адрес</Text>
          <MaterialIcons name="arrow-forward-ios" color="#1A1A1A" size={16} />
        </View>

        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#B367E5" />
          </View>
        ) : cartItems.length === 0 ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 18, color: '#1A1A1A' }}>Товаров нет в корзине</Text>
          </View>
        ) : (
          <ScrollView style={{ flex: 1 }}>
            {cartItems.map((item, index) => (
              <View key={index} style={styles.itemCard}>
                <TouchableOpacity
                  onPress={() => toggleSelect(item.id)}
                  style={[
                    styles.checkIcon,
                    selectedItems.includes(item.id) && { backgroundColor: '#B367E5' },
                  ]}
                >
                  {selectedItems.includes(item.id) && (
                    <Feather name="check" size={12} color="#FFF" />
                  )}
                </TouchableOpacity>

                <Image source={{ uri: `https://jj-market.garcom.kz/api/v1/kz/products/photo/${item.image}` }} style={styles.itemImage} />

                <View style={styles.itemInfo}>
                  <View style={styles.priceRow}>
                    <Text style={styles.price}>{exchangeCurrency(item.price)}</Text>
                    {item.oldPrice > 0 && (
                      <Text style={styles.oldPrice}>{exchangeCurrency(item.oldPrice)}</Text>
                    )}
                  </View>
                  <Text style={styles.productTitle}>{item.title}</Text>
                  <Text style={styles.options}>
                    Размер: {item.size}   Цвет: {item.color}
                  </Text>

                  <View style={styles.bottomRow}>
                    <TouchableOpacity onPress={() => deleteItem(item.id)}>
                      <Feather name="trash-2" size={20} color="#E82B2B" />
                    </TouchableOpacity>
                    <View style={styles.counterBox}>
                      <TouchableOpacity disabled={item.quantity === 1} onPress={() => handleDecrease(item.id)}>
                        <Text style={styles.counterBtn}>−</Text>
                      </TouchableOpacity>
                      <Text style={styles.counterQty}>{item.quantity}</Text>
                      <TouchableOpacity onPress={() => handleIncrease(item.id)}>
                        <Text style={styles.counterBtn}>+</Text>
                      </TouchableOpacity>

                    </View>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        )}
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} style={styles.infoContainer}>
        <View style={styles.priceBlock}>
          <View style={styles.priceRow}>
            <Text style={styles.label}>Сумма заказа</Text>
            <Text style={styles.value}>{exchangeCurrency(totalPrice)}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.label}>Скидка</Text>
            <Text style={[styles.value, { color: '#E82B2B' }]}>
              {exchangeCurrency(0)}
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.label}>Доставка</Text>
            <Text style={styles.value}>{exchangeCurrency(delivery)}</Text>
          </View>
          <View style={[styles.priceRow, { marginTop: 8 }]}>
            <Text style={styles.totalLabel}>Итого</Text>
            <Text style={styles.totalValue}>{exchangeCurrency(grandTotal)}</Text>
          </View>
        </View>

        <Text style={styles.paymentTitle}>Способ оплаты</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Payment')} style={styles.paymentBtn}>
          <Text style={styles.paymentBtnText}>Добавить способ оплаты</Text>
          <MaterialIcons name="arrow-forward-ios" size={16} color="#1A1A1A" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.buyBtn, { marginBottom: insets.bottom }]}>
          <Text style={styles.buyBtnText}>Оформить заказ</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomTabs />
    </SafeAreaView>
  );
}

export default CartScreen;
