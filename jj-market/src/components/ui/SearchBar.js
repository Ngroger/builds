import { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/main/MainScreenStyles';
import { MaterialCommunityIcons } from '@expo/vector-icons';

function SearchBar({ onFilters, search, onChangeSearch }) {
   const [height, setHeight] = useState(0);

   return (
      <View style={styles.searchContainer}>
         <View
            style={styles.search}
            onLayout={(e) => {
               const { height } = e.nativeEvent.layout;
               setHeight(height);
            }}
         >
            <TextInput
               style={styles.searchInput}
               placeholder='Название товара или артикул'
               placeholderTextColor='#1A1A1A80'
               value={search}
               onChangeText={onChangeSearch}
            />
         </View>
         <TouchableOpacity
            onPress={onFilters}
            style={[
               styles.filtersBtn,
               { width: height, height: height }
            ]}
         >
            <MaterialCommunityIcons style={{transform: [{ rotate: '90deg' }]}} name="tune-vertical-variant" size={20} color="#1A1A1A" />
         </TouchableOpacity>
      </View>
   );
}

export default SearchBar;
