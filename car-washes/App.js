import { Component } from 'react';
import { FontLoader } from './src/helpers/FontLoader';
import AppNavigationContainer from './src/components/ux/navigation/AppNavigationContainer';
import { RouteProvider } from './src/context/RouteContext';
import { ThemeProvider } from './src/theme/ThemeProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import LocationInitializer from './src/helpers/LocationInitializer';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fontsLoaded: false
    }
  }

  async componentDidMount() {
    await FontLoader();
    this.setState({ fontsLoaded: true });
  }

  render() {
    if (this.state.fontsLoaded) {
      return (
        <SafeAreaProvider>          
        <ThemeProvider>
          <RouteProvider>
            <LocationInitializer/>
            <AppNavigationContainer />
          </RouteProvider>
        </ThemeProvider>
        </SafeAreaProvider>
      )
    } else {
      return null
    }
  }
};

export default App;