#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"

evidence="$PWD/Evidence"
mkdir -p "$evidence"

printf '\nInstalling locked project dependencies and building the portfolio…\n'
npm ci
npm run build

printf '\nRunning unit tests…\n'
node --test tests/contact.test.js 2>&1 | tee "$evidence/Unit_Tests.txt"

printf '\nRunning backend tests…\n'
if ! npm test 2>&1 | tee "$evidence/API_Tests.txt"; then
  printf '\nBackend tests did not finish successfully. See Evidence/API_Tests.txt.\n'
fi

url='http://127.0.0.1:3003'
if curl --silent --max-time 2 --output /dev/null "$url"; then
  printf '\nPort 3003 already has a service. Stop that service before starting this preview.\n' >&2
  exit 1
fi

printf '\nStarting the portfolio with a disposable local database…\n'
node scripts/preview-lab.js > "$evidence/Local_Server.txt" 2>&1 &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
ready=false
for ((attempt = 0; attempt < 120; attempt++)); do
  if curl --noproxy '*' --silent --fail "$url/api/health" > "$evidence/Local_Health.json"; then
    ready=true
    break
  fi
  if ! kill -0 "$server_pid" 2>/dev/null; then
    break
  fi
  sleep 1
done
if [[ "$ready" != true ]]; then
  printf '\nLocal preview could not start. See Evidence/Local_Server.txt.\n' >&2
  exit 1
fi

printf '\nLocal portfolio is ready at %s\n' "$url"
open "$url" || true
printf '\nInstalling or launching Cypress from npm and running the browser tests…\n'
if ! CYPRESS_BASE_URL="$url" npx --yes cypress run \
  --config "screenshotsFolder=Evidence/Cypress_Screenshots,videosFolder=Evidence/Cypress_Videos" \
  2>&1 | tee "$evidence/Cypress_Run.txt"; then
  printf '\nCypress did not finish successfully. See Evidence/Cypress_Run.txt.\n'
fi
printf '\nLocal portfolio is still running at %s. Press Control+C here when done.\n' "$url"
wait "$server_pid"
