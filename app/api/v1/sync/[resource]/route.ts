import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

// Colonnes exposées publiquement (jamais de colonnes internes/admin)
const RESOURCES: Record<string, { table: string; columns: string; hasUpdatedAt: boolean; filter?: (q: any) => any }> = {
  code_types: {
    table: 'code_types',
    columns: 'id, slug, name_ar, name_fr, color, sort_order, updated_at',
    hasUpdatedAt: true,
  },
  codes: {
    table: 'codes',
    columns:
      'id, slug, title_ar, title_fr, description_ar, type, status, official_number, bo_number, bo_date, promulgation_date, effective_date, total_articles, pdf_official_url, source_url, updated_at',
    hasUpdatedAt: true,
  },
  books: {
    table: 'books',
    columns: 'id, code_id, number, title_ar, title_fr, display_order, updated_at',
    hasUpdatedAt: true,
  },
  sections: {
    table: 'sections',
    columns: 'id, code_id, book_id, parent_id, number, title_ar, title_fr, level, display_order, updated_at',
    hasUpdatedAt: true,
  },
  articles: {
    table: 'articles',
    columns: 'id, code_id, section_id, number, number_int, slug, content_ar, content_fr, status, last_amended_date, updated_at',
    hasUpdatedAt: true,
  },
  jurisprudence: {
    table: 'jurisprudence',
    columns: 'id, case_number, file_number, decision_date, case_type, subject, result, pdf_url, updated_at',
    hasUpdatedAt: true,
  },
}

const MAX_PER_PAGE = 1000

/**
 * GET /api/v1/sync/{resource}?updated_since=ISO&page=1&per_page=500
 *   → lignes créées/modifiées depuis `updated_since` (delta) ou tout si absent.
 * GET /api/v1/sync/{resource}?mode=ids&page=1
 *   → liste des ids existants (permet à l'app de supprimer ce qui a disparu).
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params
  const cfg = RESOURCES[resource]
  if (!cfg) return NextResponse.json({ message: 'resource inconnue' }, { status: 404 })

  const sp = new URL(req.url).searchParams
  const page = Math.max(1, parseInt(sp.get('page') ?? '1') || 1)
  const perPage = Math.min(MAX_PER_PAGE, Math.max(1, parseInt(sp.get('per_page') ?? '500') || 500))
  const idsOnly = sp.get('mode') === 'ids'
  const updatedSince = sp.get('updated_since')

  if (updatedSince && Number.isNaN(Date.parse(updatedSince))) {
    return NextResponse.json({ message: 'updated_since invalide' }, { status: 400 })
  }

  const from = (page - 1) * perPage
  const to = from + perPage - 1
  const supabase = createServiceClient()

  let q = supabase
    .from(cfg.table)
    .select(idsOnly ? 'id' : cfg.columns, { count: 'exact' })
    // tri stable pour une pagination fiable
    .order('updated_at', { ascending: true })
    .order('id', { ascending: true })

  if (!idsOnly && updatedSince) q = q.gt('updated_at', updatedSince)
  // Pas de filtre de statut : l'app affiche les mêmes articles que le site web (qui n'en filtre aucun)

  const { data, count, error } = await q.range(from, to)
  if (error) return NextResponse.json({ message: error.message }, { status: 500 })

  const total = count ?? 0
  return NextResponse.json(
    {
      data: idsOnly ? (data ?? []).map((r: any) => r.id) : (data ?? []),
      total,
      page,
      per_page: perPage,
      last_page: Math.max(1, Math.ceil(total / perPage)),
    },
    { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } }
  )
}
