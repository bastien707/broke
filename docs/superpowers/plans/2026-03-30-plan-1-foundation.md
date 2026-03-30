# Broke Native — Plan 1: Foundation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bootstrap a working Expo iOS app with NativeWind styling, Supabase auth (Google OAuth), and a tab navigation shell with placeholder screens.

**Architecture:** Expo managed workflow with Expo Router for file-based navigation. NativeWind v4 for Tailwind-based styling with custom `expo-blur` / `expo-linear-gradient` components for the dark glass aesthetic. Supabase JS client with AsyncStorage session persistence.

**Tech Stack:** Expo SDK 52, Expo Router, NativeWind v4, Tailwind CSS, `@supabase/supabase-js`, `expo-blur`, `expo-linear-gradient`, `expo-haptics`, `expo-web-browser`, `react-native-safe-area-context`

---

## File Structure

```
broke-expo/
├── app/
│   ├── _layout.tsx              # Root layout — session guard, imports global.css
│   ├── (auth)/
│   │   ├── _layout.tsx          # Auth stack (no tab bar)
│   │   └── login.tsx            # Login screen with Google OAuth button
│   └── (app)/
│       ├── _layout.tsx          # Tab navigator with blurred tab bar
│       ├── index.tsx            # Home placeholder
│       ├── transactions.tsx     # Transactions placeholder
│       ├── budgets.tsx          # Budgets placeholder
│       └── settings.tsx         # Settings placeholder
├── components/
│   ├── GlassCard.tsx            # Frosted glass card (expo-blur + overlay)
│   └── ScreenWrapper.tsx        # LinearGradient + SafeAreaView wrapper
├── lib/
│   ├── supabase.ts              # Supabase client (AsyncStorage, env vars)
│   └── types.ts                 # Shared TypeScript types matching DB schema
├── global.css                   # NativeWind base CSS
├── nativewind-env.d.ts          # NativeWind TS reference
├── tailwind.config.js           # NativeWind preset + content paths
├── babel.config.js              # Expo + NativeWind babel preset
├── metro.config.js              # Metro + withNativeWind
├── app.json                     # Expo config with scheme + expo-router plugin
└── .env.local                   # EXPO_PUBLIC_SUPABASE_URL + ANON_KEY (gitignored)
```

---

## Task 1: Initialize Expo project

**Files:**
- Create: `package.json`, `app.json`, `tsconfig.json`, `babel.config.js` (via create-expo-app)

- [ ] **Step 1: Verify the repo is empty (only .git)**

```bash
ls -la
```
Expected: only `.git/` directory.

- [ ] **Step 2: Initialize Expo project with blank TypeScript template**

```bash
npx create-expo-app@latest . --template blank-typescript
```

Expected: installs dependencies, creates `package.json`, `app.json`, `App.tsx`, `tsconfig.json`, `babel.config.js`.

- [ ] **Step 3: Delete the default App.tsx (we'll use Expo Router)**

```bash
rm App.tsx
```

- [ ] **Step 4: Install Expo Router and required peer dependencies**

```bash
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
```

- [ ] **Step 5: Set `main` entry point to expo-router in `package.json`**

Open `package.json` and change the `"main"` field:
```json
{
  "main": "expo-router/entry"
}
```

- [ ] **Step 6: Update `app.json` with scheme and expo-router plugin**

Replace the contents of `app.json` with:
```json
{
  "expo": {
    "name": "Broke",
    "slug": "broke",
    "version": "1.0.0",
    "orientation": "portrait",
    "scheme": "broke",
    "userInterfaceStyle": "dark",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#0a0a0f"
    },
    "ios": {
      "supportsTablet": false,
      "bundleIdentifier": "com.bastien707.broke"
    },
    "plugins": [
      "expo-router"
    ],
    "experiments": {
      "typedRoutes": true
    }
  }
}
```

- [ ] **Step 7: Update `tsconfig.json` to include path alias and Expo Router types**

Replace `tsconfig.json` with:
```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "**/*.ts",
    "**/*.tsx",
    ".expo/types/**/*.d.ts",
    "expo-env.d.ts"
  ]
}
```

- [ ] **Step 8: Create a minimal `app/_layout.tsx` to verify Expo Router works**

```bash
mkdir -p app
```

Create `app/_layout.tsx`:
```tsx
import { Stack } from 'expo-router'

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />
}
```

Create `app/index.tsx`:
```tsx
import { View, Text } from 'react-native'

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0a0a0f' }}>
      <Text style={{ color: 'white' }}>Broke</Text>
    </View>
  )
}
```

- [ ] **Step 9: Start the dev server and verify it runs**

```bash
npx expo start
```

Expected: QR code appears, no errors. Press `i` to open iOS Simulator. Should see "Broke" on dark background.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: initialize Expo project with Router"
```

---

## Task 2: Configure NativeWind v4

**Files:**
- Create: `global.css`, `nativewind-env.d.ts`, `tailwind.config.js`, `metro.config.js`
- Modify: `babel.config.js`, `app/_layout.tsx`

- [ ] **Step 1: Install NativeWind v4 and Tailwind CSS**

```bash
npm install nativewind@^4.0.0 tailwindcss
```

- [ ] **Step 2: Create `tailwind.config.js`**

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        surface: 'rgba(255,255,255,0.07)',
        border: 'rgba(255,255,255,0.1)',
        muted: 'rgba(255,255,255,0.4)',
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 3: Create `global.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 4: Create `nativewind-env.d.ts`**

```ts
/// <reference types="nativewind/types" />
```

- [ ] **Step 5: Update `babel.config.js`**

```js
module.exports = function (api) {
  api.cache(true)
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
  }
}
```

- [ ] **Step 6: Create `metro.config.js`**

```js
const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')

const config = getDefaultConfig(__dirname)
module.exports = withNativeWind(config, { input: './global.css' })
```

- [ ] **Step 7: Import `global.css` in root layout**

Update `app/_layout.tsx`:
```tsx
import '../global.css'
import { Stack } from 'expo-router'

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />
}
```

- [ ] **Step 8: Verify NativeWind works — update `app/index.tsx` to use className**

```tsx
import { View, Text } from 'react-native'

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-white text-2xl font-bold">Broke</Text>
    </View>
  )
}
```

- [ ] **Step 9: Run and verify — text should be white, background dark**

```bash
npx expo start
```

Expected: "Broke" in white bold on `#0a0a0f` background. No TypeScript or Metro errors.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: configure NativeWind v4 with dark theme tokens"
```

---

## Task 3: Supabase client + shared types

**Files:**
- Create: `lib/supabase.ts`, `lib/types.ts`, `.env.local`

- [ ] **Step 1: Install Supabase and required dependencies**

```bash
npx expo install @supabase/supabase-js @react-native-async-storage/async-storage react-native-url-polyfill
```

- [ ] **Step 2: Create `.env.local` with your Supabase credentials**

```bash
touch .env.local
```

Add to `.env.local` (use the same values as the old Next.js project):
```
EXPO_PUBLIC_SUPABASE_URL=https://dacvoculuoiaiswynhie.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

- [ ] **Step 3: Add `.env.local` to `.gitignore`**

Create `.gitignore`:
```
node_modules/
.expo/
dist/
npm-debug.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision
*.orig.*
web-build/
.env.local
```

- [ ] **Step 4: Create `lib/types.ts`**

```ts
export type TransactionType = 'income' | 'expense'
export type TransactionSource = 'manual' | 'shortcut'

export interface Category {
  id: string
  user_id: string
  name: string
  color: string
  is_default: boolean
  created_at: string
}

export interface Transaction {
  id: string
  user_id: string
  category_id: string | null
  type: TransactionType
  amount: number
  date: string
  note: string | null
  source: TransactionSource
  created_at: string
}

export interface Budget {
  id: string
  user_id: string
  category_id: string
  month: string
  amount: number
}

export interface TransactionWithCategory extends Transaction {
  category: Pick<Category, 'name' | 'color'> | null
}
```

- [ ] **Step 5: Create `lib/supabase.ts`**

```ts
import 'react-native-url-polyfill/auto'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})
```

- [ ] **Step 6: Write a test to verify the client is configured correctly**

```bash
mkdir -p __tests__/lib
```

Create `__tests__/lib/supabase.test.ts`:
```ts
import { supabase } from '@/lib/supabase'

describe('supabase client', () => {
  it('is defined', () => {
    expect(supabase).toBeDefined()
  })

  it('has auth methods', () => {
    expect(typeof supabase.auth.getSession).toBe('function')
    expect(typeof supabase.auth.signInWithOAuth).toBe('function')
    expect(typeof supabase.auth.signOut).toBe('function')
  })
})
```

- [ ] **Step 7: Configure Jest for Expo**

Check if `jest` config exists in `package.json`. It should have been added by `create-expo-app`. If missing, add:
```json
{
  "jest": {
    "preset": "jest-expo",
    "setupFilesAfterFramework": ["@testing-library/react-native/extend-expect"],
    "moduleNameMapper": {
      "^@/(.*)$": "<rootDir>/$1"
    },
    "transformIgnorePatterns": [
      "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|nativewind)"
    ]
  }
}
```

Also install test deps:
```bash
npm install --save-dev jest-expo @testing-library/react-native
```

- [ ] **Step 8: Run the test to verify it fails (env vars not set in test env)**

```bash
npx jest __tests__/lib/supabase.test.ts
```

Expected: FAIL — `supabaseUrl` is undefined.

- [ ] **Step 9: Add env var mock to jest setup**

Create `jest.setup.ts`:
```ts
process.env.EXPO_PUBLIC_SUPABASE_URL = 'https://test.supabase.co'
process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY = 'test-anon-key'
```

Update `package.json` jest config to include setup file:
```json
{
  "jest": {
    "preset": "jest-expo",
    "setupFiles": ["./jest.setup.ts"],
    "moduleNameMapper": {
      "^@/(.*)$": "<rootDir>/$1"
    },
    "transformIgnorePatterns": [
      "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|nativewind)"
    ]
  }
}
```

- [ ] **Step 10: Run test again — should pass**

```bash
npx jest __tests__/lib/supabase.test.ts
```

Expected: PASS — 2 tests passing.

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: add Supabase client, shared types, and test setup"
```

---

## Task 4: Google OAuth auth flow

**Files:**
- Create: `app/(auth)/_layout.tsx`, `app/(auth)/login.tsx`
- Modify: `app/_layout.tsx`

- [ ] **Step 1: Install OAuth dependencies**

```bash
npx expo install expo-web-browser expo-auth-session
```

- [ ] **Step 2: Create `app/(auth)/_layout.tsx`**

```tsx
import { Stack } from 'expo-router'

export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />
}
```

- [ ] **Step 3: Create `app/(auth)/login.tsx`**

```tsx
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
```

- [ ] **Step 4: Create the OAuth callback route**

```bash
mkdir -p app/auth
```

Create `app/auth/callback.tsx`:
```tsx
import { useEffect } from 'react'
import { useRouter } from 'expo-router'
import { supabase } from '@/lib/supabase'
import { View, ActivityIndicator } from 'react-native'

export default function AuthCallback() {
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.replace('/(app)')
      } else {
        router.replace('/(auth)/login')
      }
    })
  }, [])

  return (
    <View className="flex-1 bg-background items-center justify-center">
      <ActivityIndicator color="white" />
    </View>
  )
}
```

- [ ] **Step 5: Update root layout with session guard**

Replace `app/_layout.tsx`:
```tsx
import '../global.css'
import { useEffect, useState } from 'react'
import { Stack, useRouter, useSegments } from 'expo-router'
import { Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { View } from 'react-native'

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

    const inAuthGroup = segments[0] === '(auth)'
    const inAppGroup = segments[0] === '(app)'

    if (!session && !inAuthGroup) {
      router.replace('/(auth)/login')
    } else if (session && !inAppGroup) {
      router.replace('/(app)')
    }
  }, [session, segments])

  if (session === undefined) {
    return <View className="flex-1 bg-background" />
  }

  return <Stack screenOptions={{ headerShown: false }} />
}
```

- [ ] **Step 6: Add the Supabase redirect URL to your Supabase project**

In Supabase dashboard → Authentication → URL Configuration → Redirect URLs, add:
```
broke://auth/callback
```

- [ ] **Step 7: Start the app and test the login flow on simulator**

```bash
npx expo start
```

Expected:
- App opens to login screen with dark gradient background
- Tapping "Continue with Google" opens an in-app browser
- After Google login, app navigates to the home screen (which still shows "Broke" placeholder)
- Killing and reopening the app should stay logged in (session persisted)

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add Google OAuth login flow with session guard"
```

---

## Task 5: Tab navigation shell

**Files:**
- Create: `app/(app)/_layout.tsx`, `app/(app)/index.tsx`, `app/(app)/transactions.tsx`, `app/(app)/budgets.tsx`, `app/(app)/settings.tsx`

- [ ] **Step 1: Install expo-blur and vector icons**

```bash
npx expo install expo-blur @expo/vector-icons expo-linear-gradient expo-haptics
```

- [ ] **Step 2: Create `app/(app)/_layout.tsx` with blurred tab bar**

```tsx
import { Tabs } from 'expo-router'
import { BlurView } from 'expo-blur'
import { StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

type IoniconsName = React.ComponentProps<typeof Ionicons>['name']

function TabIcon({ name, focused }: { name: IoniconsName; focused: boolean }) {
  return (
    <Ionicons
      name={name}
      size={24}
      color={focused ? '#ffffff' : 'rgba(255,255,255,0.35)'}
    />
  )
}

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => (
          <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />
        ),
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: 'rgba(255,255,255,0.35)',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon name={focused ? 'home' : 'home-outline'} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: 'Transactions',
          tabBarIcon: ({ focused }) => <TabIcon name={focused ? 'list' : 'list-outline'} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="budgets"
        options={{
          title: 'Budgets',
          tabBarIcon: ({ focused }) => <TabIcon name={focused ? 'pie-chart' : 'pie-chart-outline'} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused }) => <TabIcon name={focused ? 'person' : 'person-outline'} focused={focused} />,
        }}
      />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    backgroundColor: 'transparent',
    borderTopWidth: 0,
    elevation: 0,
  },
})
```

- [ ] **Step 3: Create placeholder `app/(app)/index.tsx`**

```tsx
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'

export default function HomeScreen() {
  return (
    <LinearGradient colors={['#0a0a0f', '#0f0a1a', '#0a0a0f']} style={{ flex: 1 }}>
      <SafeAreaView className="flex-1 items-center justify-center" edges={['top']}>
        <Text className="text-white text-xl font-semibold">Home</Text>
        <Text className="text-white/40 text-sm mt-1">Coming in Plan 2</Text>
      </SafeAreaView>
    </LinearGradient>
  )
}
```

- [ ] **Step 4: Create placeholder `app/(app)/transactions.tsx`**

```tsx
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'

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
```

- [ ] **Step 5: Create placeholder `app/(app)/budgets.tsx`**

```tsx
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'

export default function BudgetsScreen() {
  return (
    <LinearGradient colors={['#0a0a0f', '#0f0a1a', '#0a0a0f']} style={{ flex: 1 }}>
      <SafeAreaView className="flex-1 items-center justify-center" edges={['top']}>
        <Text className="text-white text-xl font-semibold">Budgets</Text>
        <Text className="text-white/40 text-sm mt-1">Coming in Plan 2</Text>
      </SafeAreaView>
    </LinearGradient>
  )
}
```

- [ ] **Step 6: Create placeholder `app/(app)/settings.tsx`**

```tsx
import { View, Text, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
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
```

- [ ] **Step 7: Run the app and verify all 4 tabs work**

```bash
npx expo start
```

Expected:
- 4 tabs at the bottom with blurred background
- Tapping each tab navigates to the correct placeholder screen
- Sign out on Settings tab logs out and returns to login screen

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add tab navigation shell with blurred tab bar and placeholder screens"
```

---

## Task 6: Base UI components

**Files:**
- Create: `components/GlassCard.tsx`, `components/ScreenWrapper.tsx`

- [ ] **Step 1: Write tests for GlassCard**

```bash
mkdir -p __tests__/components
```

Create `__tests__/components/GlassCard.test.tsx`:
```tsx
import React from 'react'
import { render, screen } from '@testing-library/react-native'
import { Text } from 'react-native'
import { GlassCard } from '@/components/GlassCard'

jest.mock('expo-blur', () => ({
  BlurView: ({ children, ...props }: any) => {
    const { View } = require('react-native')
    return <View {...props}>{children}</View>
  },
}))

describe('GlassCard', () => {
  it('renders children', () => {
    render(
      <GlassCard>
        <Text>Hello</Text>
      </GlassCard>
    )
    expect(screen.getByText('Hello')).toBeTruthy()
  })
})
```

- [ ] **Step 2: Run test — verify it fails**

```bash
npx jest __tests__/components/GlassCard.test.tsx
```

Expected: FAIL — `Cannot find module '@/components/GlassCard'`

- [ ] **Step 3: Create `components/GlassCard.tsx`**

```tsx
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
```

- [ ] **Step 4: Run test — verify it passes**

```bash
npx jest __tests__/components/GlassCard.test.tsx
```

Expected: PASS — 1 test passing.

- [ ] **Step 5: Write tests for ScreenWrapper**

Create `__tests__/components/ScreenWrapper.test.tsx`:
```tsx
import React from 'react'
import { render, screen } from '@testing-library/react-native'
import { Text } from 'react-native'
import { ScreenWrapper } from '@/components/ScreenWrapper'

jest.mock('expo-linear-gradient', () => ({
  LinearGradient: ({ children, ...props }: any) => {
    const { View } = require('react-native')
    return <View {...props}>{children}</View>
  },
}))

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: ({ children, ...props }: any) => {
    const { View } = require('react-native')
    return <View {...props}>{children}</View>
  },
}))

describe('ScreenWrapper', () => {
  it('renders children', () => {
    render(
      <ScreenWrapper>
        <Text>Content</Text>
      </ScreenWrapper>
    )
    expect(screen.getByText('Content')).toBeTruthy()
  })
})
```

- [ ] **Step 6: Run test — verify it fails**

```bash
npx jest __tests__/components/ScreenWrapper.test.tsx
```

Expected: FAIL — `Cannot find module '@/components/ScreenWrapper'`

- [ ] **Step 7: Create `components/ScreenWrapper.tsx`**

```tsx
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
```

- [ ] **Step 8: Run all tests**

```bash
npx jest
```

Expected: All tests passing (supabase client + GlassCard + ScreenWrapper).

- [ ] **Step 9: Update placeholder screens to use ScreenWrapper**

Update `app/(app)/index.tsx`:
```tsx
import { Text } from 'react-native'
import { ScreenWrapper } from '@/components/ScreenWrapper'

export default function HomeScreen() {
  return (
    <ScreenWrapper>
      <Text className="text-white text-xl font-semibold text-center mt-10">Home</Text>
      <Text className="text-white/40 text-sm text-center mt-1">Coming in Plan 2</Text>
    </ScreenWrapper>
  )
}
```

Apply the same pattern to `transactions.tsx`, `budgets.tsx`, and `settings.tsx` — replace `LinearGradient` + `SafeAreaView` with `<ScreenWrapper>`.

For `settings.tsx`:
```tsx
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
```

- [ ] **Step 10: Run the app — verify it still works**

```bash
npx expo start
```

Expected: All 4 tabs functional, consistent gradient background via ScreenWrapper.

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: add GlassCard and ScreenWrapper base components"
```

---

## Final Check

Run all tests one last time:
```bash
npx jest
```

Expected output:
```
Test Suites: 3 passed, 3 total
Tests:       4 passed, 4 total
```

Start the app and manually verify:
- [ ] Cold launch → login screen appears
- [ ] Google OAuth flow completes → lands on Home tab
- [ ] All 4 tabs navigate correctly with blurred tab bar
- [ ] Sign out → returns to login screen
- [ ] Re-launch after sign-in → stays logged in (session persisted)
