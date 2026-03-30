import { Text } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function TransactionsScreen() {
  return (
    <LinearGradient colors={['#0a0a0f', '#0f0a1a', '#0a0a0f']} style={{ flex: 1 }}>
      <SafeAreaView className="flex-1 items-center justify-center" edges={['top']}>
        <Text className="text-white text-xl font-semibold">Transactions</Text>
        <Text className="text-white/40 text-sm mt-1">Coming in Plan 2</Text>
      </SafeAreaView>
    </LinearGradient>
  )
}
