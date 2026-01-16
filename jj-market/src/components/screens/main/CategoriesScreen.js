import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Image, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/main/CategoriesScreenStyles';
import BottomTabs from '../../ui/BottomTabs';
import Navbar from '../../ui/Navbar';


function CategoriesScreen() {
  const navigation = useNavigation();
  const [search, onChangeSearch] = useState('');
  const categories = [
    {
      id: 0, title: 'Новинки', count: 3, image: require('../../../images/categories/news.png'),
      subcategories: [
        { id: 0, title: 'Горячие поступления', count: 210 },
        { id: 1, title: 'Популярные новинки', count: 170 },
        { id: 2, title: 'Эксклюзив', count: 132 }
      ]
    },
    {
      id: 1, title: 'Обувь', count: 4, image: require('../../../images/categories/shoes.png'),
      subcategories: [
        { id: 0, title: 'Кроссовки', count: 70 },
        { id: 1, title: 'Ботинки', count: 45 },
        { id: 2, title: 'Сандалии', count: 25 },
        { id: 3, title: 'Туфли', count: 25 }
      ]
    },
    {
      id: 2, title: 'Одежда', count: 4, image: require('../../../images/categories/clothes.png'),
      subcategories: [
        { id: 0, title: 'Футболки', count: 180 },
        { id: 1, title: 'Куртки', count: 120 },
        { id: 2, title: 'Штаны', count: 145 },
        { id: 3, title: 'Худи и свитшоты', count: 227 }
      ]
    },
    {
      id: 3, title: 'Бренды', count: 4, image: require('../../../images/categories/brands.png'),
      subcategories: [
        { id: 0, title: 'Nike', count: 5 },
        { id: 1, title: 'Adidas', count: 6 },
        { id: 2, title: 'Puma', count: 4 },
        { id: 3, title: 'Other', count: 7 }
      ]
    },
    {
      id: 4, title: 'Аксессуары', count: 4, image: require('../../../images/categories/accs.png'),
      subcategories: [
        { id: 0, title: 'Сумки', count: 4 },
        { id: 1, title: 'Часы', count: 3 },
        { id: 2, title: 'Очки', count: 5 },
        { id: 3, title: 'Ремни', count: 3 }
      ]
    },
    {
      id: 5, title: 'Спорт', count: 4, image: require('../../../images/categories/sport.png'),
      subcategories: [
        { id: 0, title: 'Футбол', count: 20 },
        { id: 1, title: 'Бег', count: 18 },
        { id: 2, title: 'Фитнес', count: 24 },
        { id: 3, title: 'Баскетбол', count: 10 }
      ]
    },
    {
      id: 6, title: 'Premium', count: 4, image: require('../../../images/categories/premium.png'),
      subcategories: [
        { id: 0, title: 'Limited Edition', count: 5 },
        { id: 1, title: 'Luxury Brands', count: 4 },
        { id: 2, title: 'Collector’s Choice', count: 3 }
      ]
    },
    {
      id: 7, title: 'Дом', count: 3, image: require('../../../images/categories/home.png'),
      subcategories: [
        { id: 0, title: 'Декор', count: 18 },
        { id: 1, title: 'Текстиль', count: 20 },
        { id: 2, title: 'Кухня', count: 23 }
      ]
    },
    {
      id: 8, title: 'Красота', count: 3, image: require('../../../images/categories/beaty.png'),
      subcategories: [
        { id: 0, title: 'Уход за лицом', count: 8 },
        { id: 1, title: 'Макияж', count: 7 },
        { id: 2, title: 'Парфюмерия', count: 7 }
      ]
    },
    {
      id: 9, title: 'Made in KZ', count: 3, image: require('../../../images/categories/kz.png'),
      subcategories: [
        { id: 0, title: 'Одежда от казахстанских брендов', count: 20 },
        { id: 1, title: 'Аксессуары', count: 14 },
        { id: 2, title: 'Обувь', count: 20 }
      ]
    }
  ];
  const [filteredCategories, setFilteredCategories] = useState(categories);

  useEffect(() => {
    if (search.trim() === '') {
      setFilteredCategories(categories);
      return;
    }

    const lowerSearch = search.toLowerCase();

    const filtered = categories.filter((cat) =>
      cat.title.toLowerCase().includes(lowerSearch)
    );

    setFilteredCategories(filtered);
  }, [search]);

  const handleChangeSearch = (text) => {
    onChangeSearch(text);
  }

  return (
    <SafeAreaView style={styles.background}>
      <Navbar />
      <View style={{ paddingHorizontal: 20 }}>
        <View style={styles.search}>
          <TextInput
            style={styles.searchInput}
            placeholder='Название товара или артикул'
            placeholderTextColor='#1A1A1A80'
            value={search}
            onChangeText={(text) => handleChangeSearch(text)}
          />
        </View>
      </View>
      { filteredCategories.length > 0 ? (
        <ScrollView>
          <View style={styles.categories}>
            {filteredCategories.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                onPress={() => navigation.navigate('CategoriesList', { title: item.title, subcategories: item.subcategories })} 
                style={styles.category}
              >
                <Image style={styles.image} source={item.image} />
                <View style={{ padding: 12, position: 'absolute', zIndex: 100, bottom: 0 }}>
                  <Text style={styles.titleTxt}>{item.title}</Text>
                  <Text style={styles.count}>{item.count} товаров</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <View style={{ marginBottom: 80 }} />
        </ScrollView>
      ) : (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={styles.noItemsTitle}>Не найдено категорий</Text>
          <Text style={styles.noItemsSubtitle}>По данному запросу не было найдено соответствующих категорий</Text>
        </View>
      ) }
      <BottomTabs />
    </SafeAreaView>
  )
};

export default CategoriesScreen;