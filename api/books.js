// Google Books ara sunucusu: API anahtarını gizli tutar ve sonuçları CDN'de önbelleğe alır.
// Vercel → Project Settings → Environment Variables → GOOGLE_BOOKS_API_KEY
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method === "OPTIONS") return res.status(204).end();

  const allowed = ["q", "maxResults", "startIndex", "langRestrict", "orderBy", "printType", "filter"];
  const params = new URLSearchParams();
  for (const k of allowed) {
    const v = req.query[k];
    if (typeof v === "string" && v.length <= 300) params.set(k, v);
  }
  if (!params.get("q")) return res.status(400).json({ error: "q gerekli" });

  const key = process.env.GOOGLE_BOOKS_API_KEY;
  if (key) params.set("key", key);

  try {
    const r = await fetch("https://www.googleapis.com/books/v1/volumes?" + params.toString());
    const body = await r.text();
    if (r.ok) res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.status(r.status).send(body);
  } catch (e) {
    return res.status(502).json({ error: "Google Books'a ulaşılamadı" });
  }
}
