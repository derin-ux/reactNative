import { Text, StyleSheet, View } from 'react-native'
import {Link} from 'expo-router'

function Home() {
  return (
      <View style={styles.container}>
        <Text style={styles.textSize}> Man United 0 - 4 Liverpool </Text>
        <Text style={styles.textSize}> NewCastle 2 - 1 Man United </Text>
        <Link href="/about">
          <Text style={styles.link}>About Us</Text>
        </Link>
      </View>
    )
  }

export default Home

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        backgroundColor: 'lightgrey',
    },
    textSize:{
        fontSize: 30,
        fontWeight: 'bold'
    },
    link: {
        fontSize: 15,
        fontWeight: 'light',
        textDecorationLine: 'underline',
        marginTop: 30
    }
})
