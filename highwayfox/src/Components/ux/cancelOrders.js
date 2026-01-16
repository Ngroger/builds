import { Text, TouchableOpacity } from "react-native";
import styles from '../../styles/MainScreen/MainScreenStyles';

const CancelButton = ({ activeOrder, clean }) => {

    const cancelOrder = () => {
        fetch(`https://amanat-global.garcom.kz/api-cancelOrder/${activeOrder[0].clientId}/${activeOrder[0].driverId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                clean();
            })
            .catch(error => {
                console.error('There was a problem cancelling the order:', error);
            });
    };

    return (
        <TouchableOpacity onPress={cancelOrder} style={styles.createOrderButton}>
            <Text style={styles.buttonText}>Отменить заказ</Text>
        </TouchableOpacity>
    )
};

export default CancelButton;