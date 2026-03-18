'use client'

import { Tldraw } from 'tldraw'
import 'tldraw/tldraw.css'

export function Canvas() {
  return (
    <div className="h-screen w-screen">
      <Tldraw />
    </div>
  )
}
