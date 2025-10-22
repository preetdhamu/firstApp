import React from 'react';
import {
  View, Text,
  StyleSheet,
  Button,
  Alert
  
} from 'react-native';


import { SafeAreaView } from 'react-native-safe-area-context';


const alert = (msg: string) => {
  Alert.alert('Alert', msg);
}



function App() {
  return (
    <SafeAreaView style={styles.safeAreaSheet}>
      <View>
        <Text> Hello  </Text>
        <Text> Hello  </Text>
        <Text> Hello  </Text>
         <Button title='CLick Me' onPress={() => { alert('Button Clicked') }} />
        <Text> Hello  </Text>
        <Text> Hello  </Text>
        <Text> Hello  </Text>
      </View>
      <View style={styles.anoterViewSheet}>
        <Text> Hello World  </Text>

      </View>
    </SafeAreaView>

  )
}



const styles = 
StyleSheet.create({
  safeAreaSheet: {
    flex: 1, backgroundColor: 'red'
  },
  anoterViewSheet:
    { flex: 1, backgroundColor: 'green' },

})

export default App;

