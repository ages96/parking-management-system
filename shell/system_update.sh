#!/bin/bash
# Usage: sudo ./system_update.sh

LOGFILE="/var/log/system_update.log"
DATE=$(date "+%Y-%m-%d %H:%M:%S")

echo "[$DATE] Starting system update..." | tee -a "$LOGFILE"

if command -v apt &> /dev/null; then
  sudo apt update -y && sudo apt upgrade -y | tee -a "$LOGFILE"
elif command -v yum &> /dev/null; then
  sudo yum update -y | tee -a "$LOGFILE"
elif command -v dnf &> /dev/null; then
  sudo dnf upgrade -y | tee -a "$LOGFILE"
else
  echo "Unsupported package manager" | tee -a "$LOGFILE"
  exit 1
fi

echo "[$DATE] System update completed successfully." | tee -a "$LOGFILE"
