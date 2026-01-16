import { useEffect, useState } from 'react';
import AppNavigation from './src/components/ui/navigation/AppNavigation';
import { OnlineProvider } from './src/context/OnlineProvider';
import { FontLoader } from './src/helpers/FontLoader';
import i18n from './src/i18';
import LangStore from './src/store/LangStore';
import ThemeStore from './src/store/ThemeStore';
import { ThemeProvider, useTheme } from './src/themes/ThemeProvider';

const App = () => {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const { setScheme } = useTheme();

  useEffect(() => {
    const loadFontsAndLanguage = async () => {
      await FontLoader();
      setFontsLoaded(true);

      const lang = await LangStore.getLanguage();
      if (lang === 'default') {
        i18n.changeLanguage('ru');
      } else {
        i18n.changeLanguage(lang);
      }

      const scheme = await ThemeStore.getScheme();
      setScheme(scheme);
    };

    loadFontsAndLanguage();
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <OnlineProvider>
      <ThemeProvider>
        <AppNavigation />
      </ThemeProvider>
    </OnlineProvider>
  );
};

export default App;
