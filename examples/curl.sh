#!/usr/bin/env bash
# Soccer API – cURL examples (https://soccer-api.com)
# Usage: RAPIDAPI_KEY=your_key ./examples/curl.sh
set -euo pipefail

HOST="soccer-api-football-live-scores-stats-odds-predictions.p.rapidapi.com"
BASE="https://${HOST}/msdata/v1/football"

call() {
  curl -sS --get "${BASE}$1" \
    --header "X-RapidAPI-Key: ${RAPIDAPI_KEY:?Set RAPIDAPI_KEY}" \
    --header "X-RapidAPI-Host: ${HOST}" "${@:2}"
  echo
}

# Today's fixtures (UTC), first 5 rows
call /fixtures/today --data-urlencode "limit=5"

# Matches currently in play
call /extend/api/events/live

# Find a team ID by name
call /search --data-urlencode "q=arsenal" --data-urlencode "type=team"

# With a match ID from the calls above:
# call /event/EVENT_ID/statistics
# call /event/EVENT_ID/lineups
# call /event/EVENT_ID/h2h
# call /event/EVENT_ID/odds/compare
