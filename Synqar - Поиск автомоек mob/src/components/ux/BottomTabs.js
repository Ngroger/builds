import { AntDesign, Feather, FontAwesome5, Fontisto } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { TouchableOpacity, View, Platform } from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import createStyles from "../../styles/BottomTabsStyle";
import { useTheme } from "../../theme/ThemeProvider";

function BottomTabs() {
   const { colors } = useTheme();
   const styles = createStyles(colors);
   const route = useRoute();
   const currentRoute = route.name;
   const insets = useSafeAreaInsets();
   const navigation = useNavigation();

   const mainName = 'Главная';
   const favouriteName = 'Категории';
   const carWashesName = 'Лист';
   const notificationName = 'Уведомления';
   const profileName = 'Профиль';

   const bottomInset = insets.bottom === 0 ? 16 : insets.bottom;

   return (
      <View style={[styles.container, { paddingBottom: bottomInset }]}>
         <TouchableOpacity 
            onPress={() => navigation.navigate(carWashesName)} 
            style={ currentRoute === carWashesName ? styles.icon : [styles.icon, { backgroundColor: 'transparent' }] }
            disabled={currentRoute === carWashesName}
         >
            <FontAwesome5 name="soap" size={36} color={ currentRoute === carWashesName ? '#FFF' : colors.thinText } />
         </TouchableOpacity>
         <TouchableOpacity 
            onPress={() => navigation.navigate(favouriteName)} 
            style={ currentRoute === favouriteName ? styles.icon : [styles.icon, { backgroundColor: 'transparent' }] }
            disabled={currentRoute === favouriteName}
         >
            <AntDesign name="hearto" size={36} color={ currentRoute === favouriteName ? '#FFF' : colors.thinText } />
         </TouchableOpacity>
         <TouchableOpacity 
            onPress={() => navigation.navigate(mainName)} 
            style={ currentRoute === mainName ? styles.icon : [styles.icon, { backgroundColor: 'transparent' }] }
            disabled={currentRoute === mainName}
         >
            <Feather name="map" size={36} color={ currentRoute === mainName ? '#FFF' : colors.thinText } />
         </TouchableOpacity>
         <TouchableOpacity 
            onPress={() => navigation.navigate(notificationName)} 
            style={ currentRoute === notificationName ? styles.icon : [styles.icon, { backgroundColor: 'transparent' }] }
            disabled={currentRoute === notificationName}
         >
            <Fontisto name="bell" size={36} color={ currentRoute === notificationName ? '#FFF' : colors.thinText } />
         </TouchableOpacity>
         <TouchableOpacity 
            onPress={() => navigation.navigate(profileName)} 
            style={ currentRoute === profileName ? styles.icon : [styles.icon, { backgroundColor: 'transparent' }] }
            disabled={currentRoute === profileName}
         >
            <AntDesign name="user" size={36} color={ currentRoute === profileName ? '#FFF' : colors.thinText } />
         </TouchableOpacity>
      </View>
   )
};

export default BottomTabs;