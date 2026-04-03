#!/bin/bash
LOGFILE="/root/.openclaw/workspace/poemcloud/pure-wasm/build_inc_$(date +%Y%m%d_%H%M%S).log"
echo "=== poemcloud incremental build: $(date) ===" | tee "$LOGFILE"

echo "[1/5] wasm-pack build (no clean)..." | tee -a "$LOGFILE"
source ~/.cargo/env && cd /root/.openclaw/workspace/poemcloud/pure-wasm && wasm-pack build --target web --out-dir pkg 2>&1 | tee -a "$LOGFILE"
BUILD_STATUS=$?
echo "wasm-pack exit: $BUILD_STATUS" | tee -a "$LOGFILE"
echo "Done: $(date)" | tee -a "$LOGFILE"

echo "[2/5] Copy wasm to front-new..." | tee -a "$LOGFILE"
cp /root/.openclaw/workspace/poemcloud/pure-wasm/pkg/* /root/.openclaw/workspace/poemcloud/pure-wasm/front-new/src/lib/pkg/ 2>&1 | tee -a "$LOGFILE"

echo "[3/5] Svelte build..." | tee -a "$LOGFILE"
cd /root/.openclaw/workspace/poemcloud/pure-wasm/front-new && npm run build 2>&1 | tee -a "$LOGFILE"
SVELTE_STATUS=$?
echo "Svelte exit: $SVELTE_STATUS" | tee -a "$LOGFILE"

echo "[4/5] Deploy to nginx..." | tee -a "$LOGFILE"
rm -rf /var/www/html/poemcloud && cp -r /root/.openclaw/workspace/poemcloud/pure-wasm/front-new/dist /var/www/html/poemcloud 2>&1 | tee -a "$LOGFILE"

echo "[5/5] FTP sync..." | tee -a "$LOGFILE"
cd /var/www/html/poemcloud && for file in $(find . -type f); do
  curl -k --ftp-ssl -u "clawbfp:ky61AQHcNtDB" --ftp-create-dirs -T "$file" "ftp://foo.run:21/poemcloud/$file" 2>/dev/null &
done
wait
echo "FTP done: $(date)" | tee -a "$LOGFILE"

echo "=== ALL DONE: $(date) ===" | tee -a "$LOGFILE"
echo "Log: $LOGFILE"
