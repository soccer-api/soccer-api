"""Soccer API – today's football fixtures, paging through every result.

Usage:  pip install requests
        RAPIDAPI_KEY=your_key python examples/python/fixtures_today.py [YYYY-MM-DD]
Docs:   https://sportsapi365.com/docs/rapid/football/fixtures-upcoming-matches
"""
import os
import sys

import requests

HOST = "soccer-api-football-live-scores-stats-odds-predictions.p.rapidapi.com"
BASE = f"https://{HOST}/msdata/v1/football"
HEADERS = {"X-RapidAPI-Key": os.environ["RAPIDAPI_KEY"], "X-RapidAPI-Host": HOST}


def fixtures(date=None, limit=100):
    page = 1
    while True:
        params = {"page": page, "limit": limit}
        if date:
            params["date"] = date
        r = requests.get(f"{BASE}/fixtures/today", params=params, headers=HEADERS, timeout=30)
        r.raise_for_status()
        body = r.json()
        yield from body["items"]
        if not body.get("hasMore"):
            break
        page += 1


if __name__ == "__main__":
    day = sys.argv[1] if len(sys.argv) > 1 else None
    rows = list(fixtures(day))
    print(f"{len(rows)} fixtures")
    for row in rows:
        print(row)
