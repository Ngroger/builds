import { AntDesign, Entypo } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../styles/BottomTabsStyles';
import { moderateScale } from 'react-native-size-matters';

function BottomTabs() {
   const navigation = useNavigation();
   const route = useRoute();
   const currentRoute = route.name;
   const insets = useSafeAreaInsets();

   const tabs = [
      { name: 'Main', label: 'Главная', icon: <Entypo name="home" size={moderateScale(20)} /> },
      { name: 'Categories', label: 'Категории', icon: <AntDesign name="appstore-o" size={moderateScale(20)} /> },
      { name: 'Cart', label: 'Корзина', icon: <AntDesign name="shoppingcart" size={moderateScale(20)} /> },
      { name: 'Profile', label: 'Профиль', icon: <AntDesign name="user" size={moderateScale(20)} /> },
   ];

   return (
      <View style={[styles.container, { paddingBottom: insets.bottom }]}>
         {tabs.map((tab) => {
            const isActive = currentRoute === tab.name;
            const color = isActive ? '#C991EF' : '#1A1A1A';

            return (
               <TouchableOpacity onPress={() => navigation.navigate(tab.name)} key={tab.name} style={styles.tab}>
                  {React.cloneElement(tab.icon, { color })}
                  <Text style={[styles.title, { color }]}>{tab.label}</Text>
               </TouchableOpacity>
            );
         })}
      </View>
   );
};

export default BottomTabs;
