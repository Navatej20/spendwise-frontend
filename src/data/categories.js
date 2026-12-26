import { Banknote, BookOpen, Bus, Car, Clapperboard, Coffee, Dumbbell, Gift, GraduationCap, HeartPulse, House, Laptop, PiggyBank, Plane, ReceiptText, Shapes, ShoppingBag, Smartphone, Utensils } from 'lucide-react'

export const icons = {
  house: House, food: Utensils, bus: Bus, receipt: ReceiptText, bag: ShoppingBag, study: GraduationCap,
  film: Clapperboard, health: HeartPulse, cash: Banknote, laptop: Laptop, shapes: Shapes, car: Car,
  coffee: Coffee, gym: Dumbbell, gift: Gift, book: BookOpen, travel: Plane, phone: Smartphone, savings: PiggyBank,
}

// Palette slots; their values live in index.css.
export const colors = [1, 2, 3, 4, 5, 6, 7, 8]

const make = (id, name, type, icon, color) => ({ id, name, type, icon, color })

export const defaultCategories = [
  make('rent', 'Rent', 'expense', 'house', 1),
  make('food', 'Food', 'expense', 'food', 2),
  make('transport', 'Transport', 'expense', 'bus', 3),
  make('bills', 'Bills', 'expense', 'receipt', 4),
  make('shopping', 'Shopping', 'expense', 'bag', 5),
  make('education', 'Education', 'expense', 'study', 6),
  make('entertainment', 'Entertainment', 'expense', 'film', 7),
  make('health', 'Health', 'expense', 'health', 8),
  make('other', 'Other', 'expense', 'shapes', 7),
  make('salary', 'Salary', 'income', 'cash', 6),
  make('freelance', 'Freelance', 'income', 'laptop', 3),
  make('other-income', 'Other income', 'income', 'shapes', 1),
]

// Deleted categories hand their transactions to these.
export const fallbackFor = { expense: 'other', income: 'other-income' }
export const isFallback = (id) => Object.values(fallbackFor).includes(id)
