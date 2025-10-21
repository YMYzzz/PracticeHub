import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean
  onChange?: (checked: boolean) => void
}

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(({ className, checked, defaultChecked, onChange, disabled, ...props }, ref) => {
  const [isOn, setIsOn] = React.useState(Boolean(defaultChecked))
  const controlled = typeof checked === 'boolean'
  const value = controlled ? !!checked : isOn

  const toggle = () => {
    if (disabled) return
    const next = !value
    if (!controlled) setIsOn(next)
    onChange?.(next)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      disabled={disabled}
      onClick={toggle}
      ref={ref}
      className={cn(
        'inline-flex h-5 w-9 items-center rounded-full border border-input bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
        value ? 'bg-primary' : 'bg-muted',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'ml-0.5 inline-block h-4 w-4 transform rounded-full bg-background shadow transition-transform',
          value ? 'translate-x-4' : 'translate-x-0',
        )}
      />
    </button>
  )
})
Switch.displayName = 'Switch'

export { Switch }
