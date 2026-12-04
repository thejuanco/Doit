import { SafeAreaProvider } from 'react-native-safe-area-context';
import Task from './views/Task';


function App() {
  //const isDarkMode = useColorScheme() === 'dark';
  return (
    <SafeAreaProvider>
      <Task/>
    </SafeAreaProvider>
  );
}

export default App;
