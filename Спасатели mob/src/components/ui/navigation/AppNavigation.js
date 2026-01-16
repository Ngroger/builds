import { CommonActions, NavigationContainer, DarkTheme as NavigationDarkTheme, DefaultTheme as NavigationDefaultTheme } from '@react-navigation/native';
import { createStackNavigator } from "@react-navigation/stack";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef, useState } from "react";
import UserStorage from "../../../store/UserStorage";
import { useTheme } from "../../../themes/ThemeProvider";
import AuthScreen from "../../screens/AuthScreen";
import ContactScreen from "../../screens/ContactScreen";
import MainScreen from "../../screens/MainScreen";
import RecoveryPassScreen from "../../screens/RecoveryPassword";
import RegScreen from "../../screens/RegScreen";
import SelectLanguageScreen from "../../screens/SelectLanguageScreen";
import ActualIncidentScreen from "../../screens/actual/ActualIncidentScreen";
import ReasonScreen from "../../screens/actual/ReasonScreen";
import BlogListScreen from "../../screens/blog/BlogListScreen";
import BlogScreen from "../../screens/blog/BlogScreen";
import DisasterAddScreen from "../../screens/disasters/DisasterAddScreen";
import DisasterScreen from "../../screens/disasters/DisasterScreen";
import DisastersListScreen from "../../screens/disasters/DisastersListScreen";
import OfferArgeement from "../../screens/documents/OfferAgreement";
import RescuerCode from "../../screens/documents/RescuerCode";
import UsagePolicy from "../../screens/documents/UsagePolicy";
import EducationMapScreen from "../../screens/education/EducationMapScreen";
import ForumListScreen from "../../screens/forum/ForumListScreen";
import ForumScreen from "../../screens/forum/ForumScreen";
import WriteTreadScreen from "../../screens/forum/WriteTreadScreen";
import MissedPeopleInfoScreen from "../../screens/missed/MissedPeopleInfoScreen";
import MissedPeopleScreen from "../../screens/missed/MissedPeopleScreen";
import WriteMissedPeopleScreen from "../../screens/missed/WriteMissedPeopleScreen";
import AboutProgramScreen from "../../screens/profile/AboutProgram";
import AchievementsScreen from "../../screens/profile/AchievementsScreen";
import FaqScreen from "../../screens/profile/FaqScreen";
import PartnersScreen from "../../screens/profile/PartnersScreen";
import PersonalDataScreen from "../../screens/profile/PersonalDataScreen";
import ProfileScreen from "../../screens/profile/ProfileScreen";
import ReferenceScreen from "../../screens/profile/ReferenceScreen";
import TechSupportScreen from "../../screens/profile/TechSupport";
import JournalInfoScreen from "../../screens/profile/journal/JournalInfoScreen";
import JournalScreen from "../../screens/profile/journal/JournalScreen";
import AcceptSituation from "../../screens/situation/AcceptSituationScreen";
import RouteMapScreen from "../../screens/situation/RouteMapScreen";
import SelectSituationScreen from "../../screens/situation/SelectSituationScreen";
import SituationAddressScreen from "../../screens/situation/SituationAddressScreen";
import Journal from "../../screens/status/JournalScreen";
import MapIncidentsScreen from "../../screens/status/MapIncidentsScreen";
import StatusScreen from "../../screens/status/StatusPage";

