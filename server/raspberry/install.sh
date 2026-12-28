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

# cron saatleri cihazın saat dilimine göre çalışır.
if [[ "$(timedatectl show -p Timezone --value)" != "Europe/Istanbul" ]]; then
  echo "Saat dilimi İstanbul değil. Önce: sudo timedatectl set-timezone Europe/Istanbul" >&2
  exit 1
fi

NPM="$(command -v npm)"
NODE_DIR="$(dirname "$(command -v node)")"

# Gece, sitede az kişi varken: her gün 04:30.
JOB="30 4 * * * cd '$SERVER_DIR' && PATH='$NODE_DIR:/usr/bin:/bin' '$NPM' run --silent push:sehir-hatlari >> '$LOG' 2>&1 $TAG"

{ crontab -l 2>/dev/null | grep -v "$TAG" || true; echo "$JOB"; } | crontab -
echo "Kuruldu: her gün 04:30. Kayıtlar: $LOG"
