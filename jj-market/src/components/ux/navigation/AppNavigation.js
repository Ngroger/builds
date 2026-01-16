// AppNavigation.js
import { CommonActions, NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

// screens
import AddressScreen from "../../screens/address/AddressScreen";
import ConfirmAddressScreen from "../../screens/address/ConfirmAddressScreen";
import SelectAddressScreen from "../../screens/address/SelectAddress";
import AuthScreen from "../../screens/AuthScreen";
import CategoriesListScreen from "../../screens/CategoriesListScreen";
import EditProfileScreen from "../../screens/edit/EditProfileScreen";
import FaqScreen from "../../screens/FaqScreen";
import FavoritesScreen from "../../screens/FavoritesScreen";
import FiltersScreen from "../../screens/FiltersScreen";
import HistoryScreen from "../../screens/HistoryScreen";
import PaymentScreen from "../../screens/PaymentScreen";
import ProductScreen from "../../screens/ProductScreen";
import RegistrationScreen from "../../screens/RegistrationScreen";
import ReviewsScreen from "../../screens/ReviewsScreen";
import SalesScreen from "../../screens/SalesScreen";
import DeleteScreen from "../../screens/settings/DeleteScreen";
import SettingsScreen from "../../screens/settings/SettingsScreen";
import SupportScreen from "../../screens/SupportScreen";
import WelcomeScreen from "../../screens/WelcomeScreen";
import SuccessDeleteScreen from "../../screens/settings/SuccessDeleteScreen";
import EditPasswordScreen from "../../screens/edit/EditPasswordSrcreen";
import EditPhoneScreen from "../../screens/edit/EditPhoneScreen";
import EditEmailScreen from "../../screens/edit/EditEmailScreen";

// main
import { useEffect, useRef, useState } from "react";
import { getAuthToken } from "../../../store/UserStorage";
import CartScreen from "../../screens/main/CartScreen";
import CategoriesScreen from "../../screens/main/CategoriesScreen";
import MainScreen from "../../screens/main/MainScreen";
import ProfileScreen from "../../screens/main/ProfileScreen";

export default function AppNavigationContainer() {
   const [isLogged, setIsLogged] = useState(false);
   const navigationRef = useRef();
   const Stack = createStackNavigator();

   useEffect(() => {
      const checkUser = async _ => {
         const access_token = await getAuthToken();
         if (access_token) {
            setIsLogged(true);
         }
      };

      checkUser();
   }, []);

   useEffect(() => {
      if (isLogged && navigationRef.current) {
         navigationRef.current.dispatch(
            CommonActions.reset({
               index: 0,
               routes: [
                  {
                     name: 'Main',
                  }
               ],
            })
         );
      }
   }, [isLogged]);

   return (
      <NavigationContainer ref={navigationRef}>
         <Stack.Navigator initialRouteName="Welcome">
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Reg" component={RegistrationScreen} options={{ headerShown: false }} />

            <Stack.Screen name="Main" component={MainScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Categories" component={CategoriesScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />

            <Stack.Screen name="CategoriesList" component={CategoriesListScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ProductScreen" component={ProductScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Reviews" component={ReviewsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="AddressScreen" component={AddressScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Faq" component={FaqScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Filters" component={FiltersScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Sales" component={SalesScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Delete" component={DeleteScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Support" component={SupportScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Payment" component={PaymentScreen} options={{ headerShown: false }} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ headerShown: false }} />
            <Stack.Screen name="History" component={HistoryScreen} options={{ headerShown: false }} />
            <Stack.Screen name="SelectAddress" component={SelectAddressScreen} options={{ headerShown: false }} />
            <Stack.Screen name="ConfirmAddress" component={ConfirmAddressScreen} options={{ headerShown: false }} />
            <Stack.Screen 
               name="SuccessDelete" 
               component={SuccessDeleteScreen} 
               options={{ headerShown: false, gestureEnabled: false,  }} 
            />
            <Stack.Screen name="EditPass" component={EditPasswordScreen} options={{ headerShown: false }} />
            <Stack.Screen name="EditPhone" component={EditPhoneScreen} options={{ headerShown: false }} />
            <Stack.Screen name="EditEmail" component={EditEmailScreen} options={{ headerShown: false }} />
         </Stack.Navigator>
      </NavigationContainer>
   )
};