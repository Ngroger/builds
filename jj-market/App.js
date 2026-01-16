import { Component } from "react";
import AppNavigationContainer from "./src/components/ux/navigation/AppNavigation";
import { FontLoader } from "./src/helpers/FontLoader";
import { MessagesProvider } from "./src/context/MessagesContext";
import { SafeAreaProvider } from "react-native-safe-area-context";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      fontsLoaded: false
    }
  };

  async componentDidMount() {
    await FontLoader();
    this.setState({ fontsLoaded: true });
    console.log("fontLoaded");
  };

  render() {
    if (this.state.fontsLoaded) {
      return (
        <SafeAreaProvider>
          <MessagesProvider>
            <AppNavigationContainer />
          </MessagesProvider>
        </SafeAreaProvider>
      )
    } else {
      return null;
    }
  }
};

export default App;