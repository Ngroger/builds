import axios from 'axios';

const reverseGeocode = async (latitude, longitude) => {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=ru`;

    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'YourAppName/1.0',
            },
        });

        const data = response.data;
        if (data && data.display_name) {
            return data.display_name;
        } else {
            return 'Адрес не найден';
        }
    } catch (error) {
        console.error('Ошибка при выполнении обратного геокодирования:', error);
        return 'Ошибка при выполнении обратного геокодирования';
    }
};

export default reverseGeocode;
