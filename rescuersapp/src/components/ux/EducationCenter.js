import { FontAwesome } from '@expo/vector-icons';
import { Linking, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import call from 'react-native-phone-call';
import styles from '../../styles/EducationMapScreenStyle';
import { useTheme } from '../../themes/ThemeProvider';

function EdutcationCenter({ data, selectCenter, selectedCenter }) {
    const isSelected = selectedCenter && selectedCenter.id === data.id;
    const { colors } = useTheme();

    const makeCall = (phone) => {
        const args = {
            number: phone, // String value with the number to call
            prompt: false, // Optional boolean property. Determines if the user should be prompted prior to the call 
            skipCanOpen: true // Skip the canOpenURL check
        }

        call(args).catch(console.error);
    };

    return (
        <TouchableWithoutFeedback onPress={() => selectCenter(data)}>
            <View
                style={
                    isSelected ?
                        [styles.selectedEducationCenter, { backgroundColor: colors.card }] :
                        [styles.educationCenter, { backgroundColor: colors.card }]
                }
            >
                <View style={styles.educationHeader}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <Text style={[styles.address, { color: colors.text }]}>{data.address}</Text>
                        <FontAwesome name='map-marker' size={24} color="rgba(125, 143, 157, 1)" />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <Text style={[styles.schedule, { color: colors.text }]}>
                            {data.time_open.slice(0, -3)} - {data.time_close.slice(0, -3)}
                        </Text>
                    </View>
                </View>
                <View style={styles.educationInfo}>
                    <View>
                        {[1, 2, 3].map((_, index) => (
                            <TouchableOpacity onPress={() => makeCall(data.phone_number)} key={index}>
                                <Text style={[styles.phoneNumber, { color: colors.thinText }]}>{data.phone_number}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                        <TouchableOpacity onPress={_ => Linking.openURL(`mailto:${data.email}`)}>
                            <Text style={[styles.mail, { color: colors.thinText }]}>{data.email}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={_ => Linking.openURL(data.website_link)}>
                            <Text style={styles.site}>{data.website_link}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </TouchableWithoutFeedback>
    )
};

export default EdutcationCenter;
