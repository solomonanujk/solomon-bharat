'use client'

import { useState } from 'react'
import { CatalogLeadModal } from './CatalogLeadModal'

export function CatalogButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="sb-cta-outline inline-flex items-center gap-3 rounded-full px-7 py-4 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
        style={{
          fontFamily: 'var(--font-public-sans), Arial, sans-serif',
          fontSize: '1rem',
          background: 'transparent',
          color: '#FFFFFF',
          border: '1.5px solid rgba(217,226,218,0.45)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
          cursor: 'pointer',
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
        See our Catalog
      </button>

      <CatalogLeadModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}
