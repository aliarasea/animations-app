import LottieView from 'lottie-react-native'
import { FlatList, StyleSheet } from 'react-native'

import PinballAnimation from '../../assets/animations/Pinball.lottie'

const confettiAnimation = require('../../assets/animations/Confetti.json')
const coolAnimation = require('../../assets/animations/Cool.json')
const starAnimation = require('../../assets/animations/Star.json')
const wowAnimation = require('../../assets/animations/Wow.json')
const xoxoAnimation = require('../../assets/animations/Valentine-xox.json')

const styles = StyleSheet.create({
  container: { width: 'auto', flex: 1 },
  lottie: { width: 200, height: 200 }
})

const animations: Array<{ name: string; animation: string }> = [
  { name: 'cool', animation: coolAnimation },
  { name: 'wow', animation: wowAnimation },
  { name: 'confetti', animation: confettiAnimation },
  { name: 'star', animation: starAnimation },
  { name: 'xoxo', animation: xoxoAnimation },
  { name: 'pinball', animation: PinballAnimation }
]

const Item = ({ name, animation }: { name: string; animation: string }) => {
  return (
    <LottieView
      key={name}
      source={animation}
      autoPlay
      loop
      style={styles.lottie}
      // 'cover' ensures it fills the space nicely
      resizeMode="cover"
      onAnimationFailure={error => console.log('LOTTIE ERROR:', error)}
    />
  )
}

export const ExampleAnimationList = () => {
  return (
    <FlatList
      style={styles.container}
      data={animations}
      keyExtractor={item => item.name}
      renderItem={({ item }) => <Item name={item.name} animation={item.animation} />}
    />
  )
}
