import { MaterialIcons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { getUserData } from '../../../../store/userDataManager';
import styles from '../../../../styles/EditAdditionalInfoStyle';
import ChangeColor from '../ChangeColor';
import SelectSeason from '../SelectSeason';
import EditCategory from './EditCategory';
import EditDelivery from './EditDelivery';
import EditSubcategory from './EditSubcategory';

function EditAdditionalInfo({ data, onClose, productId }) {
    const [isChangeDelivery, setChangeDelivery] = useState(false);
    const [isChangeCategory, setChangeCategory] = useState(false);
    const [isChangeSeason, setChangeSeason] = useState(false);
    const [categoryId, setCategoryId] = useState(null);
    const [isChangeSubcategory, setChangeSubcategory] = useState(false);
    const [isChangeColor, setChangeColor] = useState(false);
    const [manufacturer, onChangeManufacturer] = useState(data.manufacturer);
    const [color, setColor] = useState(data.color);
    const [brend, onChangeBrend] = useState(data.brend);
    const [category, setCategory] = useState(data.category);
    const [subcategory, setSubcategory] = useState(data.subcategory);
    const [season, setSeason] = useState(data.season);
    const [delivery, setDelivery] = useState(data.delivery);
    const [userData, setUserData] = useState({});
    const [message, setMessage] = useState();
    const { t } = useTranslation();

    const toggleChangeDelivery = () => {
        setChangeDelivery(!isChangeDelivery);
    }

    const toggleChangeCategory = () => {
        setChangeCategory(!isChangeCategory);
    }

    const toggleChangeColor = () => {
        setChangeColor(!isChangeColor);
    };

    const toggleChangeSeason = () => {
        setChangeSeason(!isChangeSeason);
    };

    const toggleChangeSubcategory = () => {
        setChangeSubcategory(!isChangeSubcategory);
    }

    const handleClose = () => {
        if (onClose) {
            onClose();
        }
    };

    const handleCategorySelect = (selectedCategory, categoryId) => {
        setCategory(selectedCategory);
        setCategoryId(categoryId);
    };

    const handleSubcategorySelect = (selectedCategory) => {
        setSubcategory(selectedCategory);
    };

    const handleDeliverySelect = (selectedDelivery) => {
        setDelivery(selectedDelivery);
    };

    const handleColorSelect = (selectedColor) => {
        setColor(selectedColor);
    };

    const handleSeasonSelect = (season) => {
        setSeason(season)
    }

    const loadUserData = async () => {
        const userData = await getUserData();
        if (userData) {
            setUserData(userData);
        }
    };

    useEffect(() => {
        loadUserData();
    }, []);

    const saveChanges = () => {
        // Проверка на заполненность полей
        if (!manufacturer || !color || !brend || !category) {
            setMessage(t("edit-info.all-fields"));
            return;
        }

        setMessage("");

        const postData = {
            manufacturer: manufacturer !== '' ? manufacturer : null,
            color: color !== '' ? color : null,
            brend: brend !== '' ? brend : null,
            category: category !== '' ? category : null,
            subcategory: subcategory !== '' ? subcategory : null,
            delivery: delivery !== '' ? delivery : null,
            season: season !== '' ? season : null,
        };

        fetch(`https://aqtas.garcom.kz/api/updateAdditionalProduct/${userData.userId}/${productId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData),
        })
            .then(response => response.json())
            .then(data => {
                setMessage("");
                alert(t("edit-info.success"))
                onClose();
            })
            .catch(error => {
                console.log("Ошибка при сохранении изменений:", error);
                setMessage(t("edit-info.server-error"));
            });
    };

    return (
        <SafeAreaView style={styles.background}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
                    <View style={styles.navbar}>
                        <Text style={styles.title}>{t("edit-info.title")}</Text>
                        <Text style={styles.subtitle}>{t("edit-info.description-second")}</Text>
                    </View>
                    <View>
                        <View style={styles.field}>
                            <Text style={styles.titleField}>{t("edit-info.manufacturer-title")}</Text>
                            <TextInput
                                value={manufacturer}
                                onChangeText={onChangeManufacturer}
                                style={styles.input}
                                placeholder={t("edit-info.manufacturer-placeholder")}
                            />
                        </View>
                    </View>
                    <View>
                        <View style={styles.field}>
                            <Text style={styles.titleField}>{t("edit-info.color-title")}</Text>
                            <TextInput
                                value={color}
                                editable={false}
                                style={styles.input}
                            />
                            <TouchableOpacity onPress={toggleChangeColor}>
                                <MaterialIcons name="arrow-forward-ios" size={24} color="#FB851E" />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View>
                        <View style={styles.field}>
                            <Text style={styles.titleField}>{t("edit-info.brend-title")}</Text>
                            <TextInput
                                value={brend}
                                onChangeText={onChangeBrend}
                                style={styles.input}
                                placeholder={t("edit-info.brend-placeholder")}
                            />
                        </View>
                    </View>
                    <View>
                        <View style={styles.field}>
                            <Text style={styles.titleField}>{t("edit-info.category-title")}</Text>
                            <TextInput
                                value={category}
                                editable={false}
                                style={styles.input}
                            />
                            <TouchableOpacity onPress={toggleChangeCategory}>
                                <MaterialIcons name="arrow-forward-ios" size={24} color="#FB851E" />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View>
                        <View style={styles.field}>
                            <Text style={styles.titleField}>{t("edit-info.subcategory-title")}</Text>
                            <TextInput
                                value={subcategory}
                                editable={false}
                                style={styles.input}
                            />
                            <TouchableOpacity onPress={toggleChangeSubcategory}>
                                <MaterialIcons name="arrow-forward-ios" size={24} color="#FB851E" />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View>
                        <View style={styles.field}>
                            <Text style={styles.titleField}>{t("edit-info.delivery-title")}</Text>
                            <TextInput
                                value={delivery}
                                editable={false}
                                style={styles.input}
                            />
                            <TouchableOpacity onPress={toggleChangeDelivery}>
                                <MaterialIcons name="arrow-forward-ios" size={24} color="#FB851E" />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View>
                        <View style={styles.field}>
                            <Text style={styles.titleField}>{t("edit-info.season-title")}</Text>
                            <TextInput
                                value={season}
                                editable={false}
                                style={styles.input}
                            />
                            <TouchableOpacity onPress={toggleChangeSeason}>
                                <MaterialIcons name="arrow-forward-ios" size={24} color="#FB851E" />
                            </TouchableOpacity>
                        </View>
                    </View>
                    <Text style={styles.error}>{message}</Text>
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity onPress={saveChanges} style={styles.saveButton}>
                            <Text style={styles.saveButtonText}>{t("edit-info.save-btn")}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleClose} style={styles.cancelButton}>
                            <Text style={styles.cancelButtonText}>{t("edit-info.cancel-btn")}</Text>
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
            {isChangeDelivery && <EditDelivery onDeliverySelect={handleDeliverySelect} onClose={toggleChangeDelivery} />}
            {isChangeCategory && <EditCategory onCategorySelect={handleCategorySelect} onClose={toggleChangeCategory} />}
            {isChangeSubcategory && <EditSubcategory id={categoryId} onSubcategorySelect={handleSubcategorySelect} onClose={toggleChangeSubcategory} />}
            {isChangeColor && <ChangeColor onColorSelect={handleColorSelect} onClose={toggleChangeColor} />}
            {isChangeSeason && <SelectSeason onClose={toggleChangeSeason} onSeasonSelect={handleSeasonSelect} />}
        </SafeAreaView>
    )
};

export default EditAdditionalInfo;