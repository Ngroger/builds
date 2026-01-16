import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../../../styles/BlogListScreenStyle';
import Navbar from '../../ux/Navbar';

import { useCallback, useEffect, useState } from 'react';
import FilterModal from '../../ux/modals/FilterModal';
import BlogCard from '../../ux/BlogCard';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../../themes/ThemeProvider';
import { useFocusEffect } from '@react-navigation/native';

function BlogListScreen() {
    const [isOpenFilter, setIsOpenFilter] = useState(false);
    const [filter, setFilter] = useState("default");
    const [blogs, setBlogs] = useState([]);
    const [category, setCategory] = useState("Пожары");
    const { t } = useTranslation();
    const { colors } = useTheme();

    useFocusEffect(
        useCallback(() => {
            fetchBlog();
        }, [])
    );

    const fetchBlog = async () => {
        try {
            const response = await fetch('https://spasateli.kz/api/user/blog');
            const responseJson = await response.json();

            if (responseJson.success) {
                setBlogs(responseJson.blogs);
            }
        } catch (error) {
            console.log("Fetch Blog Error: ", error);
        }
    }

    const sortedBlogs = blogs.sort((a, b) => {
        if (a.category === category && b.category !== category) {
            return -1;
        }
        if (a.category !== category && b.category === category) {
            return 1;
        }
        return 0;
    });

    return (
        <View style={[styles.background, { backgroundColor: colors.background }]}>
            <Navbar position='relative' title={t("menu-list.blog")} isLogo={false} />
            <View style={styles.container}>
                <ScrollView horizontal={true} style={styles.filters}>
                    <TouchableOpacity onPress={() => setCategory("Пожары")} style={category !== 'Пожары' && { opacity: 0.5 }} >
                        <Text style={[styles.filter, { color: colors.text }]}>{t("blog-screen.fire")}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setCategory("Наводнения")} style={category !== 'Наводнения' && { opacity: 0.5 }} >
                        <Text style={[styles.filter, { marginLeft: 12, color: colors.text }]}>{t("blog-screen.waterfall")}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setCategory("Землетрясения")} style={category !== 'Землетрясения' && { opacity: 0.5 }} >
                        <Text style={[styles.filter, { marginLeft: 12, color: colors.text }]}>{t("blog-screen.earthshaker")}</Text>
                    </TouchableOpacity>
                </ScrollView>
                <ScrollView showsVerticalScrollIndicator={false} style={{ borderWidth: 0 }}>
                    {sortedBlogs.map((item, index) => (
                        <BlogCard key={index} data={item} />
                    ))}
                    <View style={{ marginBottom: 100 }} />
                </ScrollView>
            </View>

            <FilterModal filter={filter} setFilter={setFilter} closeModal={() => setIsOpenFilter(false)} modalVisible={isOpenFilter} />
        </View>
    )
};

export default BlogListScreen;
