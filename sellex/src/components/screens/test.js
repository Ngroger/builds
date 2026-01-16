import axios from 'axios'; // Импортируем Axios
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

function Test() {
    const [backendData, setBackendData] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get("https://aqtas.garcom.kz/api/hello") // Используем Axios для GET-запроса
            .then(response => {
                setBackendData(response.data);
            })
            .catch(error => {
                setError(error); // Обрабатываем ошибку
            });
    }, []);

    return (
        <View>
            {error ? (
                <Text>Error: {error.message}</Text>
            ) : (
                <Text>{backendData}</Text>
            )}
        </View>
    )
};

export default Test;