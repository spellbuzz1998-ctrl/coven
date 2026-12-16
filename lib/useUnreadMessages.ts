'use client'
import { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase'

export function useUnreadMessages(userId: string | undefined): number {
  const [count, setCount] = useState(0)

  const fetchCount = useCallback(async () => {
    if (!userId) return
    try {
      const res = await fetch(`/api/messages/unread?userId=${userId}`)
      const data = await res.json()
      setCount(data.count ?? 0)
    } catch {
      // silent
    }
  }, [userId])

  useEffect(() => {
    if (!userId) return
    fetchCount()

    const supabase = createClient()
    const channel = supabase
      .channel('unread-badge')
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'messages',
        filter: `user_id=eq.${userId}`
      }, (payload) => {
        if ((payload.new as { sender: string }).sender === 'seller') {
          setCount(prev => prev + 1)
        }
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [userId, fetchCount])

  const clear = useCallback(() => setCount(0), [])

  // Expose clear on the module for the messages page to call
  if (typeof window !== 'undefined') {
    (window as unknown as Record<string, () => void>).__clearUnreadBadge = clear
  }

  return count
}
