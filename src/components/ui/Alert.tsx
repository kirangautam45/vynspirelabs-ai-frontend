'use client'

import { forwardRef, HTMLAttributes } from 'react'
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'error'
  onDismiss?: () => void
}

const icons = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
}

const variants = {
  info: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-800',
  success:
    'bg-green-50 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800',
  warning:
    'bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-950 dark:text-yellow-200 dark:border-yellow-800',
  error:
    'bg-red-50 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-200 dark:border-red-800',
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = 'info', children, onDismiss, ...props }, ref) => {
    const Icon = icons[variant]

    return (
      <div
        ref={ref}
        role='alert'
        className={cn(
          'relative flex items-start gap-3 rounded-lg border p-4',
          variants[variant],
          className,
        )}
        {...props}
      >
        <Icon className='h-5 w-5 shrink-0' />
        <div className='flex-1'>{children}</div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className='shrink-0 opacity-70 hover:opacity-100'
            aria-label='Dismiss alert'
          >
            <X className='h-4 w-4' />
          </button>
        )}
      </div>
    )
  },
)

Alert.displayName = 'Alert'
