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
