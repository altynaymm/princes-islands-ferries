#!/usr/bin/env bash
# install.sh'in kurduğu cron görevini kaldırır.
set -euo pipefail
{ crontab -l 2>/dev/null | grep -v "# adalar-vapur" || true; } | crontab -
echo "Kaldırıldı."
