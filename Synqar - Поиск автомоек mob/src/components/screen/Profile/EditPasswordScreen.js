import { Text, View, TouchableOpacity } from 'react-native';
import createStyles from '../../../styles/EditPasswordScreenStyle';
import { StatusBar } from 'expo-status-bar';
import { SimpleLineIcons, Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { TextInput } from 'react-native-gesture-handler';
import { useEffect, useState } from 'react';
import UserStorage from '../../../store/UserStorage';
import SuccessChangedPass from '../../ux/modals/SuccessChangedPass';
import { useTheme } from '../../../theme/ThemeProvider';

function EditPasswordScreen() {
    const navigation = useNavigation();
    const [isHiddenOldPassword, setIsHiddenOldPassword] = useState(true);
    const [isHiddenNewPassword, setIsHiddenNewPassword] = useState(true);
    const [isHiddenConfirmPassword, setIsHiddenConfirmPassword] = useState(true);
    const [data, setData] = useState({
        oldPassword: "",
        newPassword: "",
        confirmNewPassword: "",
        userId: ""
    });
    const [message, setMessage] = useState();
    const [isSuccessChanged, setIsSuccessChanged] = useState(false);

    const { colors } = useTheme();
    const styles = createStyles(colors);

    useEffect(() => {
        fetchUserId();
    }, [data.userId]);

    const handleChangeData = (name, value) => {
        setData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const fetchUserId = async _ => {
        const userId = await UserStorage.getUserId();
        if (userId) {
            handleChangeData("userId", userId);
        }
    };

    const updatePassword = async () => {
        try {
            if (data.confirmNewPassword === data.newPassword) {
                if (data.newPassword.length > 8) {
                    const response = await fetch("https://synqar.kz/api/user/updatePassword", {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            oldPassword: data.oldPassword,
                            newPassword: data.newPassword,
                            userId: data.userId
                        })
                    });

                    const responseJson = await response.json();

                    if (responseJson.success) {
                        setMessage();
                        setIsSuccessChanged(true);
                    } else {
                        setMessage(responseJson.message);
                    }
                } else {
                    setMessage("Новый пароль должен быть 8 символов")
                }
            } else {
                setMessage("Пароли не совпадают");
            }
        } catch (error) {
            console.log('update password error: ', error)
        }
    }

    return (
        <View style={[styles.background, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Профиль</Text>
                    <Text style={styles.subtitle}>Изменить пароль</Text>
                </View>
            </View>
            <View style={styles.container}>
                <View style={styles.field}>
                    <TextInput
                        secureTextEntry={isHiddenOldPassword}
                        style={styles.input} placeholderTextColor={colors.thinText}
                        placeholder='Пароль'
                        value={data.oldPassword}
                        onChangeText={(text) => handleChangeData("oldPassword", text)}
                    />
                    <TouchableOpacity onPress={() => setIsHiddenOldPassword(!isHiddenOldPassword)}>
                        <Feather name={isHiddenOldPassword ? 'eye' : 'eye-off'} color={colors.thinText} size={20} />
                    </TouchableOpacity>
                </View>
                <View style={[styles.field, { marginTop: 16 }]}>
                    <TextInput
                        secureTextEntry={isHiddenNewPassword}
                        style={styles.input}
                        placeholderTextColor={colors.thinText}
                        placeholder='Новый пароль'
                        value={data.newPassword}
                        onChangeText={(text) => handleChangeData("newPassword", text)}
                    />
                    <TouchableOpacity onPress={() => setIsHiddenNewPassword(!isHiddenNewPassword)}>
                        <Feather name={isHiddenNewPassword ? 'eye' : 'eye-off'} color={colors.thinText} size={20} />
                    </TouchableOpacity>
                </View>
                <View style={[styles.field, { marginTop: 16 }]}>
                    <TextInput
                        secureTextEntry={isHiddenConfirmPassword}
                        style={styles.input}
                        placeholderTextColor={colors.thinText}
                        placeholder='Подтвердите пароль'
                        value={data.confirmNewPassword}
                        onChangeText={(text) => handleChangeData("confirmNewPassword", text)}
                    />
                    <TouchableOpacity onPress={() => setIsHiddenConfirmPassword(!isHiddenConfirmPassword)}>
                        <Feather name={isHiddenConfirmPassword ? 'eye' : 'eye-off'} color={colors.thinText} size={20} />
                    </TouchableOpacity>
                </View>
                <Text style={styles.error}>{message}</Text>
                <TouchableOpacity
                    onPress={() => updatePassword()}
                    style={
                        ((!data.oldPassword || !data.newPassword || !data.confirmNewPassword)) ?
                            [styles.buttonSave, { opacity: 0.5 }] :
                            styles.buttonSave
                    }
                    disabled={(!data.oldPassword || !data.newPassword || !data.confirmNewPassword)}
                >
                    <Text style={styles.buttonText}>Сохранить</Text>
                </TouchableOpacity>
            </View>
            {isSuccessChanged && <SuccessChangedPass onClose={() => (setIsSuccessChanged(false), navigation.goBack())} />}
        </View>
    )
};

export default EditPasswordScreen;