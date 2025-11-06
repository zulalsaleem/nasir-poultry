'use client'

import { useEffect } from 'react'

export default function ErrorHandler() {
  useEffect(() => {
    // Suppress MetaMask connection errors
    const handleError = (event: ErrorEvent) => {
      // Check if error is from MetaMask extension
      if (
        event.error?.message?.includes('MetaMask') ||
        event.error?.message?.includes('Failed to connect') ||
        event.message?.includes('MetaMask') ||
        event.filename?.includes('chrome-extension://nkbihfbeogaeaoehlefnkodbefgpgknn') ||
        event.filename?.includes('inpage.js')
      ) {
        // Suppress the error by preventing default behavior
        event.preventDefault()
        event.stopPropagation()
        return false
      }
    }

    // Suppress unhandled promise rejections from MetaMask
    const handleRejection = (event: PromiseRejectionEvent) => {
      if (
        event.reason?.message?.includes('MetaMask') ||
        event.reason?.message?.includes('Failed to connect')
      ) {
        event.preventDefault()
      }
    }

    // Add event listeners
    window.addEventListener('error', handleError, true)
    window.addEventListener('unhandledrejection', handleRejection)

    // Cleanup
    return () => {
      window.removeEventListener('error', handleError, true)
      window.removeEventListener('unhandledrejection', handleRejection)
    }
  }, [])

  return null
}






