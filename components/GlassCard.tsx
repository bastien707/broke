import { BlurView } from 'expo-blur'
import { View, StyleSheet, ViewStyle } from 'react-native'

interface GlassCardProps {
  children: React.ReactNode
  style?: ViewStyle
  padding?: number
}

export function GlassCard({ children, style, padding = 16 }: GlassCardProps) {
  return (
    <BlurView intensity={20} tint="dark" style={[styles.blur, style]}>
      <View style={[styles.overlay, { padding }]}>
        {children}
      </View>
    </BlurView>
  )
}

const styles = StyleSheet.create({
  blur: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  overlay: {
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
})
