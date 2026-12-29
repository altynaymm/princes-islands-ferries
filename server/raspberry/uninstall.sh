#!/usr/bin/env bash
# Removes the cron job installed by install.sh.
set -euo pipefail
{ crontab -l 2>/dev/null | grep -v "# adalar-vapur" || true; } | crontab -
echo "Kaldırıldı."
