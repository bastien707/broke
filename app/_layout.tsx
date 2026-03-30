import '../global.css'
import { useEffect, useState } from 'react'
import { Stack, useRouter, useSegments } from 'expo-router'
import { Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { View } from 'react-native'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRoute = any

export default function RootLayout() {
  const [session, setSession] = useState<Session | null | undefined>(undefined)
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session === undefined) return // still loading

    const inAuthGroup = (segments[0] as string) === '(auth)'
    const inAppGroup = (segments[0] as string) === '(app)'

    if (!session && !inAuthGroup) {
      router.replace('/(auth)/login' as AnyRoute)
    } else if (session && !inAppGroup) {
      router.replace('/(app)' as AnyRoute)
    }
  }, [session, segments])

  if (session === undefined) {
    return <View className="flex-1 bg-background" />
  }

  return <Stack screenOptions={{ headerShown: false }} />
}
