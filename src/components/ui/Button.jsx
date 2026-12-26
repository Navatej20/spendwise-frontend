import { cn } from '../../utils/cn'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-hover',
  secondary: 'border border-line bg-surface text-ink hover:bg-raised',
  ghost: 'text-muted hover:bg-raised hover:text-ink',
  danger: 'bg-rose-700 text-white hover:bg-rose-800',
}
const sizes = { sm: 'h-9 px-3 text-sm', md: 'h-11 px-4 text-sm', icon: 'size-10', iconSm: 'size-8 shrink-0' }

export function Button({ variant = 'primary', size = 'md', className, type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}
