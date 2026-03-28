#!/bin/bash

# Atelier Backend - Start Application Script
# This script starts the application and keeps it running in the background

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG_FILE="$APP_DIR/logs/app.log"
PID_FILE="$APP_DIR/app.pid"
LOGS_DIR="$APP_DIR/logs"

# Create logs directory if it doesn't exist
mkdir -p "$LOGS_DIR"

# Timestamp function for logging
log_message() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# Check if application is already running
if [ -f "$PID_FILE" ]; then
    OLD_PID=$(cat "$PID_FILE")
    if kill -0 "$OLD_PID" 2>/dev/null; then
        log_message "Application is already running with PID: $OLD_PID"
        exit 0
    else
        log_message "Stale PID file found, cleaning up..."
        rm -f "$PID_FILE"
    fi
fi

log_message "Starting Atelier Backend Application..."

# Navigate to app directory
cd "$APP_DIR" || exit 1

# Option 1: Production mode (recommended for servers)
# Builds the application first, then starts it
log_message "Building application..."
npm run build >> "$LOG_FILE" 2>&1

if [ $? -ne 0 ]; then
    log_message "ERROR: Build failed. Check $LOG_FILE for details."
    exit 1
fi

log_message "Starting application with npm start:prod..."

# Start the application using nohup so it persists after terminal exit
nohup npm run start:prod >> "$LOG_FILE" 2>&1 &

# Save the PID
echo $! > "$PID_FILE"
APP_PID=$(cat "$PID_FILE")

# Wait a moment and check if process started successfully
sleep 2

if kill -0 "$APP_PID" 2>/dev/null; then
    log_message "✓ Application started successfully with PID: $APP_PID"
    log_message "✓ Application is running in the background"
    log_message "✓ Logs are being written to: $LOG_FILE"
    log_message "To view logs: tail -f $LOG_FILE"
    log_message "To stop the application: kill $APP_PID or use stop-app.sh"
    exit 0
else
    log_message "ERROR: Failed to start application. Check $LOG_FILE for details."
    exit 1
fi
