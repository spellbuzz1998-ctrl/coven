'use client'
import { useEffect, useRef } from 'react'

export function usePushNotifications(userId: string | undefined) {
  const registered = useRef(false)

  useEffect(() => {
    if (!userId || registered.current) return
    if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !('PushManager' in window)) return

    registered.current = true

    async function subscribe() {
      try {
        const reg = await navigator.serviceWorker.register('/sw.js')
        await navigator.serviceWorker.ready

        let sub = await reg.pushManager.getSubscription()
        if (!sub) {
          const permission = await Notification.requestPermission()
          if (permission !== 'granted') return

          sub = await reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
          })
        }

        await fetch('/api/push/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subscription: sub.toJSON(), userId }),
        })
      } catch {
        // Push not supported or denied — silent fail
      }
    }

    subscribe()
  }, [userId])
}
