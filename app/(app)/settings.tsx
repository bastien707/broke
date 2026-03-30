import { Text, TouchableOpacity } from 'react-native'
import { ScreenWrapper } from '@/components/ScreenWrapper'
import { supabase } from '@/lib/supabase'

export default function SettingsScreen() {
  async function signOut() {
    await supabase.auth.signOut()
  }

  return (
    <ScreenWrapper>
      <Text className="text-white text-xl font-semibold text-center mt-10">Settings</Text>
      <TouchableOpacity
        onPress={signOut}
        className="mx-8 mt-6 py-3 bg-white/10 border border-white/20 rounded-xl items-center"
      >
        <Text className="text-white font-medium">Sign out</Text>
      </TouchableOpacity>
    </ScreenWrapper>
  )
}
