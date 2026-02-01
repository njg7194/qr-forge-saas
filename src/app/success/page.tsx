'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Sparkles, ArrowRight } from 'lucide-react'

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In production, verify the session and update user status
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [sessionId])

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
        {loading ? (
          <div className="animate-pulse">
            <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4" />
            <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto mb-2" />
            <div className="h-4 bg-gray-100 rounded w-1/2 mx-auto" />
          </div>
        ) : (
          <>
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome to Pro! 🎉
            </h1>
            
            <p className="text-gray-600 mb-6">
              Your subscription is now active. Enjoy all the Pro features!
            </p>

            <div className="bg-purple-50 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-purple-900 flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" /> What&apos;s Unlocked
              </h3>
              <ul className="mt-2 text-sm text-purple-700 space-y-1">
                <li>✓ Custom QR colors</li>
                <li>✓ High-resolution exports (up to 1024px)</li>
                <li>✓ SVG downloads</li>
                <li>✓ High error correction</li>
              </ul>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:opacity-90 transition"
            >
              Start Creating <ArrowRight className="w-4 h-4" />
            </Link>
          </>
        )}
      </div>
    </main>
  )
}
