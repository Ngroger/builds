import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../../styles/InfoScreenStyle';

function ReturnPolicy() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.background}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navbar}>
        <TouchableOpacity style={styles.menuIconContainer} onPress={() => navigation.goBack()}>
          <SimpleLineIcons name="arrow-left" size={18} color="#412300" />
        </TouchableOpacity>
        <Text style={styles.title}>Политика возврата</Text>
      </TouchableOpacity>

      <ScrollView>
        <View style={styles.container}>
          <View style={styles.info}>
            <Text style={styles.infoTitle}>1. Общие условия возврата</Text>
            <Text style={styles.infoDescription}>
              Политика возврата распространяется на все услуги, предоставляемые через сервис "HighwayFox - Грузоперевозки". Возврат денежных средств возможен в течение 7 рабочих дней с момента завершения услуги, при условии, что услуга не была оказана должным образом или была отменена до начала выполнения.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>2. Основания для возврата</Text>
            <Text style={styles.infoDescription}>
              Возврат средств возможен в следующих случаях:{'\n'}
              - Если водитель не соблюдает условия договора, включая сроки доставки, состояние груза и своевременность предоставления фотоотчёта.{'\n'}
              - В случае отмены заказа до начала выполнения услуги.{'\n'}
              - В случае несоответствия качества услуги оговорённым условиям, при доказанном нарушении обязательств со стороны водителя.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>3. Порядок подачи заявления на возврат</Text>
            <Text style={styles.infoDescription}>
              Для оформления возврата заказчику необходимо подать письменное заявление на электронную почту: watak11@mail.ru с указанием причины возврата и прикреплением всех подтверждающих документов. Заявление будет рассмотрено в течение 7 рабочих дней с момента его получения.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>4. Сроки и порядок возврата средств</Text>
            <Text style={styles.infoDescription}>
              После одобрения запроса на возврат, денежные средства будут возвращены на указанный заказчиком счёт в течение 7 рабочих дней. Возврат может быть произведён только на счёт, с которого производилась первоначальная оплата услуги.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>5. Возврат в случае несоблюдения условий оплаты водителем</Text>
            <Text style={styles.infoDescription}>
              В случае несоблюдения условий оплаты или задержек со стороны водителя, заказчик имеет право на полный или частичный возврат денежных средств. Решение о возврате принимается после анализа ситуации и предоставленных доказательств (например, фотоотчёта или переписки с водителем).
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>6. Контактная информация</Text>
            <Text style={styles.infoDescription}>
              По всем вопросам, связанным с возвратом средств, вы можете обратиться по адресу электронной почты: watak11@mail.ru или по номеру телефона: +7 701 373 3330.
            </Text>
          </View>

          <View style={styles.info}>
            <Text style={styles.infoTitle}>7. Реквизиты компании</Text>
            <Text style={styles.infoDescription}>
              ТОО «HighWay Global Group»{'\n'}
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

export default ReturnPolicy;
