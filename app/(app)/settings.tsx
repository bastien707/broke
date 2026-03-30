import { Text, TouchableOpacity } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { SafeAreaView } from 'react-native-safe-area-context'
import { supabase } from '@/lib/supabase'

export default function SettingsScreen() {
  async function signOut() {
    await supabase.auth.signOut()
  }

  return (
    <LinearGradient colors={['#0a0a0f', '#0f0a1a', '#0a0a0f']} style={{ flex: 1 }}>
      <SafeAreaView className="flex-1 items-center justify-center" edges={['top']}>
        <Text className="text-white text-xl font-semibold">Settings</Text>
        <TouchableOpacity
          onPress={signOut}
          className="mt-6 px-6 py-3 bg-white/10 border border-white/20 rounded-xl"
        >
          <Text className="text-white font-medium">Sign out</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  )
}
