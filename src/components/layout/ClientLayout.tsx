'use client'

import { useState, useEffect } from 'react'
import { Preloader } from './Preloader'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

interface ClientLayoutProps {
  children: React.ReactNode
}

export function ClientLayout({ children }: ClientLayoutProps) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const hasSeenPreloader = sessionStorage.getItem('hasSeenPreloader')
    if (hasSeenPreloader) {
      setIsLoading(false)
    }
  }, [])

  const handlePreloaderComplete = () => {
    sessionStorage.setItem('hasSeenPreloader', 'true')
    setIsLoading(false)
  }

  if (isLoading) {
    return <Preloader onComplete={handlePreloaderComplete} />
  }

  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
