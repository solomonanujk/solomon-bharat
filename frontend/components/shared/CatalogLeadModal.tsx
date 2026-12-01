'use client'

import { useState } from 'react'
import axios from 'axios'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

const CATALOG_URL =
  'https://drive.google.com/drive/folders/1mVPMmwTwjyDEn8FKW6E4SJQ6OqOosXqa?usp=sharing'

interface Props {
  open: boolean
  onClose: () => void
}

export function CatalogLeadModal({ open, onClose }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (name.trim().length < 2) {
      setError('Please enter your name.')
      return
    }
    if (!/^[+()\d\s-]{6,30}$/.test(phone.trim())) {
      setError('Please enter a valid phone number.')
      return
    }

    setLoading(true)
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}/api/v1/catalog-leads`,
        { name: name.trim(), phone: phone.trim() },
      )
      setSubmitted(true)
      // Open the catalog in a new tab, then close the modal after a short delay
      window.open(CATALOG_URL, '_blank', 'noopener,noreferrer')
      setTimeout(onClose, 1500)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleClose() {
    if (loading) return
    setName('')
    setPhone('')
    setError('')
    setSubmitted(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose() }}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Get our Catalog</DialogTitle>
          <DialogDescription>
            Share your name and phone number and we&apos;ll open the catalog for you right away.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <p className="text-sm text-center py-4 text-green-700 font-medium">
            Opening catalog… check the new tab!
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-1">
            <div className="space-y-1.5">
              <Label htmlFor="cl-name">Name</Label>
              <Input
                id="cl-name"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                autoFocus
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cl-phone">Phone number</Label>
              <Input
                id="cl-phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={loading}
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Opening…' : 'Open Catalog'}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
