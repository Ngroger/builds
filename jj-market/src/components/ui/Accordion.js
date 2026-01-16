import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../../styles/FaqScreenStyles';
import { useState } from 'react';
import { MaterialIcons } from '@expo/vector-icons';

function Accordion({ question, answer }) {
   const [isOpen, setIsOpen] = useState(false);

   return (
      <View style={styles.accordion}>
         <View style={styles.accordionContent}>
            <Text style={styles.question}>{question}</Text>
            <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
               <MaterialIcons name={ isOpen ? "keyboard-arrow-up" : "keyboard-arrow-down" } size={24} color="#1A1A1A" />
            </TouchableOpacity>
         </View>
         { isOpen && (
            <Text style={styles.answer}>{answer}</Text>
         ) }
      </View>
   )
};

export default Accordion;