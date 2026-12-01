import { createClient } from '@supabase/supabase-js'

export const dynamic = 'force-dynamic'

// Chamado pelo Vercel Cron (vercel.json) a cada 3 dias para o Supabase
// (plano gratuito) não pausar o projeto por inatividade.
export async function GET(req) {
  if (!process.env.CRON_SECRET || req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('unauthorized', { status: 401 })
  }
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: { persistSession: false },
  })
  const { data, error } = await sb.rpc('keepalive_ping')
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 })
  return Response.json({ ok: true, pinged_at: data })
}