function AppNavigation() {
    const Stack = createStackNavigator();
    const [isLogged, setIsLogged] = useState(false);
    const navigationRef = useRef();
    const { colors } = useTheme();

    useEffect(() => {
        // Проверяем наличие userId в AsyncStorage
        const checkUserId = async () => {
            const userId = await UserStorage.getUserId();
            setIsLogged(!!userId);
            await SplashScreen.hideAsync();
        };

        checkUserId();
    }, []);

    useEffect(() => {
        if (isLogged && navigationRef.current) {
            navigationRef.current.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [
                        {
                            name: 'MainScreen',
                            params: {
                                slug: "urgent-call",
                                type: 'Актуальный'
                            }
                        }
                    ],
                })
            );
        }
    }, [isLogged]);

    if (isLogged === null) {
        return null;
    };

    const NavigationTheme = {
        ...NavigationDefaultTheme,
        colors: {
            ...NavigationDarkTheme.colors,
            background: colors.background
        }
    }

    return (
        <NavigationContainer theme={NavigationTheme} ref={navigationRef}>
            <Stack.Navigator initialRouteName={isLogged ? "MainScreen" : "SelectLanguage"}>
                <Stack.Screen name="AuthScreen" component={AuthScreen} options={{ headerShown: false }} />
                <Stack.Screen name="SelectLanguage" component={SelectLanguageScreen} options={{ headerShown: false }} />
                <Stack.Screen name="RegScreen" component={RegScreen} options={{ headerShown: false }} />
                <Stack.Screen name="MainScreen" component={MainScreen} options={{ headerShown: false }} />
                <Stack.Screen name="SelectSituationScreen" component={SelectSituationScreen} options={{ headerShown: false }} />
                <Stack.Screen name="SituationAddressScreen" component={SituationAddressScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AcceptSituation" component={AcceptSituation} options={{ headerShown: false }} />
                <Stack.Screen name="EducationMapScreen" component={EducationMapScreen} options={{ headerShown: false }} />
                <Stack.Screen name="ForumListScreen" component={ForumListScreen} options={{ headerShown: false }} />
                <Stack.Screen name="ForumScreen" component={ForumScreen} options={{ headerShown: false }} />
                <Stack.Screen name="WriteTreadScreen" component={WriteTreadScreen} options={{ headerShown: false }} />
                <Stack.Screen name="BlogListScreen" component={BlogListScreen} options={{ headerShown: false }} />
                <Stack.Screen name="BlogScreen" component={BlogScreen} options={{ headerShown: false }} />
                <Stack.Screen name="ProfileScreen" component={ProfileScreen} options={{ headerShown: false }} />
                <Stack.Screen name="PersonalDataScreen" component={PersonalDataScreen} options={{ headerShown: false }} />
                <Stack.Screen name="JournalScreen" component={JournalScreen} options={{ headerShown: false }} />
                <Stack.Screen name="JournalInfoScreen" component={JournalInfoScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AchievementsScreen" component={AchievementsScreen} options={{ headerShown: false }} />
                <Stack.Screen name="PartnersScreen" component={PartnersScreen} options={{ headerShown: false }} />
                <Stack.Screen name="ContactScreen" component={ContactScreen} options={{ headerShown: false }} />
                <Stack.Screen name="FaqScreen" component={FaqScreen} options={{ headerShown: false }} />
                <Stack.Screen name="TechSupportScreen" component={TechSupportScreen} options={{ headerShown: false }} />
                <Stack.Screen name="ReferenceScreen" component={ReferenceScreen} options={{ headerShown: false }} />
                <Stack.Screen name="AboutProgramScreen" component={AboutProgramScreen} options={{ headerShown: false }} />
                <Stack.Screen name="MissedPeopleScreen" component={MissedPeopleScreen} options={{ headerShown: false }} />
                <Stack.Screen name="MissedPeopleInfoScreen" component={MissedPeopleInfoScreen} options={{ headerShown: false }} />
                <Stack.Screen name="WriteMissedPeopleScreen" component={WriteMissedPeopleScreen} options={{ headerShown: false }} />
                <Stack.Screen name="DisastersListScreen" component={DisastersListScreen} options={{ headerShown: false }} />
                <Stack.Screen name="DisasterScreen" component={DisasterScreen} options={{ headerShown: false }} />
                <Stack.Screen name="DisasterAddScreen" component={DisasterAddScreen} options={{ headerShown: false }} />
                <Stack.Screen name="StatusScreen" component={StatusScreen} options={{ headerShown: false }} />
                <Stack.Screen name="MapIncidents" component={MapIncidentsScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Journal" component={Journal} options={{ headerShown: false }} />
                <Stack.Screen name="ActualIncident" component={ActualIncidentScreen} options={{ headerShown: false }} />
                <Stack.Screen name="ReasonScreen" component={ReasonScreen} options={{ headerShown: false }} />
                <Stack.Screen name="RouteMap" component={RouteMapScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Recovery" component={RecoveryPassScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Offer" component={OfferArgeement} options={{ headerShown: false }} />
                <Stack.Screen name="UsagePolicy" component={UsagePolicy} options={{ headerShown: false }} />
                <Stack.Screen name="RescuerCode" component={RescuerCode} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
};

export default AppNavigation;