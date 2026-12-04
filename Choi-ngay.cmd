@echo off
setlocal
set "TEMPLE_GAME_DIR=%~dp0"
cd /d "%TEMPLE_GAME_DIR%"
for %%F in (launch.cjs server.cjs auth.cjs storage-health.cjs package.json dist\index.html dist\core.js dist\presence.js dist\world.js dist\world3d.js dist\poses.js dist\vendor\three.min.js dist\storage.js dist\account-rules.js dist\auth-ui.js dist\boot.js dist\style.css dist\ui3d.css) do if not exist "%TEMPLE_GAME_DIR%%%F" goto missing_files
where node >nul 2>nul
if not errorlevel 1 (
  node "%TEMPLE_GAME_DIR%launch.cjs"
) else (
  powershell.exe -NoProfile -Command "$templeNode = Get-AppxPackage -Name 'OpenAI.CodexPrimaryRuntime*' | Sort-Object Version -Descending | ForEach-Object { Join-Path $_.InstallLocation 'dependencies\node\bin\node.exe' } | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1; if (-not $templeNode) { Write-Host 'Can Node.js 18+ hoac Codex runtime de luu game tren may.'; exit 1 }; & $templeNode (Join-Path (Get-Location) 'launch.cjs'); exit $LASTEXITCODE"
)
if errorlevel 1 pause
exit /b

:missing_files
echo.
echo KHONG THE MO GAME: thu muc chua du tep.
echo Ban co the dang mo Choi-ngay.cmd ngay ben trong file ZIP.
echo.
echo 1. Dong cua so nay.
echo 2. Nhan chuot phai vao file ZIP, chon Extract All / Giai nen tat ca.
echo 3. Mo thu muc da giai nen, vao di-chua-online, chay Choi-ngay.cmd.
echo.
echo Can giu nguyen ca thu muc game; khong chi sao chep rieng file CMD.
echo Thu muc hien tai: "%TEMPLE_GAME_DIR%"
echo.
pause
exit /b 2
