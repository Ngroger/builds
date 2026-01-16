import { MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import UserStorage from '../../../store/UserStorage';
import createStyles from '../../../styles/BecomeOwnerScreenStyle';
import { useTheme } from '../../../theme/ThemeProvider';
import ChooiseEntity from '../../ux/modals/ChooiseEntity';

function BecomeOwnerScreen() {
    const navigation = useNavigation();
    const [data, setData] = useState({
        iin: "",
        entity: "",
    });
    const [isOpenEntity, setIsOpenEntity] = useState(false);
    const [userId, setUserId] = useState();
    const { colors } = useTheme();
    const styles = createStyles(colors);

    useEffect(() => {
        fetchUserId();
    }, []);

    const fetchUserId = async () => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            setUserId(userId);
        }
    }

    const handleChangeInput = (name, value) => {
        setData(prevData => ({
            ...prevData,
            [name]: value
        }))
    }

    const becomeOwner = async () => {
        try {
            const response = await fetch('https://synqar.kz/api/user/becomeOwner', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    iin: data.iin,
                    entity: data.entity,
                    user_id: userId
                })
            });

            const responseJson = await response.json();

            if (responseJson.success) {
                navigation.goBack();
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <View style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Профиль</Text>
                    <Text style={styles.subtitle}>Стать владельцем автомойки</Text>
                </View>
            </View>
            <View style={styles.container}>
                <View style={styles.field}>
                    <TextInput
                        keyboardType='numeric'
                        value={data.iin}
                        onChangeText={(text) => handleChangeInput("iin", text)}
                        placeholder='БИН'
                        placeholderTextColor={colors.thinText}
                        style={styles.input}
                    />
                </View>
                <TouchableOpacity onPress={() => setIsOpenEntity(true)} style={[styles.field, { flexDirection: 'row', display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between' }]}>
                    {/* <Text style={[styles.input, { color: colors.thinText }]}>{ data.entity ? data.entity : "Лицо" }</Text> */}
                    <TextInput
                        placeholder='Лицо'
                        placeholderTextColor={colors.thinText}
                        value={data.entity}
                        editable={false}
                        style={styles.input}
                    />
                    <MaterialIcons name="keyboard-arrow-right" size={24} color={colors.thinText} />
                </TouchableOpacity>
                <TouchableOpacity
                    disabled={!data.entity || !data.iin}
                    style={
                        !data.entity || !data.iin ?
                            [styles.button, { opacity: 0.5 }] :
                            styles.button
                    }
                    onPress={becomeOwner}
                >
                    <Text style={styles.buttonText}>Создать</Text>
                </TouchableOpacity>
            </View>

            <ChooiseEntity entity={data.entity} setEntity={handleChangeInput} modalVisible={isOpenEntity} onClose={() => setIsOpenEntity(false)} />
        </View>
    )
};

export default BecomeOwnerScreen;