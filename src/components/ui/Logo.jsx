import { cn } from '../../utils/cn'

export function Logo({ compact = false, className }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight', className)}>
      <img src="/favicon.svg" alt={compact ? 'SpendWise' : ''} className="size-8" />
      <span className={compact ? 'hidden lg:inline' : 'max-[400px]:sr-only'}>SpendWise</span>
    </span>
  )
}
