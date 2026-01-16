import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/InfoScreenStyle';

const PublicOffer = () => {
  const navigation = useNavigation();

  return (
    <View>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navbar}>
        <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigation.goBack()}>
          <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
        </TouchableOpacity>
        <Text style={styles.title}>Публичная оферта</Text>
      </TouchableOpacity>

      <ScrollView style={{ marginTop: 80, paddingHorizontal: 24 }}>
        <View style={styles.info}>
          <Text style={styles.infoTitle}>Публичная оферта для сервиса "HighwayFox - Грузоперевозки"</Text>
          <Text style={styles.infoDescription}>
            Настоящая публичная оферта (далее — Оферта) является официальным предложением сервиса "HighwayFox - Грузоперевозки" (далее — Сервис) для физических и юридических лиц, использующих Сервис в качестве заказчиков и водителей.{'\n'}
            Сервис выступает в качестве платформы для взаимодействия между заказчиками и водителями. Принятие Оферты происходит путем регистрации и использования мобильного приложения "HighwayFox - Грузоперевозки".
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoTitle}>1. Обязанности заказчика</Text>
          <Text style={styles.infoDescription}>
            Заказчик обязуется предоставить всю необходимую информацию для выполнения заказа, включая:{'\n'}
            - Имя и фамилию.{'\n'}
            - Точное местоположение для забора и доставки груза.{'\n'}
            - Контактные данные для связи.{'\n'}
            Заказчик обязуется оплатить услугу при соблюдении условий, согласованных с водителем.
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoTitle}>2. Обязанности водителя</Text>
          <Text style={styles.infoDescription}>
            Водитель обязуется доставить груз из пункта А в пункт Б в сохранности и в указанное время.{'\n'}
            Водитель должен предоставлять фотоотчеты о погрузке и разгрузке груза через Приложение.{'\n'}
            Водитель обязуется следовать требованиям безопасности и поддерживать связь с заказчиком.
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoTitle}>3. HighwayFox - посредник</Text>
          <Text style={styles.infoDescription}>
            Сервис "HighwayFox - Грузоперевозки" является лишь платформой для связи между заказчиком и водителем и не несет ответственности за качество выполнения заказа, состояние груза или соблюдение сроков доставки.
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoTitle}>4. Контактная информация</Text>
          <Text style={styles.infoDescription}>
            По всем вопросам, связанным с размещением информации и использованием Приложения, Владелец автомойки может связаться с Компанией по адресу:{'\n'}
            Transp88.83@mail.ru или по телефону: +7 701 373 3330.
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoTitle}>5. Реквизиты</Text>
          <Text style={styles.infoDescription}>
            ТОО «HighWay Global Group»{'\n'}
            Адрес: Республика Казахстан, г. Алматы, пр. Сейфуллина 43 в{'\n'}
            БИН: 201140028770{'\n'}
            Номер счета: KZ838562203110020343{'\n'}
            Банк: АО "Банк Центр Кредит"{'\n'}
            БИК: КСІВКХ
          </Text>
        </View>

        <View style={{ marginBottom: 120 }} />
      </ScrollView>

      <StatusBar translucent={true} backgroundColor='transparent' />
    </View>
  );
};

export default PublicOffer;
