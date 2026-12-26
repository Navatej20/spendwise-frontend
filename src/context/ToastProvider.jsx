import { CircleAlert, CircleCheck, TriangleAlert, X } from 'lucide-react'
import { useCallback, useState } from 'react'
import { newId } from '../utils/id'
import { ToastContext } from './toast-context'

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), [])

  const toast = useCallback(
    (message, type = 'success') => {
      const id = newId()
      setToasts((list) => [...list, { id, message, type }])
      setTimeout(() => dismiss(id), 4000)
    },
    [dismiss],
  )

  return (
    <ToastContext value={toast}>
      {children}
      <div aria-live="polite" className="fixed inset-x-4 bottom-20 z-50 flex flex-col items-end gap-2 md:bottom-6">
        {toasts.map(({ id, message, type }) => (
          <div key={id} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm shadow-lg">
            {type === 'error' && <CircleAlert className="size-5 text-expense" />}
            {type === 'warning' && <TriangleAlert className="size-5 text-amber-500" />}
            {type === 'success' && <CircleCheck className="size-5 text-income" />}
            <span>{message}</span>
            <button type="button" onClick={() => dismiss(id)} aria-label="Dismiss" className="text-muted hover:text-ink">
              <X className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext>
  )
}
