import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, ScrollView, TextInput, SafeAreaView, Platform } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SimpleLineIcons, Feather } from '@expo/vector-icons';
import MaskInput from 'react-native-mask-input';
import QRCode from 'react-native-qrcode-svg';
import DateTimePicker from '@react-native-community/datetimepicker';
import createStyles from '../../../../styles/AdditionalInfoScreenStyle';
import { useTheme } from '../../../../theme/ThemeProvider';
import DateTimePickerModal from '../../../ux/modals/DateTimePickerModal';

function AdditionalInfoScreen() {
    const navigation = useNavigation();
    const [isShowQRCode, setShowQRCode] = useState(false);
    const route = useRoute();
    const { onChange, data } = route.params;
    const { colors } = useTheme();
    const styles = createStyles(colors);

    const [form, setForm] = useState({
        owner: data?.additionalInfo?.owner || "",
        contactPhone: data?.additionalInfo?.contactPhone || "",
        price: {
            from: data?.additionalInfo?.price?.from || "",
            to: data?.additionalInfo?.price?.to || ""
        },
        time: {
            from: data?.additionalInfo?.time?.from ? new Date(data.additionalInfo.time.from) : new Date(),
            to: data?.additionalInfo?.time?.to ? new Date(data.additionalInfo.time.to) : new Date()
        },
        qr: {
            url: data?.additionalInfo?.qr?.url || ""
        },
        payments: data?.additionalInfo?.payments || []
    });

    const [isShowFromTime, setIsShowFromTime] = useState(false);
    const [isShowToTime, setIsShowToTime] = useState(false);

    useEffect(() => {
        console.log("time.from", data.additionalInfo.time.from.toLocaleTimeString());
        console.log("time.to", data.additionalInfo.time.to.toLocaleTimeString());
        console.log("data.additionalInfo.qr.url", data.additionalInfo.qr.url);
        console.log("form.qr.url", data.additionalInfo.qr.url)
    }, [])

    const handleChangeData = (path, value) => {
        setForm(prevData => {
            const updateData = (data, path, value) => {
                const [first, ...rest] = path.split('.');

                if (rest.length === 0) {
                    return {
                        ...data,
                        [first]: value
                    };
                }

                return {
                    ...data,
                    [first]: Array.isArray(data[first])
                        ? data[first].map((item, index) => 
                            index === Number(rest[0])
                                ? updateData(item, rest.slice(1).join('.'), value)
                                : item
                        )
                        : updateData(data[first], rest.join('.'), value)
                };
            };

            return updateData(prevData, path, value);
        });
    };

    const payments = ["Visa", "MasterCard", "Qiwi", "PayPal", 
        "Оплата наличными на месте", "Google Pay", 
        "Samsung Pay", "Apple Pay", "Kaspi", "Halyk", "Jusan"
    ];

    const togglePayment = (payment) => {
        setForm(prevForm => {
            const isPaymentSelected = prevForm.payments.includes(payment);
            return {
                ...prevForm,
                payments: isPaymentSelected
                    ? prevForm.payments.filter(item => item !== payment)
                    : [...prevForm.payments, payment]
            };
        });
    };

    const handleAddQRCode = () => {
        const randomID = Math.floor(Math.random() * 1000000000000); // Generate a random 12-digit number
        const qrURL = `https://synqar.kz/car-wash?id=${randomID}`;
        setForm(prevForm => ({
            ...prevForm,
            qr: { url: qrURL }
        }));
        setShowQRCode(true);
    };

    const truncateURL = (url, length = 32) => {
        if (url.length <= length) {
            return url;
        }
        return `${url.substring(0, length)}...`;
    };

    const saveInfo = () => {
        onChange("additionalInfo", form);
        navigation.goBack();
    };
    
    return (
        <SafeAreaView style={styles.background}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonBack}>
                    <SimpleLineIcons name="arrow-left" size={24} color="black" />
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>Профиль</Text>
                    <Text style={styles.subtitle}>Добавить доп.информацию</Text>
                </View>
            </View>
            <ScrollView contentContainerStyle={{ paddingBottom: 48 }} style={styles.container}>
                <View style={styles.field}>
                    <TextInput 
                        placeholderTextColor={ colors.thinText }
                        style={styles.input} 
                        placeholder='Введите Владельца'
                        value={form.owner}
                        onChangeText={(text) => handleChangeData("owner", text)}
                    />
                </View>
                <View style={{ marginTop: 16 }}>
                    <View style={styles.field}>
                        <MaskInput 
                            placeholderTextColor={ colors.thinText }
                            style={styles.input} 
                            placeholder='Введите контактный номер'
                            value={form.contactPhone}
                            keyboardType='numeric'
                            onChangeText={(masked, unmasked) => {
                                handleChangeData("contactPhone", masked)
                            }}
                            mask={[ '+', /\d/, ' ', '(', /\d/, /\d/, /\d/, ')', ' ', /\d/, /\d/, /\d/, ' ', /\d/, /\d/, ' ', /\d/, /\d/ ]}
                        />
                    </View>
                </View>
                <View style={{ marginTop: 16 }}>
                    <Text style={styles.fieldTitle}>Средний чек</Text>
                    <View style={{ width: '100%', flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                        <View style={[styles.field, { width: '46%' }]}>
                            <TextInput 
                                placeholderTextColor={ colors.thinText }
                                style={styles.input} 
                                placeholder='0 тг'
                                value={form.price.from}
                                onChangeText={(text) => handleChangeData("price.from", text)}
                                keyboardType='numeric'
                            />
                        </View>
                        <View style={styles.line}/>
                        <View style={[styles.field, { width: '46%' }]}>
                            <TextInput 
                                placeholderTextColor={ colors.thinText }
                                style={styles.input} 
                                placeholder='0 тг'
                                value={form.price.to}
                                onChangeText={(text) => handleChangeData("price.to", text)}
                                keyboardType='numeric'
                            />
                        </View>
                    </View>
                </View>
                <View style={{ marginTop: 16 }}>
                    <Text style={styles.fieldTitle}>Время работы</Text>
                    <View style={{ width: '100%', flexDirection: 'row', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                        <TouchableOpacity onPress={() => setIsShowFromTime(true)} style={[styles.field, { width: '46%' }]}>
                            <TextInput
                                style={styles.input}
                                readOnly={true}
                                value={`От ${form.time.from.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                            />
                        </TouchableOpacity>
                        {isShowFromTime && (
                            <>
                                { Platform.OS === 'android' ? (
                                    <DateTimePicker
                                        value={form.time.from}
                                        mode="time"
                                        is24Hour={true}
                                        display="default"
                                        onChange={(event, selectedDate) => {
                                            setIsShowFromTime(false);
                                            if (selectedDate) {
                                                handleChangeData("time.from", selectedDate);
                                            }
                                        }}
                                    />
                                ) : (
                                    <DateTimePickerModal 
                                        modalVisible={isShowFromTime} 
                                        onClose={() => setIsShowFromTime(false)}
                                        value={form.time.from}
                                        name='time.from'
                                        onChangeValue={handleChangeData}
                                    />
                                ) }
                            </>
                        )}
                        <View style={styles.line}/>
                        <TouchableOpacity onPress={() => setIsShowToTime(true)} style={[styles.field, { width: '46%' }]}>
                            <TextInput
                                style={styles.input}
                                readOnly={true}
                                value={`От ${form.time.to.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                            />
                        </TouchableOpacity>
                        {isShowToTime && (
                            <>
                                { Platform.OS === 'android' ? (
                                    <DateTimePicker
                                        value={form.time.to}
                                        mode="time"
                                        is24Hour={true}
                                        display="default"
                                        onChange={(event, selectedDate) => {
                                            setIsShowToTime(false);
                                            if (selectedDate) {
                                                handleChangeData("time.to", selectedDate);
                                            }
                                        }}
                                    />
                                ) : (
                                    <DateTimePickerModal 
                                        modalVisible={isShowToTime} 
                                        onClose={() => setIsShowToTime(false)}
                                        value={form.time.to}
                                        name='time.to'
                                        onChangeValue={handleChangeData}
                                    />
                                ) }
                            </>
                        )}
                    </View>
                </View>
                <View style={{ marginTop: 16 }}>
                    <Text style={styles.fieldTitle}>Способ оплаты</Text>
                    <View style={styles.paymentsContainer}>
                        {payments.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.payment,
                                    form.payments.includes(item) && { backgroundColor: '#0F3DF3' } // Highlight selected payment methods
                                ]}
                                onPress={() => togglePayment(item)}
                            >
                                <Text 
                                    style={
                                        form.payments.includes(item) ?
                                        [styles.paymentText, { color: 'rgba(255, 255, 255, 1)' }] : 
                                        styles.paymentText
                                    }
                                >
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                {form.qr.url ? (
                    <View style={styles.qrContainer}>
                        <QRCode
                            value={form.qr.url}
                            size={200}
                        />
                        <View style={styles.urlContainer}>
                            <Text style={styles.url}>{truncateURL(form.qr.url)}</Text>
                            <TouchableOpacity style={styles.copyButton}>
                                <Feather name="copy" size={18} color={ colors.text } />
                            </TouchableOpacity>
                        </View>
                    </View>
                ) : (
                    <TouchableOpacity onPress={handleAddQRCode} style={styles.qrButton}>
                        <Text style={[styles.qrButtonText, { color: colors.text }]}>Добавить QR-код</Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => saveInfo()} style={styles.saveButton}>
                    <Text style={styles.saveButtonText}>Сохранить</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

export default AdditionalInfoScreen;
