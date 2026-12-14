import { currentPriceText, knowledge } from './knowledge';

export { TANYA_LOKA_KNOWLEDGE_PATH } from './path';

/**
 * GET /api/tanya-loka/knowledge — bahan Tanya Loka AI untuk loka-kasir-service
 * (`POST /tanya-loka`, khusus pengguna yang login di aplikasi dan Web Admin).
 * Isinya konten publik situs, jadi tidak perlu kunci.
 */
export async function handleTanyaLokaKnowledge(request: Request): Promise<Response> {
  if (request.method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  return Response.json({ knowledge, prices: await currentPriceText() }, { headers: { 'Cache-Control': 'public, max-age=3600' } });
}
