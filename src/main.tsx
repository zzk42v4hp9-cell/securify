import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const videoSrc = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_063509_7d167302-4fd4-480b-8260-18ab572333d4.mp4'

function Logo() {
  return (
    <svg viewBox="0 0 256 256" className="h-5 w-5" aria-hidden="true">
      <path fill="#ffffff" d="M128 192v64H64.5L32 223 0 192v-64h64l64 64Zm128 0v64h-63.5L160 223l-32-31v-64h64l64 64ZM128 64v64H64.5L32 95 0 64V0h64l64 64Zm128 0v64h-63.5L160 95l-32-31V0h64l64 64Z" />
    </svg>
  )
}

function Stat({ value, label, position, divider = 'none' }: { value: string; label: string; position: string; divider?: 'left' | 'right' | 'none' }) {
  return (
    <div className={`absolute ${position}`}>
      <div className={`flex items-center gap-3 ${divider === 'left' ? 'justify-end' : ''}`}>
        {divider === 'left' && <span className="hidden h-px w-24 rotate-[20deg] bg-white/40 md:block" />}
        <span className="text-4xl font-medium tracking-tight md:text-5xl">{value}</span>
        {divider === 'right' && <span className="hidden h-px w-24 rotate-[-20deg] bg-white/40 md:block" />}
      </div>
      <p className={`mt-1 text-xs text-white/70 md:text-sm ${divider === 'left' ? 'text-right' : ''}`}>{label}</p>
    </div>
  )
}

function App() {
  return (
    <main className="relative h-screen w-full overflow-hidden bg-black">
      <video className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline src={videoSrc} aria-hidden="true" />
      <div className="absolute inset-0 bg-black/20" />

      <nav className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between gap-4 px-6 pt-6 md:px-10">
        <div className="flex items-center gap-2 rounded-full bg-neutral-900/90 py-3 pl-4 pr-6 backdrop-blur">
          <Logo />
          <span className="text-sm font-normal tracking-tight text-white">securify</span>
        </div>
        <div className="hidden items-center gap-1 rounded-full bg-neutral-900/90 px-3 py-2 backdrop-blur md:flex">
          {['platform', 'solutions', 'company', 'support'].map((link) => <a key={link} href={`#${link}`} className="rounded-full px-5 py-2 text-sm text-neutral-300 transition-colors hover:text-white">{link}</a>)}
        </div>
        <button className="rounded-full bg-white px-6 py-3 text-sm font-normal text-black transition-colors hover:bg-neutral-200">get started</button>
      </nav>

      <section className="relative h-full w-full">
        <h1 className="hero-title absolute left-4 top-[18%] text-[14vw] font-medium text-white md:left-10 md:text-[13vw]">protect</h1>
        <h1 className="hero-title absolute right-4 top-[38%] text-[14vw] font-medium text-white md:right-10 md:text-[13vw]">your</h1>
        <h1 className="hero-title absolute left-[18%] top-[58%] text-[14vw] font-medium text-white md:left-[28%] md:text-[13vw]">data</h1>
        <p className="absolute left-6 top-[46%] max-w-[240px] text-[15px] leading-snug text-white/90 md:left-10">we can guarding your data with utmost care, empowering you with privacy everywhere</p>

        <Stat value="+65k" label="startups use" position="right-6 top-[14%] md:right-24" divider="left" />
        <Stat value="+1.5b" label="gb data was protected" position="bottom-20 left-6 md:bottom-24 md:left-20" divider="right" />
        <Stat value="+300k" label="downloads" position="bottom-16 right-6 md:bottom-20 md:right-20" divider="left" />
      </section>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black" />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
