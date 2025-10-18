#!/bin/bash
# Usage: ./ssh_keygen.sh <target_directory>
# Example: ./ssh_keygen.sh /home/user/ssh_keys

TARGET_DIR=$1

if [ -z "$TARGET_DIR" ]; then
  echo "Usage: $0 <target_directory>"
  exit 1
fi

mkdir -p "$TARGET_DIR"

KEY_PATH="$TARGET_DIR/id_rsa"

if [ -f "$KEY_PATH" ]; then
  echo "SSH key already exists at $KEY_PATH"
else
  ssh-keygen -t rsa -b 4096 -f "$KEY_PATH" -N "" -q
  echo "SSH key generated at $KEY_PATH"
fi

echo "Public key:"
cat "${KEY_PATH}.pub"
