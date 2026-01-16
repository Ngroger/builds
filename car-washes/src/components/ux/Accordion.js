import { Text, View, TouchableOpacity } from 'react-native';
import createStyles from '../../styles/FaqScreenStyle';
import { AntDesign, SimpleLineIcons, MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { useTheme } from '../../theme/ThemeProvider';

function Accordion({ question, answer }) {
    const [isOpen, setIsOpen] = useState(false);
    const { colors } = useTheme();
    const styles = createStyles(colors);

    return (
        <TouchableOpacity onPress={() => setIsOpen(!isOpen)} style={styles.accorion}>
            <View style={styles.accorionContent}>
                <Text style={styles.question}>{question}</Text>
                <SimpleLineIcons name={ isOpen ? "arrow-up" : "arrow-down" } size={16} color={ colors.thinText } />
            </View>
            { isOpen && (
                <View style={{ padding: 12 }}>
                    <Text style={styles.question}>{answer}</Text>
                </View>
            ) }
        </TouchableOpacity>
    )
};

export default Accordion;