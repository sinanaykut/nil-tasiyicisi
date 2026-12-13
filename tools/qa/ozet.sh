#!/usr/bin/env bash
# Run from any directory. Keep verbose output outside the model context.
set -eu
cd "$(dirname "$0")/../.."
mkdir -p dist/qa
log=$(mktemp dist/qa/ozet-XXXXXX)
run_check() {
  echo "--- $*" >>"$log"
  if ! "$@" >>"$log" 2>&1; then
    echo "Başarısız · $*"
    tail -n 12 "$log" | cut -c1-180
    echo "Ayrıntılar · $log"
    exit 1
  fi
}
run_check ./build.sh
run_check git diff --check HEAD
if (( $# == 0 )); then
  set -- tools/qa/test-{storage,run-status,trade-ux}.js tools/qa/test-*.cjs
fi
for test_file in "$@"; do
  run_check node "$test_file"
done
printf 'Derleme ve %s test dosyası geçti · %s bayt günlük · %s\n' "$#" "$(wc -c < "$log")" "$log"
