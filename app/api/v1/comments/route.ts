import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

const DAILY_LIMIT_PER_DEVICE = 5
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/** GET /api/v1/comments?article_id=UUID → commentaires approuvés */
export async function GET(req: NextRequest) {
  const articleId = new URL(req.url).searchParams.get('article_id') ?? ''
  if (!UUID_RE.test(articleId)) return NextResponse.json({ message: 'article_id invalide' }, { status: 400 })

  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('commentaries')
    .select('id, article_id, content_ar, author_name, created_at')
    .eq('article_id', articleId)
    .eq('status', 'approved')
    .eq('type', 'commentary')
    .order('created_at', { ascending: false })
    .limit(100)

  if (error) return NextResponse.json({ message: error.message }, { status: 500 })
  return NextResponse.json(data ?? [])
}

/**
 * POST /api/v1/comments — commentaire anonyme depuis l'app mobile.
 * Toujours créé en `pending` (modération admin avant publication).
 * body: { article_id, content_ar, author_name?, device_id }
 */
export async function POST(req: NextRequest) {
  let body: any
  try { body = await req.json() } catch { return NextResponse.json({ message: 'JSON invalide' }, { status: 400 }) }

  const articleId = String(body?.article_id ?? '')
  const content   = String(body?.content_ar ?? '').trim()
  const name      = String(body?.author_name ?? '').trim().slice(0, 60) || null
  const deviceId  = String(body?.device_id ?? '').trim().slice(0, 64)
  const honeypot  = String(body?.website ?? '')

  if (honeypot) return NextResponse.json({ message: 'تم إرسال تعليقك وسيُنشر بعد المراجعة' }, { status: 201 })
  if (!UUID_RE.test(articleId)) return NextResponse.json({ message: 'article_id invalide' }, { status: 400 })
  if (!deviceId) return NextResponse.json({ message: 'device_id requis' }, { status: 400 })
  if (content.length < 10 || content.length > 2000) {
    return NextResponse.json({ message: 'يجب أن يتراوح التعليق بين 10 و 2000 حرف' }, { status: 422 })
  }
  if (/https?:\/\/|www\./i.test(content)) {
    return NextResponse.json({ message: 'الروابط غير مسموحة في التعليقات' }, { status: 422 })
  }

  const supabase = createServiceClient()

  // Limite quotidienne par appareil
  const since = new Date(Date.now() - 24 * 3600 * 1000).toISOString()
  const { count } = await supabase
    .from('commentaries')
    .select('id', { count: 'exact', head: true })
    .eq('device_id', deviceId)
    .gte('created_at', since)
  if ((count ?? 0) >= DAILY_LIMIT_PER_DEVICE) {
    return NextResponse.json({ message: 'تجاوزت الحد اليومي للتعليقات' }, { status: 429 })
  }

  const { error } = await supabase.from('commentaries').insert({
    article_id: articleId,
    author_id: null,
    author_name: name,
    device_id: deviceId,
    source: 'mobile',
    content_ar: content,
    type: 'commentary',
    status: 'pending',
  })
  if (error) return NextResponse.json({ message: error.message }, { status: 500 })

  return NextResponse.json({ message: 'تم إرسال تعليقك وسيُنشر بعد المراجعة' }, { status: 201 })
}
