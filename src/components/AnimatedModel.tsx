import { StyleSheet, Text, Animated } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { Theme } from '../utils/theme'
import { useToast } from '../store/useToast'

const TOAST_HEIGHT = Theme.scale(100)

const AnimatedModal = () => {
  const translateY = useRef(new Animated.Value(-TOAST_HEIGHT)).current
  const { visible, hide, config } = useToast()

  const animateIn = () => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start()
  }

  const animateOut = () => {
    Animated.timing(translateY, {
      toValue: -TOAST_HEIGHT,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      hide() // 👈 hide AFTER animation completes
    })
  }

  // Show animation
  useEffect(() => {
    if (visible) {
      animateIn()
    }
  }, [visible])

  // Auto hide with animation
  useEffect(() => {
    if (!visible) return

    const timer = setTimeout(() => {
      animateOut()
    }, 2000)

    return () => clearTimeout(timer)
  }, [visible])

  if (!visible) return null

  return (
    <Animated.View
      style={[
        styles.container,
        config.style === 'success' ? styles.success : styles.error,
        { transform: [{ translateY }] },
      ]}
    >
      <Text style={styles.title}>{config.message}</Text>
    </Animated.View>
  )
}

export default AnimatedModal

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    height: Theme.scale(100),
    width: '100%',
    top: 0,
   
    justifyContent: 'flex-end',
    alignItems: 'center',
    zIndex: 100,
    paddingBottom: Theme.scale(10)
  },
  title: {
    color: '#fff',
    fontSize: Theme.scale(18),
    fontWeight: '600',
  },
  success:{
    backgroundColor:'#18392b'
  },
  error:{
     backgroundColor:Theme.colors.delete,
  }
})
