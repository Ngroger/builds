import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/InfoScreenStyle';

function PaymentTerms() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.background}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navbar}>
        <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigation.goBack()}>
          <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
        </TouchableOpacity>
        <Text style={styles.title}>Условия оплаты</Text>
      </TouchableOpacity>

      <ScrollView>
        <View style={styles.container}>
          <View style={styles.info}>
            <Text style={styles.infoTitle}>1. Общие положения</Text>
            <Text style={styles.infoDescription}>
              Настоящие условия оплаты определяют порядок расчётов за услуги, предоставляемые через мобильное приложение "HighwayFox - Грузоперевозки". Все расчёты на платформе осуществляются исключительно в тенге, национальной валюте Республики Казахстан. Использование приложения подразумевает согласие пользователя с указанными условиями оплаты.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>2. Автоматический расчёт стоимости доставки</Text>
            <Text style={styles.infoDescription}>
              Стоимость услуги доставки формируется автоматически на основании следующих факторов:{'\n'}
              - Точное расстояние между пунктом отправления и пунктом назначения.{'\n'}
              - Указанное время доставки (срочность заказа может влиять на конечную сумму).{'\n'}
              - Местоположение пункта назначения (город, населённый пункт, удалённость и т.д.).{'\n'}
              - Вес и габариты груза, если применимо.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>3. Неустойки и дополнительные расходы</Text>
            <Text style={styles.infoDescription}>
              Неустойки, связанные с действиями или бездействием водителя, такие как задержки, повреждения груза или несоответствие заявленным условиям, не включены в автоматический расчёт стоимости доставки. Заказчик может потребовать возмещения через процедуру подачи претензий, предусмотренную Сервисом, но эти вопросы решаются вне основного расчёта за услуги доставки.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>4. Обязанности заказчика по оплате</Text>
            <Text style={styles.infoDescription}>
              Заказчик обязуется произвести полную оплату за предоставленную услугу до начала разгрузки груза в пункте назначения. Оплата может быть произведена наличными водителю, либо через безналичный расчёт по согласованию с водителем до момента начала разгрузки. В случае неполной или несвоевременной оплаты, Сервис и водитель вправе приостановить дальнейшие операции и удерживать груз до полного расчёта.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>5. Порядок возврата средств</Text>
            <Text style={styles.infoDescription}>
              В случае отмены заказа до начала выполнения услуги заказчик имеет право на полный возврат средств. После начала транспортировки возврат средств невозможен. Для запроса возврата необходимо отправить письменное заявление на электронную почту: watak11@mail.ru. Обработка запроса осуществляется в течение 14 рабочих дней.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>6. Контактная информация</Text>
            <Text style={styles.infoDescription}>
              Для любых вопросов, связанных с оплатой, вы можете связаться с нами по следующему адресу электронной почты: watak11@mail.ru или по номеру телефона: +7 701 373 3330.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>7. Реквизиты компании</Text>
            <Text style={styles.infoDescription}>
              ТОО HighWay Global Group»{'\n'}
              Адрес: Республика Казахстан, г. Алматы, пр. Сейфуллина 43 В{'\n'}
              БИН: 201140028770{'\n'}
              Номер счета: KZ838562203110020343{'\n'}
              Банк: АО "Банк Центр Кредит"{'\n'}
              БИК: KCIBKZKX{'\n'}
            </Text>
          </View>

          <View style={{ marginBottom: 120 }} />
        </View>
      </ScrollView>

      <StatusBar translucent={true} backgroundColor='transparent' />
    </SafeAreaView>
  );
}

export default PaymentTerms;
