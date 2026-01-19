'use client'

import { useSyncExternalStore, ReactNode } from 'react'

interface StoreProviderProps {
  children: ReactNode
}

const emptySubscribe = () => () => {}

export function StoreProvider({ children }: StoreProviderProps) {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  if (!isHydrated) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-background'>
        <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-primary'></div>
      </div>
    )
  }

  return <>{children}</>
}
