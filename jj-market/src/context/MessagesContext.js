import { createContext, useContext, useState } from 'react';
import Messsage from '../components/ui/modals/Message';

const MessagesContext = createContext();

export const useMessages = _ => {
   return useContext(MessagesContext);
};

export const MessagesProvider = ({ children }) => {
   const [isVisibleModal, setIsVisibleModal] = useState(false);
   const [title, setTitle] = useState('');
   const [type, setType] = useState('');

   const showMessage = (type, message) => {
      setType(type);
      setTitle(message);
      setIsVisibleModal(true);
   };

   const closeMessage = _ => {
      setIsVisibleModal(false);
   };

   return (
      <MessagesContext.Provider value={{ showMessage }}>
         {children}
         <Messsage
            modalVisible={isVisibleModal}
            onClose={closeMessage}
            title={title}
            type={type}
         />
      </MessagesContext.Provider>
   )
};