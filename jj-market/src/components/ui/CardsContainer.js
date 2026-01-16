import { FlatList } from 'react-native';
import Card from './Card';
import styles from '../../styles/CardsStyles';

function CardsContainer({ data }) {
   return (
      <FlatList
         data={data}
         numColumns={2}
         keyExtractor={(item, index) => item?.info?.id?.toString() || index.toString()}
         renderItem={({ item }) => <Card data={item} />}
         columnWrapperStyle={styles.row}
         contentContainerStyle={styles.cardsContainer}
         scrollEnabled={false}
      />
   );
}

export default CardsContainer;
