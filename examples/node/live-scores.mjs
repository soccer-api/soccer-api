// Soccer API – live scoreboard with ETag polling (Node 18+)
// Usage: RAPIDAPI_KEY=your_key node examples/node/live-scores.mjs
// Docs: https://sportsapi365.com/docs/rapid/football/live-scores-events-odds

const HOST = "soccer-api-football-live-scores-stats-odds-predictions.p.rapidapi.com";
const URL = `https://${HOST}/msdata/v1/football/extend/api/events/live`;
const POLL_MS = 15_000;

let etag;

async function poll() {
  const headers = {
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  };
  if (etag) headers["If-None-Match"] = etag;

  const res = await fetch(URL, { headers });
  if (res.status === 304) return console.log("No change");
  if (res.status === 429) return console.warn("Rate limited – slowing down");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  etag = res.headers.get("etag") ?? etag;
  const body = await res.json();
  console.log(`${body.count ?? body.results?.length ?? 0} live matches`);
  for (const m of body.results ?? []) console.log(JSON.stringify(m));
}

if (!process.env.RAPIDAPI_KEY) {
  console.error("Set RAPIDAPI_KEY first – free key at https://rapidapi.com/jjrm365-kIFr3Nx_odV/api/soccer-api-football-live-scores-stats-odds-predictions");
  process.exit(1);
}

await poll();
setInterval(() => poll().catch(console.error), POLL_MS);
