import AntDesign from '@expo/vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../../styles/AuthScreenStyle';
import { addUserInfo } from '../../userStorage';

function Password({ phoneNumber, goBack, type }) {
  const navigation = useNavigation();
  const [password, onChangePassword] = useState('');
  const [confirmPassword, onChangeConfirmPassword] = useState('');
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState();
  const insets = useSafeAreaInsets();

  const auth = async _ => {
    try {
      const response = await fetch('https://amanat-global.garcom.kz/api-auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phoneNumber: phoneNumber,
          password: password
        })
      });

      const responseJson = await response.json();
      if (responseJson.success) {
        console.log("responseJson: ", responseJson);
        const { fullname, lastname, photo, phone, typeOfAccount, id } = responseJson.user;

        setMessage();
        const userInfo = {
          fullname: fullname,
          surname: lastname,
          photo: photo,
          phone: phone,
          userId: id,
          typeOfAccount: typeOfAccount
        };
        console.log("userInfo: ", userInfo);
        await addUserInfo(userInfo);
        navigation.navigate('Main');
      } else {
        setMessage(responseJson.message);
      }
    } catch (error) {
      console.log("auth error: ", error);
    }
  };

  const goToRegistration = _ => {
    if (password.length > 12) {
      setMessage();
      if (password === confirmPassword) {
        navigation.navigate('Registration', { phone: phoneNumber, password: password })
      } else {
        setMessage('Пароли не совпадают')
      }
    } else {
      setMessage('Пароль должен быть больше 12 символов')
    }
  };

  const isDisable = type === 'auth' ? (!password) : (!password || !confirmPassword);

  return (
    <View style={{ width: '100%', alignItems: 'center', height: '100%' }}>
      <Text style={styles.title}>{type === 'auth' ? 'Авторизация' : 'Регистрация'}</Text>
      {type === 'auth' && (
        <Text style={styles.description}>
          Авторизация под номером {phoneNumber}{'\n'}
          Для того, чтоб закончить, введите пароль
        </Text>
      )}
      <View style={[styles.inputField, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
        <TextInput
          placeholder='Введите пароль'
          value={password}
          onChangeText={(text) => onChangePassword(text)}
          style={[styles.input, { width: '80%' }]}
          secureTextEntry={!isShowPassword}
        />
        <TouchableOpacity onPress={() => setIsShowPassword(!isShowPassword)}>
          <AntDesign name={isShowPassword ? "unlock" : "lock"} size={24} color="#ABA9B9" />
        </TouchableOpacity>
      </View>
      {type === 'reg' && (
        <View style={[styles.inputField, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
          <TextInput
            placeholder='Подтвердите пароль'
            value={confirmPassword}
            onChangeText={(text) => onChangeConfirmPassword(text)}
            style={[styles.input, { width: '80%' }]}
            secureTextEntry={!isShowConfirmPassword}
          />
          <TouchableOpacity onPress={() => setIsShowConfirmPassword(!isShowConfirmPassword)}>
            <AntDesign name={isShowConfirmPassword ? "unlock" : "lock"} size={24} color="#ABA9B9" />
          </TouchableOpacity>
        </View>
      )}
      <View style={{ width: '100%', marginTop: 16 }}>
        {message && <Text style={{ textAlign: 'center', fontWeight: '300', color: '#FF0000', marginBottom: 10, fontSize: 18 }}>{message}</Text>}
        <TouchableOpacity
          onPress={() => type === 'auth' ? auth() : goToRegistration()}
          disabled={isDisable}
          style={
            isDisable ?
              [styles.buttonConfirm, { opacity: 0.5 }] :
              styles.buttonConfirm
          }
        >
          <Text style={styles.buttonConfirmText}>{type === 'auth' ? 'Войти' : 'Продолжить'}</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={goBack} style={[styles.goBackBtn, { marginBottom: insets.bottom }]}>
        <Text style={styles.goBackTxt}>Вернуться к вводу телефону</Text>
      </TouchableOpacity>
    </View>
  )
};

export default Password;