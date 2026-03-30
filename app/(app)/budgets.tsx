import { Text } from 'react-native'
import { ScreenWrapper } from '@/components/ScreenWrapper'

export default function BudgetsScreen() {
  return (
    <ScreenWrapper>
      <Text className="text-white text-xl font-semibold text-center mt-10">Budgets</Text>
      <Text className="text-white/40 text-sm text-center mt-1">Coming in Plan 2</Text>
    </ScreenWrapper>
  )
}
