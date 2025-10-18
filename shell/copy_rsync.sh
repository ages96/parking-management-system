#!/bin/bash
# Usage: ./copy_rsync.sh <file_source> <username> <ip_address>
# Example: ./copy_rsync.sh data.txt user 192.168.1.10

SOURCE_FILE=$1
USERNAME=$2
IP=$3

if [ -z "$SOURCE_FILE" ] || [ -z "$USERNAME" ] || [ -z "$IP" ]; then
  echo "Usage: $0 <file_source> <username> <ip_address>"
  exit 1
fi

if [ ! -f "$SOURCE_FILE" ]; then
  echo "Error: File not found!"
  exit 1
fi

rsync -avz "$SOURCE_FILE" "$USERNAME@$IP:~/"
if [ $? -eq 0 ]; then
  echo "File successfully copied using rsync to $USERNAME@$IP"
else
  echo "Rsync transfer failed."
fi
