import React from 'react'
import { clsx } from 'clsx'

export interface LayoutCardProps extends React.HTMLAttributes<HTMLDivElement> {
  header?: React.ReactNode
  action?: React.ReactNode
  shadow?: boolean
  flush?: boolean
  contentClassName?: string
}

export const LayoutCard: React.FC<LayoutCardProps> = ({
  header,
  action,
  children,
  shadow = true,
  flush = false,
  contentClassName,
  className,
  ...rest
}) => {
  const hasHeader = header !== undefined || action !== undefined

  return (
    <div
      className={clsx(
        'rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900',
        shadow && 'shadow-sm',
        className,
      )}
      {...rest}
    >
      {hasHeader && (
        <div className="flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-700">
          {header}
          {action}
        </div>
      )}
      <div
        className={clsx(
          'p-6',
          !hasHeader && 'pt-6',
          flush && '!p-0',
          contentClassName,
        )}
      >
        {children}
      </div>
    </div>
  )
}
