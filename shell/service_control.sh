#!/bin/bash
# Usage: ./service_control.sh <action> <service_name>
# Example: ./service_control.sh status nginx

ACTION=$1
SERVICE=$2

if [ -z "$ACTION" ] || [ -z "$SERVICE" ]; then
  echo "Usage: $0 <start|stop|status> <service_name>"
  exit 1
fi

case $ACTION in
  start)
    sudo systemctl start "$SERVICE"
    echo "Service $SERVICE started."
    ;;
  stop)
    sudo systemctl stop "$SERVICE"
    echo "Service $SERVICE stopped."
    ;;
  status)
    sudo systemctl status "$SERVICE"
    ;;
  *)
    echo "Invalid action. Use: start | stop | status"
    exit 1
    ;;
esac
