import { useEffect, useId, useRef, useState } from 'react'

// A button that opens a panel. Closes on outside click, Escape or choosing an item.
export function Popover({ label, trigger, triggerClassName, panelClassName = 'w-64', children }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const button = useRef(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onPointer = (e) => !root.current.contains(e.target) && setOpen(false)
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button ref={button} type="button" aria-label={label} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)} className={triggerClassName}>
        {trigger}
      </button>
      {open && (
        <div id={panelId} className={`absolute right-0 z-50 mt-2 max-w-[calc(100vw-2rem)] rounded-xl border border-line bg-surface p-2 shadow-xl ${panelClassName}`}>
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  )
}
