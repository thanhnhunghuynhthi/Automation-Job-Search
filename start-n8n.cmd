@echo off
setlocal
cd /d "%~dp0"
set "N8N_HOST=localhost"
set "N8N_LISTEN_ADDRESS=127.0.0.1"
set "N8N_PORT=5678"
set "GENERIC_TIMEZONE=Asia/Ho_Chi_Minh"
set "TZ=Asia/Ho_Chi_Minh"
set "N8N_USER_FOLDER=%CD%\.n8n-runtime"
set "N8N_RESTRICT_FILE_ACCESS_TO=%CD%\data"
set "N8N_CONCURRENCY_PRODUCTION_LIMIT=1"
set "N8N_DIAGNOSTICS_ENABLED=false"
npx --yes n8n@2.50.9 start
