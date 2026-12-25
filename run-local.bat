@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist node_modules\three (
  echo Устанавливаю зависимости, это займёт пару минут...
  call npm install
)
echo.
echo Сайт откроется на http://localhost:3000 — правки в коде видны сразу, без деплоя.
echo Чтобы остановить, закройте это окно или нажмите Ctrl+C.
echo.
start "" http://localhost:3000
call npm run dev
pause
