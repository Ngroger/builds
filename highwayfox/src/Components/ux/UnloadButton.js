import { Text, TouchableOpacity } from "react-native";
import styles from '../../styles/MainScreen/MainScreenStyles';

const UnloadButton = ({ activeOrder }) => {

    const unload = async () => {
        const updateStatusData = {
            clientId: activeOrder[0].clientId,
            driverId: activeOrder[0].driverId,
            status: 'Разгружено'
        };
        await fetch('https://amanat-global.garcom.kz/api-changeStatusOrder', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateStatusData)
        });
    }

    return (
        <TouchableOpacity onPress={unload} style={styles.createOrderButton}>
            <Text style={styles.buttonText}>Разгружено</Text>
        </TouchableOpacity>
    )
};

export default UnloadButton;