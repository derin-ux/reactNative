import { Text, StyleSheet, View } from 'react-native'

function Home() {
  return (
      <View style={styles.container}>
        <Text style={styles.textSize}> Man United 0 - 4 Liverpool </Text>
      </View>
    )
  }

export default Home

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
    textSize:{
        fontSize: 30,
        fontWeight: 'bold'
    }
})
