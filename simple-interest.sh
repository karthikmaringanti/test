#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 3 ]; then
  echo "Usage: $0 <principal> <rate_percent> <time_years>"
  exit 1
fi

p="$1"
r="$2"
t="$3"

interest=$(awk -v p="$p" -v r="$r" -v t="$t" 'BEGIN { printf "%.2f", (p * r * t) / 100 }')
 total=$(awk -v p="$p" -v i="$interest" 'BEGIN { printf "%.2f", p + i }')

echo "Principal: $p"
echo "Rate (%): $r"
echo "Time (years): $t"
echo "Simple interest: $interest"
echo "Total amount: $total"