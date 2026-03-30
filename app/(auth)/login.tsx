import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import { useState } from 'react'
import * as WebBrowser from 'expo-web-browser'
import * as Linking from 'expo-linking'
import { supabase } from '@/lib/supabase'
import { LinearGradient } from 'expo-linear-gradient'

WebBrowser.maybeCompleteAuthSession()

export default function LoginScreen() {
  const [loading, setLoading] = useState(false)

  async function signInWithGoogle() {
    setLoading(true)
    try {
      const redirectUrl = Linking.createURL('/auth/callback')
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          skipBrowserRedirect: true,
        },
      })
      if (error) throw error
      if (!data.url) throw new Error('No OAuth URL returned')

      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl)
      if (result.type === 'success' && result.url) {
        const url = new URL(result.url)
        const code = url.searchParams.get('code')
        if (code) {
          await supabase.auth.exchangeCodeForSession(result.url)
        }
      }
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <LinearGradient
      colors={['#0a0a0f', '#0f0a1a', '#0a0a0f']}
      style={{ flex: 1 }}
    >
      <View className="flex-1 items-center justify-center px-8">
        <Text className="text-white text-4xl font-bold mb-2">broke</Text>
        <Text className="text-white/40 text-base mb-16">your money, honestly</Text>

        <TouchableOpacity
          onPress={signInWithGoogle}
          disabled={loading}
          className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 items-center"
          activeOpacity={0.7}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-semibold text-base">
              Continue with Google
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </LinearGradient>
  )
}
