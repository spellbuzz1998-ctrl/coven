import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase-server'
import * as webpush from 'web-push'

webpush.setVapidDetails(
  'mailto:support@thirteencoven.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)

export async function POST(req: NextRequest) {
  const { userId, title, body, url } = await req.json()
  if (!userId) return NextResponse.json({ error: 'Missing userId' }, { status: 400 })

  const supabase = createAdminClient()
  const { data: subs } = await supabase
    .from('push_subscriptions')
    .select('subscription')
    .eq('user_id', userId)

  if (!subs?.length) return NextResponse.json({ sent: 0 })

  let sent = 0
  for (const row of subs) {
    try {
      await webpush.sendNotification(
        JSON.parse(row.subscription),
        JSON.stringify({ title: title || 'ThirteenCoven', body: body || 'You have a new message', url: url || '/account/messages' })
      )
      sent++
    } catch {
      // Subscription expired — clean it up
      await supabase.from('push_subscriptions').delete().eq('subscription', row.subscription)
    }
  }

  return NextResponse.json({ sent })
}
