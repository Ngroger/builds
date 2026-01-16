import { Entypo, Feather } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { getUserData } from '../../../store/userDataManager';
import styles from '../../../styles/AddBankCard';
import WebViewModal from './WebViewModal';

const API = "https://aqtas.garcom.kz/api";

// === helpers (как в WEB) ===
const digits = (s) => (s || "").replace(/\D/g, "");
const brandOf = (num) => {
  const n = digits(num);
  if (/^3[47]/.test(n)) return "amex";
  if (/^4/.test(n)) return "visa";
  if (/^(5[1-5]|2[2-7])/.test(n)) return "mastercard";
  return "card";
};

// === BrandBadge (адаптация под mobile) ===
function BrandBadge({ brand }) {
  const base = {
    width: 40,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  };

  switch (brand) {
    case 'visa':
      return (
        <Image
          source={require('../../../img/cards/visa.png')}
          style={{ width: 24, height: 24, resizeMode: 'contain' }}
        />
      );
    case 'mastercard':
      return (
        <Image
          source={require('../../../img/cards/mastercard.png')}
          style={{ width: 24, height: 24, resizeMode: 'contain' }}
        />
      );
    case 'amex':
      return (
        <View style={[base, { backgroundColor: '#D1FAE5' }]}>
          <Text style={{ color: '#047857', fontWeight: 'bold' }}>AMEX</Text>
        </View>
      );
    default:
      return (
        <View style={[base, { backgroundColor: 'rgba(255,123,0,0.1)' }]}>
          <Text style={{ color: '#FB851E', fontSize: 12, fontWeight: 'bold' }}>
            CARD
          </Text>
        </View>
      );
  }
}

function AddBankCard({ onClose }) {
  const { t } = useTranslation();
  const [cards, setCards] = useState([]);
  const [userData, setUserData] = useState({});

  // WebViewModal
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [url, setUrl] = useState(null);

  const handleClose = () => {
    onClose?.();
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const user = await getUserData();
    if (user) {
      setUserData(user);
      try {
        const resp = await fetch(`${API}/bankCards/${user.userId}`);
        const data = resp.ok ? await resp.json() : [];
        setCards(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log("loadUserData error:", error);
      }
    }
  };

  const startAddCard = async () => {
    try {
      const resp = await fetch(`${API}/addBankCard`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userData.userId,
          bank_name: 'User Added'
        })
      });

      const json = await resp.json();
      if (json.success && json.redirect_url) {
        setUrl(json.redirect_url);
        setIsModalVisible(true);
      } else {
        alert(json.error || t("my-cards.errorAdd"));
      }
    } catch (err) {
      console.log("startAddCard error:", err);
    }
  };

  const deleteCard = async (card_id) => {
    try {
      const resp = await fetch(`${API}/card`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: card_id,
          user_id: userData.userId
        })
      });

      const json = await resp.json();
      if (json.success) {
        setCards((prev) => prev.filter((c) => c.id !== card_id));
      } else {
        alert(t("my-cards.errorDelete"));
      }
    } catch (err) {
      console.log("deleteCard error:", err);
    }
  };

  const formatCardNumber = (cardNumber) => {
    const clean = digits(cardNumber);
    return "**** **** **** " + clean.slice(-4);
  };

  const handleCloseWebView = () => {
    setIsModalVisible(false);
    setUrl(null);
    loadUserData();
  };

  return (
    <View style={styles.background}>
      <View style={styles.addCardContainer}>

        {/* Header */}
        <View style={styles.cardTitle}>
          <Text style={styles.titleCard}>{t("payment-modal.title")}</Text>
          <TouchableOpacity onPress={handleClose}>
            <Entypo name="cross" size={24} color="black" />
          </TouchableOpacity>
        </View>
        
        {/* Добавить карту */}
        <TouchableOpacity onPress={startAddCard} style={styles.addCardButton}>
          <Image
            style={styles.visa}
            source={require('../../../img/visa.png')}
          />
          <Text style={styles.addCardButtonText}>
            {t("payment-modal.button")}
          </Text>
        </TouchableOpacity>

        {/* Список карт */}
        {cards.length > 0 ? (
          <FlatList
            data={cards}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => {
              const brand = brandOf(item.number);
              return (
                <View style={styles.cardContainer}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <BrandBadge brand={brand} />
                    <View>
                      <Text style={styles.number}>
                        {formatCardNumber(item.number)}
                      </Text>
                      <Text style={{ fontSize: 12, color: '#888' }}>
                        {item.exp || "??/??"} • {item.holder || userData?.fullname || ""}
                      </Text>
                      {item.is_active && (
                        <Text style={{ fontSize: 10, color: 'green' }}>
                          {t("my-cards.active")}
                        </Text>
                      )}
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => deleteCard(item.id)}>
                    <Feather name="trash-2" size={18} color="#141414" />
                  </TouchableOpacity>
                </View>
              );
            }}
          />
        ) : (
          <Text style={styles.noCard}>
            {t("payment-modal.no-cards")}
          </Text>
        )}
      </View>

      {/* WebViewModal */}
      <WebViewModal
        modalVisible={isModalVisible}
        onClose={handleCloseWebView}
        url={url}
        type="add-card"
      />
    </View>
  );
}

export default AddBankCard;
