import { SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { ScrollView, Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
import createStyles from '../../../styles/FaqScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';
import Accordion from '../../ux/Accordion';
import { StatusBar } from 'expo-status-bar';

function FaqScreen() {
    const navigation = useNavigation();
    const { colors, dark } = useTheme();
    const styles = createStyles(colors);
    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Профиль</Text>
                    <Text style={styles.subtitle}>Часто задаваемые вопросы</Text>
                </View>
            </View>
            <ScrollView style={styles.container}>
                <Accordion question="Как найти ближайшую автомойку с помощью приложения?" answer="В приложении используйте функцию поиска, чтобы ввести свой адрес или текущее местоположение. Затем нажмите на кнопку 'Найти ближайшую автомойку'. Приложение покажет вам список автомоек в вашем районе на карте и в виде списка." />
                <Accordion question="Как посмотреть отзывы о выбранной автомойке?" answer="После выбора автомойки в приложении, вы сможете увидеть раздел с отзывами пользователей. Здесь вы найдете оценки и комментарии других клиентов, которые уже воспользовались услугами этой автомойки." />
                <Accordion question="Как узнать стоимость услуг автомойки?" answer="Стоимость услуг автомойки отображается в приложении рядом с каждой услугой. При выборе автомойки и услуг вы увидите итоговую стоимость" />
                <Accordion question="Как добавить автомойку в избранное?" answer="Вы можете добавить автомойку в избранное, нажав на иконку 'Сердечко' рядом с названием автомойки. В избранном вы сможете быстро находить свои любимые автомойки и пользоваться их услугами" />
                <Accordion question="Могу ли я использовать приложение за границей?" answer="Да, вы можете использовать приложение за границей, если оно поддерживается в вашей стране назначения. Приложение автоматически покажет вам доступные автомойки в вашем текущем местоположении, если они есть в нашей базе данных." />
            </ScrollView>
            <StatusBar style={dark ? 'light' : 'dark'}/>
        </SafeAreaView>
    )
};

export default FaqScreen;