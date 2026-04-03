#!/bin/bash
set -x
LOGFILE="/root/.openclaw/workspace/poemcloud/pure-wasm/build_$(date +%Y%m%d_%H%M%S).log"
echo "=== poemcloud build started: $(date) ===" | tee "$LOGFILE"

echo "[1/8] ENV check..." | tee -a "$LOGFILE"
source ~/.cargo/env 2>&1 | tee -a "$LOGFILE"
which wasm-pack 2>&1 | tee -a "$LOGFILE"
wasm-pack --version 2>&1 | tee -a "$LOGFILE"

echo "[2/8] Rust target check..." | tee -a "$LOGFILE"
source ~/.cargo/env && rustup target list --installed 2>&1 | grep wasm | tee -a "$LOGFILE"

echo "[3/8] Cargo check..." | tee -a "$LOGFILE"
source ~/.cargo/env && cargo --version 2>&1 | tee -a "$LOGFILE"

echo "[4/8] Old pkg backup..." | tee -a "$LOGFILE"
if [ -d /root/.openclaw/workspace/poemcloud/pure-wasm/pkg ]; then
  cp -r /root/.openclaw/workspace/poemcloud/pure-wasm/pkg /root/.openclaw/workspace/poemcloud/pure-wasm/pkg.bak.$(date +%Y%m%d%H%M%S) 2>&1 | tee -a "$LOGFILE"
  echo "Backup done" | tee -a "$LOGFILE"
fi

echo "[5/8] Cargo clean..." | tee -a "$LOGFILE"
source ~/.cargo/env && cd /root/.openclaw/workspace/poemcloud/pure-wasm && cargo clean 2>&1 | tee -a "$LOGFILE"

echo "[6/8] wasm-pack build... (START: $(date))" | tee -a "$LOGFILE"
source ~/.cargo/env && cd /root/.openclaw/workspace/poemcloud/pure-wasm && wasm-pack build --target web --out-dir pkg 2>&1 | tee -a "$LOGFILE"
BUILD_STATUS=$?
echo "wasm-pack exit code: $BUILD_STATUS" | tee -a "$LOGFILE"
echo "wasm-pack done: $(date)" | tee -a "$LOGFILE"

echo "[7/8] Output check..." | tee -a "$LOGFILE"
ls -la /root/.openclaw/workspace/poemcloud/pure-wasm/pkg/ 2>&1 | tee -a "$LOGFILE"

echo "[8/8] Svelte build..." | tee -a "$LOGFILE"
cd /root/.openclaw/workspace/poemcloud/pure-wasm/front-new && npm run build 2>&1 | tee -a "$LOGFILE"
SVELTE_STATUS=$?
echo "Svelte build exit code: $SVELTE_STATUS" | tee -a "$LOGFILE"

echo "=== ALL DONE: $(date) ===" | tee -a "$LOGFILE"
echo "Log: $LOGFILE"
exit 0
