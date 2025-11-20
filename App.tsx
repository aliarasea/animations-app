import { StatusBar } from 'expo-status-bar'
import { StyleSheet, View } from 'react-native'
import { ExampleAnimationList } from 'src/components/ExampleAnimationList'

export default function App() {
  return (
    <View style={styles.container}>
      <ExampleAnimationList />
      <StatusBar style="auto" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  }
})
