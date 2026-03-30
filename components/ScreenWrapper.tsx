import { LinearGradient } from 'expo-linear-gradient'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native'

interface ScreenWrapperProps {
  children: React.ReactNode
}

export function ScreenWrapper({ children }: ScreenWrapperProps) {
  return (
    <LinearGradient
      colors={['#0a0a0f', '#0f0a1a', '#0a0a0f']}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe} edges={['top']}>
        {children}
      </SafeAreaView>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
})
