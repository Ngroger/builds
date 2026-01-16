import { Text, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import createStyles from '../../../styles/AboutOwnerStyle';
import QRCode from 'react-native-qrcode-svg';
import { useTheme } from '../../../theme/ThemeProvider';

function AboutOwner({ info, onClose }) {
    const { colors } = useTheme();
    const styles = createStyles(colors);

    return (
        <BlurView experimentalBlurMethod='dimezisBlurView' intensity={40} tint='dark' style={styles.blurContainer}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton} />
            <View style={styles.container}>
                <Text style={styles.title}>Доп.информация</Text>
                <View style={{ marginTop: 8 }}>
                    <Text style={styles.infoText}>Владелец</Text>
                    <Text style={[styles.infoText, { color: colors.thinText, fontSize: 16 }]}>{info.owner_name}</Text>
                </View>
                <View style={{ marginTop: 8 }}>
                    <Text style={styles.infoText}>Время работы</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', display: 'flex' }}>
                        <Text style={[styles.infoText, { color: colors.thinText, fontSize: 16 }]}>
                            {new Date(info.time_work_from).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                            {new Date(info.time_work_to).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </Text>
                        <View style={{ marginLeft: 6, backgroundColor: '#3AFF71', width: 6, height: 6, borderRadius: 100 }} />
                    </View>
                </View>
                <View style={{ marginTop: 8 }}>
                    <Text style={styles.infoText}>Способ оплаты</Text>
                    <Text style={[styles.infoText, { color: colors.thinText, fontSize: 16 }]}>{info.payment_methods}</Text>
                </View>
                {info?.qrCodeUrl && (
                    <View style={{ width: '100%', justifyContent: 'center', alignItems: 'center', paddingTop: 24 }}>
                        <QRCode
                            value={info.qrCodeUrl}
                            size={200}
                        />
                    </View>
                )}
            </View>
        </BlurView>
    )
};

export default AboutOwner;