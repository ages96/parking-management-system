#!/bin/bash
# Usage: ./file_search.sh <directory> <extension>
# Example: ./file_search.sh /home/user txt

DIRECTORY=$1
EXTENSION=$2

if [ -z "$DIRECTORY" ] || [ -z "$EXTENSION" ]; then
  echo "Usage: $0 <directory> <extension>"
  exit 1
fi

if [ ! -d "$DIRECTORY" ]; then
  echo "Error: Directory not found!"
  exit 1
fi

echo "Searching for *.$EXTENSION files in $DIRECTORY ..."
find "$DIRECTORY" -type f -name "*.$EXTENSION"
