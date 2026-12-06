/** Public read boundary: transient availability errors never fall back to legacy/private content. */
export async function readPublicContent(
  origin,
  kind,
  lang,
  request = fetch,
  headers = {},
) {
  try {
    const r = await request(
      origin + "/api/public/" + kind + "?locale=" + lang,
      {
        headers,
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(5000),
      },
    );
    if ([500, 502, 503, 504].includes(r.status)) {
      console.error("CMS public read unavailable", { kind, status: r.status });
      return { available: false, records: [] };
    }
    if (!r.ok) throw Error("CMS public response rejected");
    const body = await r.json();
    if (!Array.isArray(body[kind]) || body[kind].length > 200)
      throw Error("CMS public response invalid");
    return { available: true, records: body[kind] };
  } catch (error) {
    if (error instanceof TypeError || error instanceof DOMException) {
      console.error("CMS public transport unavailable", { kind });
      return { available: false, records: [] };
    }
    throw error;
  }
}
