@echo off
setlocal enabledelayedexpansion
title Perbaiki Sync Audio (MP3 VBR -> AAC M4A Sample-Exact)

set "SCRIPT_DIR=%~dp0"
set "AUDIO_SRC=%~1"
set "AUDIO_OUT=%SCRIPT_DIR%audio_payung_sync.m4a"

if "%AUDIO_SRC%"=="" (
    for %%F in ("%SCRIPT_DIR%*.mp3" "%SCRIPT_DIR%*.mpeg" "%SCRIPT_DIR%*.wav") do (
        if exist "%%~fF" (
            set "AUDIO_SRC=%%~fF"
            goto :found_src
        )
    )
)
:found_src

if "%AUDIO_SRC%"=="" (
    echo [ERROR] File audio sumber ^(.mp3 / .mpeg / .wav^) tidak ditemukan di folder proyek.
    echo Drag-and-drop file audio kamu ke PERBAIKI_SYNC_AUDIO.bat atau salin ke folder ini.
    pause
    exit /b 1
)
if not exist "%AUDIO_SRC%" (
    echo [ERROR] File audio sumber tidak ditemukan:
    echo %AUDIO_SRC%
    pause
    exit /b 1
)

:: 1. Resolve ffmpeg.exe
set "FFMPEG_BIN=ffmpeg"
where ffmpeg >nul 2>&1
if errorlevel 1 (
    if exist "%LOCALAPPDATA%\Microsoft\WinGet\Links\ffmpeg.exe" (
        set "FFMPEG_BIN=%LOCALAPPDATA%\Microsoft\WinGet\Links\ffmpeg.exe"
        goto :found_ffmpeg
    )
    for /f "delims=" %%E in ('dir /s /b "%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg*\ffmpeg.exe" 2^>nul') do (
        set "FFMPEG_BIN=%%E"
        goto :found_ffmpeg
    )
    echo [ERROR] ffmpeg.exe tidak ditemukan di PATH ataupun WinGet.
    pause
    exit /b 1
)
:found_ffmpeg

echo ============================================================
echo Mengubah VBR MP3 menjadi AAC M4A (+faststart) agar seek
echo di browser Brave 100%% presisi tanpa meleset...
echo ============================================================
"%FFMPEG_BIN%" -y -i "%AUDIO_SRC%" -vn -c:a aac -b:a 192k -ar 44100 -movflags +faststart "%AUDIO_OUT%"

if errorlevel 1 (
    echo [ERROR] Gagal membuat audio_payung_sync.m4a.
    pause
    exit /b 1
)

echo.
echo [BERHASIL] File exact-seek dibuat:
echo %AUDIO_OUT%
echo Membuka index.html sekarang...
start "" "%SCRIPT_DIR%index.html"
exit /b 0
