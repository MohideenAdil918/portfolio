#!/bin/bash
# Open parthh.in with the devtools-guard module stubbed out.
# Usage: bash guard-bypass.sh
set -e
agent-browser network route "https://parthh.in/assets/disable-devtool.min-hgrmW39O.js" --body 'export default function(){}'
agent-browser open https://parthh.in/
agent-browser wait --load networkidle
agent-browser wait 2000
PILLS=$(agent-browser eval "document.querySelectorAll('a.nav-pill').length")
echo "nav-pills found: $PILLS"
if [ "$PILLS" = "0" ]; then
  echo "guard may be active, reloading once more..."
  agent-browser open https://parthh.in/
  agent-browser wait --load networkidle
  agent-browser wait 2000
  agent-browser eval "document.querySelectorAll('a.nav-pill').length"
fi
