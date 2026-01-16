import { CommonActions, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useEffect, useRef, useState } from 'react';
import { addEventListener } from '@react-native-community/netinfo';
import AuthScreen from '../../screen/AuthScreen';
import AdditionalInfoScreen from '../../screen/Bussines/Ads/AdditionalInfoScreen';
import AddressScreen from '../../screen/Bussines/Ads/AddressScreen';
import CreateAdScreen from '../../screen/Bussines/Ads/CreateAdScreen';
import MyAdsScreen from '../../screen/Bussines/Ads/MyAdsScreen';
import ServicesScreen from '../../screen/Bussines/Ads/ServicesScreen';
import AddSaleScreen from '../../screen/Bussines/Sales/AddSaleScreen';
import SalesScreen from '../../screen/Bussines/Sales/SalesScreen';
import CarWashScreen from '../../screen/CarWashScreen';
import FavouriteScreen from '../../screen/FavouriteScreen';
import FiltersScreen from '../../screen/FiltersScreen';
import MainScreen from '../../screen/MainScreen';
import BankCardsScreen from '../../screen/Profile/BankCardsScreen';
import BecomeOwnerScreen from '../../screen/Profile/BecomeOwnerScreen';
import BonusScreen from '../../screen/Profile/BonusHistoryScreen';
import EditPasswordScreen from '../../screen/Profile/EditPasswordScreen';
import EditProfileScreen from '../../screen/Profile/EditProfileScreen';
import FaqScreen from '../../screen/Profile/FaqScreen';
import NotificationScreen from '../../screen/Profile/NotificationScreen';
import StateNumberScreen from '../../screen/Profile/StateNumberScreen';
import ProfileScreen from '../../screen/ProfileScreen';
import RecoveryPassScreen from '../../screen/RecoveryPass';
import RegistrationScreen from '../../screen/RegistraionScreen';
import WashesListScreen from '../../screen/WashesListScreen';
import WelcomeScreen from '../../screen/WelcomeScreen';
import NoInternet from '../../screen/NoInternetScreen';

//edit
import EditAdditionalInfoScreen from '../../screen/Bussines/Edit/EditAdditionalInfoScreen';
import EditAddressScreen from '../../screen/Bussines/Edit/EditAddressScreen';
import EditAdScreen from '../../screen/Bussines/Edit/EditAdScreen';
import EditServicesScreen from '../../screen/Bussines/Edit/EditServicesScreen';

//sales
import EditSaleScreen from '../../screen/Bussines/Sales/EditSaleScreen';
import MyTicketsScreen from '../../screen/Profile/MyTicketsScreen';

//reviews
import { useTheme } from '../../../theme/ThemeProvider';
import ReviewsScreen from '../../screen/ReviewsScreen';

//info
import PaymentsTerms from '../../screen/Info/PaymentsTerms';
import PrivacyPolicy from '../../screen/Info/PrivacyPolicy';
import PublicOffer from '../../screen/Info/PublicOffer';
import ReturnPolicy from '../../screen/Info/ReturnPolicy';
import InfoScreen from '../../screen/InfoScreen';

const Stack = createStackNavigator();

const mainName = 'Главная';
const favouriteName = 'Категории';
const carWashesName = 'Лист';
const notificationName = 'Уведомления';
const profileName = 'Профиль';

export default function AppNavigationContainer() {
    const navigationRef = useRef();
    const { colors } = useTheme();

    useEffect(() => {
        const unsubscribe  = addEventListener(state => {
            navigationTo( state.isConnected ? carWashesName : 'NoInternet');
        })

        return () => {
            unsubscribe();
        };
    }, []);

    const navigationTo = (route) => {
        if (navigationRef.current) {
            navigationRef.current.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [
                        {
                            name: route
                        }
                    ]
                })
            )
        }
    };

    const MyTheme = {
        ...DefaultTheme,
        colors: {
            ...DefaultTheme.colors,
            background: colors.background,
        },
    };

    return (
        <NavigationContainer ref={navigationRef} theme={MyTheme}>
            <Stack.Navigator initialRouteName={carWashesName}>
                <Stack.Screen name={carWashesName} component={WashesListScreen} options={{ headerShown: false }}/>
                <Stack.Screen name={favouriteName} component={FavouriteScreen} options={{ headerShown: false }}/>
                <Stack.Screen name={mainName} component={MainScreen} options={{ headerShown: false }}/>
                <Stack.Screen name={notificationName} component={NotificationScreen} options={{ headerShown: false }}/>
                <Stack.Screen name={profileName} component={ProfileScreen} options={{ headerShown: false }}/>
                <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Registration" component={RegistrationScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AuthScreen" component={AuthScreen} options={{ headerShown: false }} />
                <Stack.Screen name="RecoveryPass" component={RecoveryPassScreen} options={{ headerShown: false }} />
                <Stack.Screen name="MainScreen" component={MainScreen} options={{ headerShown: false }} />
                <Stack.Screen name="CarWash" component={CarWashScreen} options={{ headerShown: false }} />
                <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ headerShown: false }} />
                <Stack.Screen name="EditPassword" component={EditPasswordScreen} options={{ headerShown: false }} />
                <Stack.Screen name="BonusScreen" component={BonusScreen} options={{ headerShown: false }} />
                <Stack.Screen name="BankCards" component={BankCardsScreen} options={{ headerShown: false }} />
                <Stack.Screen name="StateNumber" component={StateNumberScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Notifications" component={NotificationScreen} options={{ headerShown: false }} />
                <Stack.Screen name="BecomeOwner" component={BecomeOwnerScreen} options={{ headerShown: false }} />
                <Stack.Screen name="FaqScreen" component={FaqScreen} options={{ headerShown: false }} />
                <Stack.Screen name="SalesScreen" component={SalesScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AddSaleScreen" component={AddSaleScreen} options={{ headerShown: false }} />
                <Stack.Screen name="MyAds" component={MyAdsScreen} options={{ headerShown: false }} />
                <Stack.Screen name="CreateAd" component={CreateAdScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AddressScreen" component={AddressScreen} options={{ headerShown: false }} />
                <Stack.Screen name="FiltersScreen" component={FiltersScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Services" component={ServicesScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AdditionalInfo" component={AdditionalInfoScreen} options={{ headerShown: false }} />

                <Stack.Screen name="EditAd" component={EditAdScreen} options={{ headerShown: false }} />
                <Stack.Screen name="EditAddress" component={EditAddressScreen} options={{ headerShown: false }} />
                <Stack.Screen name="EditService" component={EditServicesScreen} options={{ headerShown: false }} />
                <Stack.Screen name="EditAdditional" component={EditAdditionalInfoScreen} options={{ headerShown: false }} />

                <Stack.Screen name="EditSale" component={EditSaleScreen} options={{ headerShown: false }} />

                <Stack.Screen name="ReviewsScreen" component={ReviewsScreen} options={{ headerShown: false }} />

                <Stack.Screen name="MyTickets" component={MyTicketsScreen} options={{ headerShown: false }} />

                <Stack.Screen name="Info" component={InfoScreen} options={{ headerShown: false }} />
                <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} options={{ headerShown: false }} />
                <Stack.Screen name="PublicOffer" component={PublicOffer} options={{ headerShown: false }} />
                <Stack.Screen name="PaymentsTerms" component={PaymentsTerms} options={{ headerShown: false }} />
                <Stack.Screen name="ReturnPolicy" component={ReturnPolicy} options={{ headerShown: false }} />

                <Stack.Screen name="NoInternet" component={NoInternet} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
