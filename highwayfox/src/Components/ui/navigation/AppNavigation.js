import React, { useState, useEffect, useRef, useCallback } from 'react';
import { NavigationContainer, CommonActions } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import MainScreen from '../../Screens/MainScreen';
import { addEventListener } from '@react-native-community/netinfo';
import RegistrationScreen from '../../Screens/RegistrationScreen';
import CabinetScreen from '../../Screens/Cabinet/CabinetScreen';
import PhoneConfirm from '../../Screens/Phone/PhoneConfirm';
import PhoneConfirmCode from '../../Screens/Phone/PhoneConfirmCode';
import SelectCategoryScreen from '../../Screens/CreateOrder/SelectCategoryScreen';
import PlacingAnOrderScreen from '../../Screens/CreateOrder/PlacingAnOrderScreen';
import QuestionnaireDriverScreen from '../../Screens/QuestionnaireDriverScreen';
import OrdersScreen from '../../Screens/OrdersScreen';
import PhotoReportScreen from '../../Screens/PhotoReportScreen';
import EditVehicleScreen from '../../Screens/EditVehicleScreen';
import AddBankCardScreen from '../../Screens/AddBankCardScreen';
import EditPhoneScreen from '../../Screens/EditPhoneScreen';
import { getUserInfo } from '../../../userStorage';
import MapScreen from '../../Screens/MapScreen';
import ContactsScreen from '../../Screens/ContactsScreen';
import SettingsScreen from '../../Screens/SettingsScreen';
import HelpScreen from '../../Screens/HelpScreen';
import ArgeementScreen from '../../Screens/ArgeementScreen';
import InfoAboutOrderScreen from '../../Screens/InfoAboutOrderScreen';
import InfoScreen from '../../Screens/InfoScreen';
import PrivatePolicy from '../../Screens/Info/PrivatePolicy';
import PublicOffer from '../../Screens/Info/PublicOffer';
import PaymentTerms from '../../Screens/Info/PaymentsTerms';
import ReturnPolicy from '../../Screens/Info/ReturnPolicy';
import AuthScreen from '../../Screens/AuthScreen';
import MyAccountScreen from '../../Screens/MyAccountScreen';
import NoInternetScreen from '../../Screens/NoInternet';

const Stack = createStackNavigator();

const AppNavigation = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isConnected, setIsConnected] = useState(null);
    const navigationRef = useRef(null);

// Мемоизируем функцию проверки аутентификации
    const checkAuthentication = useCallback(async () => {
        try {
            const userInfo = await getUserInfo();
            setIsAuthenticated(!!userInfo);
        } catch (error) {
            console.error('Error checking user authentication:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const navigateTo = useCallback((route) => {
        if (navigationRef.current) {
            navigationRef.current.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [{ name: route }]
                })
            );
        }
    }, []);

    useEffect(() => {
        // Первоначальная проверка аутентификации
        checkAuthentication();
    }, [checkAuthentication]);

    useEffect(() => {
        const unsubscribe = addEventListener(state => {
            const connected = state.isConnected;
            setIsConnected(connected);

            if (connected) {
                // При восстановлении соединения проверяем аутентификацию
                checkAuthentication();
                // Если были на экране NoInternet - возвращаем на предыдущий экран
                if (navigationRef.current?.getCurrentRoute()?.name === 'NoInternet') {
                    navigateTo(isAuthenticated ? 'Main' : 'Auth');
                }
            } else {
                // При потере соединения переходим на экран NoInternet
                navigateTo('NoInternet');
            }
        });

        return unsubscribe;
    }, [checkAuthentication, navigateTo, isAuthenticated]);

    if (isLoading) {
        return null; // Или ваш компонент загрузки
    }

    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator initialRouteName={isAuthenticated ? 'Main' : 'Auth'}>
                <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Main" component={MainScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Registration" component={RegistrationScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Cabinet" component={CabinetScreen} options={{ headerShown: false }} />
                <Stack.Screen name="PhoneConfirm" component={PhoneConfirm} options={{ headerShown: false }} />
                <Stack.Screen name="PhoneConfirmCode" component={PhoneConfirmCode} options={{ headerShown: false }} />
                <Stack.Screen name="Category" component={SelectCategoryScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Pacing" component={PlacingAnOrderScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Questionnaire" component={QuestionnaireDriverScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Orders" component={OrdersScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Report" component={PhotoReportScreen} options={{ headerShown: false }} />
                <Stack.Screen name="EditVehicle" component={EditVehicleScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AddBank" component={AddBankCardScreen} options={{ headerShown: false }} />
                <Stack.Screen name="EditPhone" component={EditPhoneScreen} options={{ headerShown: false }} />
                <Stack.Screen name="MapScreen" component={MapScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Contacts" component={ContactsScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Help" component={HelpScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Argeement" component={ArgeementScreen} options={{ headerShown: false }} />
                <Stack.Screen name="InfoAboutOrder" component={InfoAboutOrderScreen} options={{ headerShown: false }} />
                <Stack.Screen name="InfoScreen" component={InfoScreen} options={{ headerShown: false }} />
                <Stack.Screen name="PrivatePolicy" component={PrivatePolicy} options={{ headerShown: false }} />
                <Stack.Screen name="PublicOffer" component={PublicOffer} options={{ headerShown: false }} />
                <Stack.Screen name="PaymentTerms" component={PaymentTerms} options={{ headerShown: false }} />
                <Stack.Screen name="ReturnPolicy" component={ReturnPolicy} options={{ headerShown: false }} />
                <Stack.Screen name="MyAccount" component={MyAccountScreen} options={{ headerShown: false }} />
                <Stack.Screen name="NoInternet" component={NoInternetScreen} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigation;