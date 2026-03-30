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
