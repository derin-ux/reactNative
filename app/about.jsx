import { Text, StyleSheet, View, Image } from 'react-native'
import {Link} from 'expo-router'
import Accessory from '../assets/menaccesory1.jpg'

function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.textSize}>About Us</Text>
      <Text style={styles.text}>Man United are 19th in the league and UCL table</Text>
      <Image
        source={Accessory}
        style={styles.image}
      />
        <Link href="/">
            <Text style={styles.link}>Home</Text>
        </Link>

    </View>
  )
}

export default About

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    backgroundColor: 'lightgrey'
  },
  textSize: {
    fontSize: 30,
    fontWeight: 'bold'
  },
  text: {
    fontSize: 15,
    fontWeight: 'medium',
    textAlign: 'center',
    marginTop: 10,
  },
  link: {
    fontSize: 15,
    fontWeight: 'light',
    textDecorationLine: 'underline',
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 4,
  }

})
