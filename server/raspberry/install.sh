#!/usr/bin/env bash
# Raspberry Pi'de Şehir Hatları tarifesini her gece okuyup Worker'a gönderen cron görevini kurar.
# Kaldırmak için: server/raspberry/uninstall.sh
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

# Gece, sitede az kişi varken. Saat Pi'nin saat dilimine göre: Europe/London'da 01:30,
# yani İstanbul'da kışın 04:30, yazın 05:30. Tam saat önemli değil, sabahki kontrolden (08:41) önce olsun yeter.
JOB="30 1 * * * cd '$SERVER_DIR' && PATH='$NODE_DIR:/usr/bin:/bin' '$NPM' run --silent push:sehir-hatlari >> '$LOG' 2>&1 $TAG"

{ crontab -l 2>/dev/null | grep -v "$TAG" || true; echo "$JOB"; } | crontab -
echo "Kuruldu: her gün 01:30 (Pi saatiyle). Kayıtlar: $LOG"
