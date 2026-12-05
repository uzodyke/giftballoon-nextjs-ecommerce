'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

// Fires PageView on client-side navigations. The initial PageView is sent by the
// base snippet in MetaPixel, so the first render is skipped to avoid double counting.
export default function MetaPixelPageView() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const isFirst = useRef(true)

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    window.fbq?.('track', 'PageView')
  }, [pathname, searchParams])

  return null
}
