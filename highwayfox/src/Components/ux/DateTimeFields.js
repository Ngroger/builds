import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import styles from '../../styles/PlacingAnOrderScreenStyle';

const DateTimeFields = ({ setLoadDate, setLoadTime, setUnloadDate, setUnloadTime, loadDate, loadTime, unloadDate, unloadTime }) => {
    const [isShowLoadDate, setIsShowLoadDate] = useState(false);
    const [isShowLoadTime, setIsShowLoadTime] = useState(false);

    const [isShowUnloadDate, setIsShowUnloadDate] = useState(false);
    const [isShowUnloadTime, setIsShowUnloadTime] = useState(false);

    const [isSelectedLoadDateTime, setIsSelectedLoadDateTime] = useState(false);
    const [isSelectedUnloadDateTime, setIsSelectedUnloadDateTime] = useState(false);

    const handleConfirmLoadDate = (date) => {
        setLoadDate(date);
        setIsShowLoadDate(false);
        setIsShowLoadTime(true);
    };

    const handleConfirmLoadTime = (time) => {
        setLoadTime(time);
        setIsShowLoadTime(false);
        setIsSelectedLoadDateTime(true);
    };

    const handleConfirmUnloadDate = (date) => {
        setUnloadDate(date);
        setIsShowUnloadDate(false);
        setIsShowUnloadTime(true);
    };

    const handleConfirmUnloadTime = (time) => {
        setUnloadTime(time);
        setIsShowUnloadTime(false);
        setIsSelectedUnloadDateTime(true);
    };

    return (
        <>
            <View style={{ paddingHorizontal: 24 }}>
                <TouchableOpacity onPress={() => setIsShowLoadDate(!isShowLoadDate)} style={[styles.fieldsContainer, { borderRadius: 1000 }]}>
                    <Text style={[styles.input, { width: '100%' }]}>
                        {isSelectedLoadDateTime && loadDate && loadTime
                            ? `${loadDate.toLocaleDateString()}, ${loadTime.toLocaleTimeString()}`
                            : 'Время начала погрузки*'}
                    </Text>
                </TouchableOpacity>
            </View>
            <DateTimePickerModal
                isVisible={isShowLoadDate}
                mode="date"
                date={loadDate || new Date()}
                onConfirm={handleConfirmLoadDate}
                onCancel={() => setIsShowLoadDate(false)}
            />
            <DateTimePickerModal
                isVisible={isShowLoadTime}
                mode="time"
                date={loadTime || new Date()}
                onConfirm={handleConfirmLoadTime}
                onCancel={() => setIsShowLoadTime(false)}
            />

            <View style={{ paddingHorizontal: 24 }}>
                <TouchableOpacity onPress={() => setIsShowUnloadDate(!isShowUnloadDate)} style={[styles.fieldsContainer, { borderRadius: 1000 }]}>
                    <Text style={[styles.input, { width: '100%' }]}>
                        {isSelectedUnloadDateTime && unloadDate && unloadTime
                            ? `${unloadDate.toLocaleDateString()}, ${unloadTime.toLocaleTimeString()}`
                            : 'Время окончания разгрузки*'}
                    </Text>

                </TouchableOpacity>
            </View>
            <DateTimePickerModal
                isVisible={isShowUnloadDate}
                mode="date"
                date={unloadDate || new Date()}
                onConfirm={handleConfirmUnloadDate}
                onCancel={() => setIsShowUnloadDate(false)}
            />
            <DateTimePickerModal
                isVisible={isShowUnloadTime}
                mode="time"
                date={unloadTime || new Date()}
                onConfirm={handleConfirmUnloadTime}
                onCancel={() => setIsShowUnloadTime(false)}
            />
        </>
    )
};

export default DateTimeFields;