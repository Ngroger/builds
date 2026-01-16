import { useEffect } from 'react';
import * as Location from 'expo-location';
import { Alert } from 'react-native';
import { useContext } from 'react';
import { RouteContext } from '../context/RouteContext';

export default function LocationInitializer() {
   const { setMyCoordinates } = useContext(RouteContext);

   useEffect(() => {
      const initLocation = async () => {
         let { status } = await Location.requestForegroundPermissionsAsync();
         if (status !== 'granted') {
         Alert.alert(
            "Геолокация отключена",
            "Вы отказались от доступа к локации. Приложение будет работать некорректно."
         );
         return;
         }

         let location = await Location.getCurrentPositionAsync({});
         setMyCoordinates({
         latitude: location.coords.latitude,
         longitude: location.coords.longitude
         });
      };

      initLocation();
   }, []);

   return null;
}
