// Web sürümü için mağaza arama sayfası ara sunucusu (yalnızca izinli kitap mağazaları).
const HOSTS = ["kitapyurdu.com", "dr.com.tr", "bkmkitap.com", "trendyol.com", "hepsiburada.com", "amazon.com.tr",
  "bookshop.org", "barnesandnoble.com", "blackwells.co.uk", "thalia.de", "hugendubel.de", "leslibraires.fr", "agapea.com"];

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method === "OPTIONS") return res.status(204).end();
  let target;
  try { target = new URL(String(req.query.u || "")); } catch { return res.status(400).send("geçersiz adres"); }
  const ok = target.protocol === "https:" && HOSTS.some(h => target.hostname === h || target.hostname.endsWith("." + h));
  if (!ok) return res.status(403).send("izin verilmeyen adres");
  try {
    const r = await fetch(target.href, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36",
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Language": "tr-TR,tr;q=0.9"
      },
      redirect: "follow"
    });
    const body = await r.text();
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    if (r.ok) res.setHeader("Cache-Control", "public, s-maxage=1800, stale-while-revalidate=3600");
    return res.status(r.status).send(body);
  } catch (e) {
    return res.status(502).send("");
  }
}
