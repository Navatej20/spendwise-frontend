import { cn } from '../../utils/cn'

export function Card({ title, className, children }) {
  return (
    <section className={cn('min-w-0 rounded-2xl border border-line bg-surface p-4 wrap-anywhere sm:p-5', className)}>
      {title && <h2 className="mb-4 text-base font-bold">{title}</h2>}
      {children}
    </section>
  )
}
