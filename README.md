# Soccer API – Football Data API for Live Scores, Fixtures, Stats, xG & Odds

**Soccer API** is a REST football data API for developers building live-score apps, match centres, betting tools, fantasy football products and prediction models. One API gives you live scores, fixtures, results, standings, lineups, match events, player and team statistics, shot maps, expected goals (xG), and pre-match and in-play odds from 18 bookmakers, with historical football data going back to the 1930 FIFA World Cup.

- 🚀 **RapidAPI:** [Soccer API – Football Live Scores, Stats, Odds & Predictions](https://rapidapi.com/jjrm365-kIFr3Nx_odV/api/soccer-api-football-live-scores-stats-odds-predictions) – free BASIC plan
- 🌐 **Website:** [soccer-api.com](https://soccer-api.com/)
- 🏟️ **SportsAPI365 Football API:** [sportsapi365.com/sports/football](https://sportsapi365.com/sports/football)
- 📘 **Documentation:** [Football API docs](https://sportsapi365.com/docs/rapid/football)

---

## Contents

- [Why this football API](#why-this-football-api)
- [Quick start](#quick-start)
- [Endpoints](#endpoints)
- [Live scores and WebSocket streaming](#live-scores-and-websocket-streaming)
- [Odds from 18 bookmakers](#odds-from-18-bookmakers)
- [Match statistics, shot maps and xG](#match-statistics-shot-maps-and-xg)
- [Players, teams and managers](#players-teams-and-managers)
- [League and competition coverage](#league-and-competition-coverage)
- [Update schedule](#update-schedule)
- [Plans and pricing](#plans-and-pricing)
- [Use cases](#use-cases)
- [FAQ](#faq)
- [Related sports APIs](#related-sports-apis)
- [Links](#links)

---

## Why this football API

| | |
|---|---|
| ⚡ **Live scores** | Score, clock, period and status over REST on every plan; WebSocket push (Socket.IO) on MEGA |
| 📅 **Fixtures & results** | Today's matches, any date, any competition, with permanent match IDs |
| 📊 **Match statistics** | Possession, shots, shots on target, corners, cards, passing, xG – full match and by half |
| 🎯 **Shot maps & xG** | Shot locations and shot-level expected goals where supplied |
| 💰 **Odds** | 1X2, draw no bet, totals, Asian and European handicaps from 18 bookmakers, with price history |
| 👤 **Players** | 37.8M+ player-season stat values, 1.1M+ transfers, ratings, careers, national-team records |
| 🏆 **Standings** | Overall, home and away tables, rounds, knockout brackets, season leaders |
| 📚 **History** | 216,000+ archived matches; World Cup from 1930, Serie A from 1965, Premier League from 1992 |
| 🌍 **Coverage** | 54 priority competitions plus around 1,000 more leagues live |

---

## Quick start

1. Subscribe to the free BASIC plan on [RapidAPI](https://rapidapi.com/jjrm365-kIFr3Nx_odV/api/soccer-api-football-live-scores-stats-odds-predictions) and copy your key.
2. Call today's fixtures:

**Base URL**

```
https://soccer-api-football-live-scores-stats-odds-predictions.p.rapidapi.com/msdata/v1/football
```

### cURL

```bash
curl --request GET \
  --url 'https://soccer-api-football-live-scores-stats-odds-predictions.p.rapidapi.com/msdata/v1/football/fixtures/today?page=1&limit=10' \
  --header "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  --header 'X-RapidAPI-Host: soccer-api-football-live-scores-stats-odds-predictions.p.rapidapi.com'
```

### JavaScript (Node 18+)

```js
const HOST = "soccer-api-football-live-scores-stats-odds-predictions.p.rapidapi.com";
const BASE = `https://${HOST}/msdata/v1/football`;

const res = await fetch(`${BASE}/fixtures/today?page=1&limit=10`, {
  headers: {
    "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
    "X-RapidAPI-Host": HOST,
  },
});
const fixtures = await res.json();
console.log(fixtures.items);
```

### Python

```python
import os
import requests

HOST = "soccer-api-football-live-scores-stats-odds-predictions.p.rapidapi.com"
BASE = f"https://{HOST}/msdata/v1/football"
HEADERS = {"X-RapidAPI-Key": os.environ["RAPIDAPI_KEY"], "X-RapidAPI-Host": HOST}

r = requests.get(f"{BASE}/fixtures/today", params={"page": 1, "limit": 10}, headers=HEADERS)
r.raise_for_status()
for match in r.json()["items"]:
    print(match)
```

More runnable samples are in [`examples/`](examples/). Keep your key on the server – never ship it in a browser or mobile app.

**Response shape.** Fixture and archive lists return `{ items, page, limit, total, totalPages, hasMore }` (default 10 rows, up to 100). An empty `items` array is a valid answer on a day with no matches. Live routes return `{ success, message, results }`.

---

## Endpoints

All paths are relative to the base URL above. Full parameters and response examples: [Football API reference](https://sportsapi365.com/docs/rapid/football).

### Fixtures and results

| Endpoint | Returns |
|---|---|
| `GET /fixtures/today?date=YYYY-MM-DD` | All matches for one UTC day, across every competition |
| `GET /events` | Archive match list with date, competition and status filters |
| `GET /unique-tournament/{tournamentId}/events` | Matches in one competition |
| `GET /team/{teamId}/events/{direction}` | A team's previous or next matches |
| `GET /event/{eventId}` | One match: teams, score, status, venue, round |

### Match detail

| Endpoint | Returns |
|---|---|
| `GET /event/{eventId}/statistics` | Team stats – full match, 1st half, 2nd half |
| `GET /event/{eventId}/lineups` | Starting XI, formation, substitutes, shirt numbers |
| `GET /event/{eventId}/incidents` | Goals, cards, substitutions, VAR, penalties |
| `GET /event/{eventId}/player-statistics` | Per-player ratings, minutes, shots, passes, duels |
| `GET /event/{eventId}/graph` | Minute-by-minute momentum (from 2015) |
| `GET /event/{eventId}/comments` | Text commentary where published |
| `GET /event/{eventId}/enrichments` | Optional datasets available for the match, e.g. shot map |
| `GET /event/{eventId}/best-players` | Standout performers |

### Pre-match

| Endpoint | Returns |
|---|---|
| `GET /event/{eventId}/h2h` | Head-to-head win/draw counts |
| `GET /event/{eventId}/enrichments/h2h_events?status=finished` | The individual previous meetings |
| `GET /event/{eventId}/pregame-form` | Recent form and table position |
| `GET /event/{eventId}/team-streaks` | Winning runs, clean sheets, scoring streaks |
| `GET /event/{eventId}/injuries` | Missing and doubtful players |

### Odds

| Endpoint | Returns |
|---|---|
| `GET /event/{eventId}/odds/compare` | Best price per selection across 18 bookmakers |
| `GET /event/{eventId}/odds/history` | Price movements, suspensions and reopenings |
| `GET /event/{eventId}/odds` | Stored bet365 odds by market |

### Competitions, teams and players

| Endpoint | Returns |
|---|---|
| `GET /tournaments` | Competition list |
| `GET /unique-tournament/{tournamentId}/seasons` | Seasons of a competition |
| `GET /unique-tournament/{tournamentId}/season/{seasonId}/standings/{total\|home\|away}` | League table |
| `GET /unique-tournament/{tournamentId}/season/{seasonId}/rounds` | Rounds and matchdays |
| `GET /unique-tournament/{tournamentId}/season/{seasonId}/bracket` | Knockout bracket |
| `GET /team/{teamId}` · `GET /team/{teamId}/players` | Team profile and squad |
| `GET /player/{playerId}` | Player profile |
| `GET /player/{playerId}/unique-tournament/{tournamentId}/season/{seasonId}/statistics` | Player season stats |
| `GET /manager/{managerId}` | Manager profile and career |
| `GET /search?q=arsenal&type=team` | Find teams, players or competitions by name (`type` = team, player or tournament) |

---

## Live scores and WebSocket streaming

The live feed checks matches every 10 seconds while your application is connected.

| You are building | Use |
|---|---|
| Live scoreboard | `GET /extend/api/events/live` – send the last `ETag` as `If-None-Match` and an unchanged board returns `304 Not Modified` |
| Live match centre | `GET /extend/api/event/get/{section}/{id}` for statistics, incidents, lineups or comments, loaded when the user opens each tab |
| Push updates (MEGA) | `GET /extend/api/ws-token`, connect with Socket.IO, then `join-live-events-all` for the whole board or `join-event` for one match |

Guides: [Live scores and match detail](https://sportsapi365.com/docs/rapid/football/live-scores-events-odds) · [Socket.IO integration](https://sportsapi365.com/docs/rapid/football/guides/socket-io)

---

## Odds from 18 bookmakers

Compare the same market, period, selection and line across:

bet365 · William Hill · Ladbrokes · Paddy Power · Betfair Sportsbook · Unibet UK · DraftKings · FanDuel · BetMGM US · BetRivers · Bovada · Hard Rock Bet · 1xBet · Thunderpick · Melbet · BC.Game · Stake · Betway

- Markets: full-time result (1X2), draw no bet, goal totals, Asian handicap, European handicap and period markets where offered.
- The pre-match board opens up to 72 hours before kick-off and switches to in-play prices once the match starts (`phase=prematch` returns the closed pre-match board).
- Opening/closing prices and full movement history are kept for covered fixtures from 5 December 2026.
- Odds comparison and history use cursor pagination – pass `nextCursor` back as `cursor`.

Guide: [Football odds, bookmaker IDs and price history](https://sportsapi365.com/docs/rapid/football/odds-price-history)

---

## Match statistics, shot maps and xG

- **Team stats** – possession, shots, shots on target, corners, fouls, cards, passing accuracy and xG, for the full match and each half.
- **Shot maps** – shot locations with shot-level xG where supplied.
- **Average positions** – where each player operated, against the starting formation.
- **Momentum** – minute-by-minute pressure with goals, cards and substitutions overlaid.
- **Player performance** – minutes, goals, assists, shots, passes, duels, tackles and ratings.

---

## Players, teams and managers

Archive totals measured 6 October 2026:

| Dataset | Records |
|---|---:|
| Player-season statistic values | 37,879,511 |
| Player rating-history points | 1,175,597 |
| Transfer records | 1,133,875 |
| Player competition-season records | 879,074 |
| Team-season statistic values | 772,889 |
| Season-leader records | 642,813 |
| Team-of-the-week selections | 190,234 |
| Manager career entries | 42,191 |
| National-team records | 29,023 |

Guides: [Players and squads](https://sportsapi365.com/docs/rapid/football/players-squads) · [League standings](https://sportsapi365.com/docs/rapid/football/guides/league-standings) · [Competitions, seasons and rounds](https://sportsapi365.com/docs/rapid/football/competitions)

---

## League and competition coverage

The priority archive holds **216,761 completed matches** across **54 competitions**, **1,110 seasons** and **4,099 teams**. Around **1,000 further leagues** are covered live (scores, in-play stats, incidents, lineups, commentary).

| Competition | Country / region | Archive from |
|---|---|---:|
| Premier League | England | 1992 |
| Championship | England | 2003 |
| FA Cup · EFL Cup | England | 2008 |
| LaLiga | Spain | 1969 |
| Copa del Rey · Supercopa | Spain | 2008 |
| Serie A | Italy | 1965 |
| Coppa Italia | Italy | 2003 |
| Bundesliga | Germany | 1970 |
| DFB Pokal | Germany | 2008 |
| Ligue 1 | France | 1970 |
| Eredivisie | Netherlands | 1988 |
| Liga Portugal | Portugal | 2002 |
| Süper Lig | Turkey | 1980 |
| UEFA Champions League | Europe | 1997 |
| UEFA Europa League | Europe | 2009 |
| UEFA Conference League | Europe | 2021 |
| UEFA Nations League | Europe | 2018 |
| EURO | Europe | 1980 |
| FIFA World Cup | World | 1930 |
| FIFA Club World Cup | World | 2025 |
| World Cup qualifiers (UEFA, CONMEBOL, AFC) | World | 2003+ |
| MLS | USA | 2008 |
| Brasileirão Série A · Copa do Brasil | Brazil | 2001 / 2009 |
| Copa Libertadores · Sudamericana | South America | 2009 / 2021 |
| Copa América | South America | 2007 |
| Saudi Pro League | Saudi Arabia | 2011 |
| AFC Champions League Elite · AFC Asian Cup | Asia | 2009 / 2011 |
| A-League Men | Australia | 2008 |
| CAF Champions League · Africa Cup of Nations | Africa | 2012 / 2010 |
| CONCACAF Gold Cup | North & Central America | 2009 |

…plus leagues in Ireland, Wales, Slovakia, Estonia, Latvia, Lithuania, Paraguay, Cameroon, Côte d'Ivoire, Angola, Zimbabwe, Botswana, DR Congo, Libya and more. Lineups, shot maps, ratings, commentary and odds each have their own coverage per competition.

---

## Update schedule

| Data | Refreshed |
|---|---|
| Live score, clock, status | Every 10 seconds while a client is connected |
| Live match detail | On request, when a section is opened |
| Pre-match odds archive | Every 15 minutes for matches starting within 90 minutes |
| 18-bookmaker board | From up to 72 hours before kick-off, then live |
| Fixtures, kick-off times, results | Hourly for recent days, today and tomorrow |
| Standings, team-season stats | Four times a day for competitions that just played |
| Competitions, seasons, brackets, leaders | Twice a day |
| Squads, players, managers | Daily (each profile at least every 7 days) |

All times are UTC. Numeric match IDs are permanent; IDs starting with `x` are live-only and expire 24 hours after full time.

---

## Plans and pricing

| Plan | Price / month | Requests | Rate limit | Live delivery |
|---|---:|---|---|---|
| BASIC | Free | 50 / day | 1,000 / hour | REST |
| PRO | $29 | 150,000 / month | 10 / sec | REST |
| ULTRA | $59 | 1,200,000 / month | 25 / sec | REST |
| MEGA | $99 | 3,800,000 / month | 50 / sec | REST + WebSocket |

Live scores, match statistics and 18-bookmaker odds can all be tested on the free plan. Larger or unlimited plans: [football pricing](https://sportsapi365.com/sports/football/pricing) · [contact SportsAPI365](https://sportsapi365.com/rapid/support).

---

## Use cases

- Live-score websites and mobile apps with goal alerts
- Media match centres and match previews
- Fantasy football research and player comparison tools
- Odds comparison sites and sportsbook interfaces
- Football betting analytics and value detection
- Scouting dashboards and transfer research
- Machine-learning and prediction models (form, H2H, availability and timestamped odds)
- Historical football databases and statistics sites

A production site built on this data: [Matchstat – how to get live soccer scores, stats and odds](https://matchstat.com/predictions-tips/football-api-how-to-get-live-soccer-scores-stats-and-odds/).

---

## FAQ

**Is there a free football API plan?**
Yes. The BASIC plan on RapidAPI is free with 50 requests per day and includes live scores, statistics and odds.

**Does the API include expected goals (xG)?**
Yes – team xG in match statistics and shot-level xG on shot maps, where the competition provides it.

**How far back does the historical data go?**
The FIFA World Cup from 1930, Serie A from 1965, LaLiga from 1969, the Bundesliga and Ligue 1 from 1970 and the Premier League from 1992.

**Can I get live scores without polling?**
Yes. The MEGA plan includes WebSocket streaming via Socket.IO. On other plans, poll the live board with `ETag`/`If-None-Match` to keep it cheap.

**Which bookmakers are covered?**
18, including bet365, William Hill, Betfair, Paddy Power, DraftKings, FanDuel, BetMGM, Unibet and Stake.

**Can I use it directly without RapidAPI?**
Yes – see [Choose Direct or RapidAPI](https://sportsapi365.com/docs/rapid/football/guides/getting-started) and [SportsAPI365 pricing](https://sportsapi365.com/sports/football/pricing).

---

## Related sports APIs

The same provider publishes APIs for 8 sports through [SportsAPI365](https://sportsapi365.com/):

- 🎾 [Tennis API](https://github.com/Tennis-API/tennis-api) – ATP, WTA, Challenger and ITF data since 1930 · [tennis-api.com](https://tennis-api.com)
- 🏏 [Cricket API](https://github.com/Cricket-apis/cricket-api) – live scores, ball-by-ball data and odds · [cricket-api.net](https://cricket-api.net/)
- 🏀 Basketball · 🏒 Ice hockey · ⚾ Baseball · 🏈 NFL · 🏓 Table tennis – [sportsapi365.com](https://sportsapi365.com/)

---

## Links

| | |
|---|---|
| RapidAPI | https://rapidapi.com/jjrm365-kIFr3Nx_odV/api/soccer-api-football-live-scores-stats-odds-predictions |
| Website | https://soccer-api.com/ |
| SportsAPI365 Football API | https://sportsapi365.com/sports/football |
| Documentation | https://sportsapi365.com/docs/rapid/football |

---

## Support

- Email: [support@sportsapi365.com](mailto:support@sportsapi365.com)
- Support and custom plans: [sportsapi365.com/rapid/support](https://sportsapi365.com/rapid/support)
- WhatsApp: [chat with the team](https://wa.me/34611325048?text=Hello%2C%20I%20would%20like%20to%20learn%20more%20about%20the%20Soccer%20API.)

For integration questions, include a match ID so the team can check the same record.

---

<sub>Keywords: soccer API, football API, live football scores API, football data API, soccer odds API, xG API, football statistics API, Premier League API, Champions League API, football fixtures API, football betting API, REST football API, soccer data JSON.</sub>
