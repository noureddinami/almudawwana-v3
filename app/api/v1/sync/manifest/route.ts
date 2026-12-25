import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export const revalidate = 300

// Tables exposées à l'app mobile et leur colonne de dernière modification
const TABLES = [
  { key: 'code_types',   table: 'code_types' },
  { key: 'codes',        table: 'codes' },
  { key: 'books',        table: 'books' },
  { key: 'sections',     table: 'sections' },
  { key: 'articles',     table: 'articles' },
  { key: 'jurisprudence', table: 'jurisprudence' },
] as const

/**
 * GET /api/v1/sync/manifest
 * Petit document que l'app mobile télécharge à chaque lancement pour savoir
 * si une synchronisation est nécessaire (count + max updated_at par table).
 */
export async function GET() {
  const supabase = createServiceClient()
  const out: Record<string, { count: number; max_updated_at: string | null }> = {}

  await Promise.all(
    TABLES.map(async ({ key, table }) => {
      // Mêmes filtres que /api/v1/sync/[resource] pour que les comptes concordent
      const inForce = (q: any) => (table === 'articles' ? q.eq('status', 'in_force') : q)
      const { count } = await inForce(supabase.from(table).select('id', { count: 'exact', head: true }))
      const { data } = await inForce(supabase.from(table).select('updated_at'))
        .order('updated_at', { ascending: false })
        .limit(1)
      out[key] = { count: count ?? 0, max_updated_at: data?.[0]?.updated_at ?? null }
    })
  )

  return NextResponse.json(
    { api_version: 1, generated_at: new Date().toISOString(), tables: out },
    { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } }
  )
}
