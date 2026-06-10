'use client'

import { useState, FormEvent } from 'react'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [focused, setFocused] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    await new Promise(r => setTimeout(r, 900))
    setStatus('success')
  }

  if (status === 'success') {
    return (
      <div className="py-12 text-center">
        <p className="text-sm tracking-[0.2em] uppercase text-[#c9a96e] mb-3">Message received</p>
        <p className="text-[#ede8e0] text-lg">We'll be in touch shortly.</p>
      </div>
    )
  }

  const inputBase =
    'w-full bg-transparent border-b py-3 text-[#ede8e0] placeholder-[#4a4640] text-base outline-none transition-colors duration-300'
  const labelBase = 'block text-xs tracking-[0.18em] uppercase text-[#7c7568] mb-2'

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label htmlFor="bs-name" className={labelBase}>Name</label>
        <input
          id="bs-name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          onFocus={() => setFocused('name')}
          onBlur={() => setFocused(null)}
          className={`${inputBase} ${focused === 'name' ? 'border-[#c9a96e]' : 'border-[#2a2720]'}`}
        />
      </div>
      <div>
        <label htmlFor="bs-email" className={labelBase}>Email</label>
        <input
          id="bs-email"
          name="email"
          type="email"
          required
          placeholder="your@email.com"
          onFocus={() => setFocused('email')}
          onBlur={() => setFocused(null)}
          className={`${inputBase} ${focused === 'email' ? 'border-[#c9a96e]' : 'border-[#2a2720]'}`}
        />
      </div>
      <div>
        <label htmlFor="bs-project" className={labelBase}>What are you working on?</label>
        <textarea
          id="bs-project"
          name="project"
          rows={3}
          required
          placeholder="A brand campaign, a launch event, a portrait session…"
          onFocus={() => setFocused('project')}
          onBlur={() => setFocused(null)}
          className={`${inputBase} resize-none ${focused === 'project' ? 'border-[#c9a96e]' : 'border-[#2a2720]'}`}
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="group relative w-full sm:w-auto px-10 py-4 bg-[#c9a96e] text-[#0e0d0b] text-sm font-600 tracking-[0.12em] uppercase overflow-hidden transition-opacity duration-200 disabled:opacity-50"
        style={{ fontWeight: 600 }}
      >
        <span
          className="absolute inset-0 bg-[#ede8e0] origin-left scale-x-0 transition-transform duration-300"
          style={{ transitionTimingFunction: 'cubic-bezier(0.34,1.56,0.64,1)' }}
          aria-hidden
        />
        <span className="relative z-10 group-hover:text-[#0e0d0b]">
          {status === 'submitting' ? 'Sending…' : 'Start a Project'}
        </span>
      </button>
    </form>
  )
}
