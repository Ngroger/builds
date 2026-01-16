import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import createStyles from '../../../styles/InfoScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';

function ReturnPolicy() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <View>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
          <SimpleLineIcons name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <View>
          <Text style={[styles.title, { textAlign: 'center' }]}>Условие{'\n'}возврата</Text>
        </View>
      </View>
      <ScrollView style={styles.container}>
        <View style={styles.info}>
          <Text style={styles.infoTitle}>1. Политика возврата средств</Text>
          <Text style={styles.infoDescription}>Настоящая Политика возврата средств регулирует порядок и условия возврата денежных средств за приобретенные услуги в мобильном приложении SynQar - Поиск автомоек.</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.infoTitle}>2. Возврат средств за покупку абонемента</Text>
          <Text style={styles.infoDescription}>
            Пользователь имеет право запросить возврат средств за приобретенный абонемент в течение 14 рабочих дней с момента покупки, при условии, что абонемент не был использован. Использованным считается абонемент, по которому хотя бы одна автомойка предоставила скидку при расчете за услуги.{'\n'}{'\n'}

            Возврат средств за абонемент осуществляется при соблюдении следующих условий:{'\n'}

            - Абонемент не использовался для получения скидок на автомойках.{'\n'}
            - Пользователь подал запрос на возврат в течение 14 рабочих дней с момента покупки.{'\n'}
          </Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.infoTitle}>3. Возврат средств за размещение автомойки в "ТОП"</Text>
          <Text style={styles.infoDescription}>
            Владелец автомойки может запросить возврат средств за услугу размещения в "ТОП" в течение 14 рабочих дней с момента оплаты услуги. Однако возврат возможен только в том случае, если размещение автомойки в "ТОП" не было активировано. Если услуга была активирована (автомойка начала отображаться в "ТОП"), возврат средств не производится.
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoTitle}>4. Порядок запроса возврата средств</Text>
          <Text style={styles.infoDescription}>
            Чтобы запросить возврат средств, Пользователь или Владелец автомойки должен отправить письмо на электронную почту: watak11@mail.ru, указав следующую информацию:{'\n'}

            - Полное имя и контактные данные (телефон, электронная почта).{'\n'}
            - Дата и время покупки услуги.{'\n'}
            - Описание приобретенной услуги (абонемент или размещение в "ТОП").{'\n'}
            - Причина запроса возврата средств.{'\n'}
            - Запросы на возврат будут обработаны в течение 7 рабочих дней с момента получения. В случае одобрения возврата, средства будут возвращены на ту же банковскую карту или иной способ оплаты, с которого была произведена оплата, в течение 14 рабочих дней.{'\n'}
          </Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.infoTitle}>5. Исключения</Text>
          <Text style={styles.infoDescription}>
            Компания оставляет за собой право отказать в возврате средств, если:{'\n'}
            - Услуга была активирована или использована.{'\n'}
            - Запрос на возврат был подан позднее 14 рабочих дней с момента покупки.{'\n'}
          </Text>
        </View>
        <View style={{ marginBottom: 120 }} />
      </ScrollView>

    </View>
  )
};

export default ReturnPolicy;