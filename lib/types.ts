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
