#!/usr/bin/env bash
# Installs the cron job that reads the Şehir Hatları timetable every night on the Raspberry Pi and sends it to the Worker.
# To remove it: server/raspberry/uninstall.sh
set -euo pipefail

SERVER_DIR="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="$HOME/.config/adalar-vapur.env"
LOG="$HOME/adalar-vapur.log"
TAG="# adalar-vapur"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Önce $ENV_FILE dosyasını oluştur (SITE_URL ve INGEST_TOKEN)." >&2
  exit 1
fi

NPM="$(command -v npm)"
NODE_DIR="$(dirname "$(command -v node)")"

# At night, when few people use the site. The time is in the Pi's time zone: 01:30 in Europe/London,
# i.e. 04:30 in Istanbul in winter, 05:30 in summer. The exact time doesn't matter as long as it's before the morning check (08:41).
JOB="30 1 * * * cd '$SERVER_DIR' && PATH='$NODE_DIR:/usr/bin:/bin' '$NPM' run --silent push:sehir-hatlari >> '$LOG' 2>&1 $TAG"

{ crontab -l 2>/dev/null | grep -v "$TAG" || true; echo "$JOB"; } | crontab -
echo "Kuruldu: her gün 01:30 (Pi saatiyle). Kayıtlar: $LOG"
