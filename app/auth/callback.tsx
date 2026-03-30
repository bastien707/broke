import { useEffect } from 'react'
import { useRouter } from 'expo-router'
import { supabase } from '@/lib/supabase'
import { View, ActivityIndicator } from 'react-native'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRoute = any

export default function AuthCallback() {
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.replace('/(app)' as AnyRoute)
      } else {
        router.replace('/(auth)/login' as AnyRoute)
      }
    })
  }, [])

  return (
    <View className="flex-1 bg-background items-center justify-center">
      <ActivityIndicator color="white" />
    </View>
  )
}
