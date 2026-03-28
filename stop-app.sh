#!/bin/bash

# Atelier Backend - Stop Application Script
# This script gracefully stops the running application

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="$APP_DIR/app.pid"
LOG_FILE="$APP_DIR/logs/app.log"

# Timestamp function for logging
log_message() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

if [ ! -f "$PID_FILE" ]; then
    log_message "Application is not running (PID file not found)."
    exit 0
fi

APP_PID=$(cat "$PID_FILE")

if ! kill -0 "$APP_PID" 2>/dev/null; then
    log_message "Application with PID $APP_PID is not running."
    rm -f "$PID_FILE"
    exit 0
fi

log_message "Stopping application with PID: $APP_PID..."

# Gracefully terminate the process
kill "$APP_PID"

# Wait up to 10 seconds for graceful shutdown
for i in {1..10}; do
    if ! kill -0 "$APP_PID" 2>/dev/null; then
        log_message "✓ Application stopped gracefully."
        rm -f "$PID_FILE"
        exit 0
    fi
    sleep 1
done

# Force kill if still running
log_message "Graceful shutdown timeout, forcing termination..."
kill -9 "$APP_PID"

log_message "✓ Application force terminated."
rm -f "$PID_FILE"
exit 0
