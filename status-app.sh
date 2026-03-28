#!/bin/bash

# Atelier Backend - Application Status Script
# This script checks if the application is running

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="$APP_DIR/app.pid"
LOG_FILE="$APP_DIR/logs/app.log"

if [ ! -f "$PID_FILE" ]; then
    echo "Application is NOT running (no PID file found)."
    exit 1
fi

APP_PID=$(cat "$PID_FILE")

if kill -0 "$APP_PID" 2>/dev/null; then
    echo "✓ Application is RUNNING"
    echo "  PID: $APP_PID"
    echo "  Log file: $LOG_FILE"
    echo ""
    echo "Recent logs:"
    tail -5 "$LOG_FILE"
    exit 0
else
    echo "Application is NOT running (PID $APP_PID not found)."
    echo "Cleaning up stale PID file..."
    rm -f "$PID_FILE"
    exit 1
fi
