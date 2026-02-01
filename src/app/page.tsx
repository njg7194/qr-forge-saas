'use client'

import { useState, useRef } from 'react'
import QRCode from 'qrcode'
import { Download, Zap, Palette, Image, Crown, Check, Sparkles } from 'lucide-react'

const COLORS = [
  '#000000', '#1a1a2e', '#16213e', '#0f3460', 
  '#e94560', '#7b2cbf', '#2d6a4f', '#bc6c25'
]

export default function Home() {
  const [text, setText] = useState('')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [color, setColor] = useState('#000000')
  const [bgColor, setBgColor] = useState('#ffffff')
  const [size, setSize] = useState(256)
  const [isPro, setIsPro] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [showPricing, setShowPricing] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generateQR = async () => {
    if (!text.trim()) return
    
    try {
      const url = await QRCode.toDataURL(text, {
        width: isPro ? size : 256,
        margin: 2,
        color: {
          dark: isPro ? color : '#000000',
          light: isPro ? bgColor : '#ffffff',
        },
        errorCorrectionLevel: isPro ? 'H' : 'M',
      })
      setQrDataUrl(url)
    } catch (err) {
      console.error(err)
    }
  }

  const downloadQR = (format: 'png' | 'svg') => {
    if (!qrDataUrl) return
    
    if (format === 'png') {
      const link = document.createElement('a')
      link.download = 'qrcode.png'
      link.href = qrDataUrl
      link.click()
    } else if (format === 'svg' && isPro) {
      QRCode.toString(text, { type: 'svg', width: size, color: { dark: color, light: bgColor } })
        .then(svg => {
          const blob = new Blob([svg], { type: 'image/svg+xml' })
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = 'qrcode.svg'
          link.href = url
          link.click()
          URL.revokeObjectURL(url)
        })
    }
  }

  const handleUpgrade = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/checkout', { method: 'POST' })
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-10 h-10 text-yellow-300" />
            <h1 className="text-5xl font-bold text-white">QR Forge</h1>
          </div>
          <p className="text-xl text-white/80">Generate beautiful QR codes in seconds</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="bg-white rounded-2xl p-6 shadow-2xl">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600" />
              Create Your QR Code
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Enter URL or Text
                </label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="https://yourwebsite.com"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  rows={3}
                />
              </div>

              {/* Pro Features */}
              <div className={`p-4 rounded-xl ${isPro ? 'bg-purple-50 border border-purple-200' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="flex items-center gap-2 font-medium">
                    <Palette className="w-4 h-4" />
                    Customization
                  </span>
                  {!isPro && (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full flex items-center gap-1">
                      <Crown className="w-3 h-3" /> PRO
                    </span>
                  )}
                </div>

                <div className={`space-y-3 ${!isPro && 'opacity-50 pointer-events-none'}`}>
                  <div>
                    <label className="text-sm text-gray-600">QR Color</label>
                    <div className="flex gap-2 mt-1">
                      {COLORS.map(c => (
                        <button
                          key={c}
                          onClick={() => setColor(c)}
                          className={`w-8 h-8 rounded-full border-2 ${color === c ? 'border-purple-500 scale-110' : 'border-transparent'}`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600">Background</label>
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-full h-10 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-600">Size: {size}px</label>
                    <input
                      type="range"
                      min="128"
                      max="1024"
                      step="64"
                      value={size}
                      onChange={(e) => setSize(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={generateQR}
                disabled={!text.trim()}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Generate QR Code
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-white rounded-2xl p-6 shadow-2xl">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Image className="w-5 h-5 text-purple-600" />
              Your QR Code
            </h2>

            <div className="flex flex-col items-center">
              {qrDataUrl ? (
                <>
                  <div className="p-4 bg-gray-50 rounded-xl mb-4">
                    <img src={qrDataUrl} alt="QR Code" className="max-w-full" />
                  </div>
                  
                  <div className="flex gap-3 w-full">
                    <button
                      onClick={() => downloadQR('png')}
                      className="flex-1 py-2 bg-gray-900 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition"
                    >
                      <Download className="w-4 h-4" /> PNG
                    </button>
                    <button
                      onClick={() => isPro ? downloadQR('svg') : setShowPricing(true)}
                      className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 transition ${
                        isPro 
                          ? 'bg-purple-600 text-white hover:bg-purple-700'
                          : 'bg-gray-100 text-gray-400 cursor-pointer hover:bg-gray-200'
                      }`}
                    >
                      <Download className="w-4 h-4" /> SVG
                      {!isPro && <Crown className="w-3 h-3" />}
                    </button>
                  </div>
                </>
              ) : (
                <div className="w-full h-64 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                  Your QR code will appear here
                </div>
              )}
            </div>

            {/* Upgrade Card */}
            {!isPro && (
              <div className="mt-6 p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl text-white">
                <h3 className="font-bold flex items-center gap-2">
                  <Crown className="w-5 h-5" /> Upgrade to Pro
                </h3>
                <p className="text-sm text-white/80 mt-1 mb-3">
                  Custom colors, high-res exports, SVG downloads & more
                </p>
                <button
                  onClick={handleUpgrade}
                  disabled={isLoading}
                  className="w-full py-2 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition disabled:opacity-50"
                >
                  {isLoading ? 'Loading...' : '$9/month - Start Free Trial'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { title: 'Instant Generation', desc: 'Create QR codes in milliseconds, no signup required' },
            { title: 'High Quality', desc: 'Export in PNG or SVG format for any use case' },
            { title: 'Customizable', desc: 'Pro users get custom colors, sizes, and branding options' },
          ].map((f, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-white/70">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Pricing Section */}
        <div className="mt-16" id="pricing">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Simple Pricing</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <h3 className="text-xl font-bold">Free</h3>
              <p className="text-3xl font-bold mt-2">$0 <span className="text-sm font-normal text-gray-500">/forever</span></p>
              <ul className="mt-4 space-y-2">
                {['Basic QR generation', 'PNG downloads', 'Standard size (256px)'].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Pro Plan */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 shadow-xl text-white relative overflow-hidden">
              <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                POPULAR
              </div>
              <h3 className="text-xl font-bold">Pro</h3>
              <p className="text-3xl font-bold mt-2">$9 <span className="text-sm font-normal text-white/70">/month</span></p>
              <ul className="mt-4 space-y-2">
                {[
                  'Everything in Free',
                  'Custom colors & sizes',
                  'SVG exports',
                  'Up to 1024px resolution',
                  'High error correction',
                  'Priority support',
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={handleUpgrade}
                disabled={isLoading}
                className="w-full mt-4 py-2 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition disabled:opacity-50"
              >
                {isLoading ? 'Loading...' : 'Start Free Trial'}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-white/60 text-sm">
          <p>© 2024 QR Forge. Built with ❤️ and Next.js</p>
        </footer>
      </div>
    </main>
  )
}
