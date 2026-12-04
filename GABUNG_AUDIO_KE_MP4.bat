@echo off
setlocal enabledelayedexpansion
title TikTok 9:16 MP4 Muxer - Payung Teduh

set "SCRIPT_DIR=%~dp0"
set "SYNC_AUDIO=%SCRIPT_DIR%audio_payung_sync.m4a"
set "JOINED_AUDIO=%SYNC_AUDIO%"
if exist "%SCRIPT_DIR%audio_payung_viral_populer.m4a" set "JOINED_AUDIO=%SCRIPT_DIR%audio_payung_viral_populer.m4a"
set "AUDIO_FILE=%JOINED_AUDIO%"
set "START_SEC=0"
set "OUTPUT_VID=%SCRIPT_DIR%TikTok_PayungTeduh_9x16_FINAL.mp4"

:: 1. Resolve ffmpeg executable
set "FFMPEG_BIN=ffmpeg"
where ffmpeg >nul 2>&1
if errorlevel 1 (
    for /f "delims=" %%E in ('dir /s /b "%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg*\ffmpeg.exe" 2^>nul') do (
        set "FFMPEG_BIN=%%E"
        goto :found_ffmpeg
    )
    echo [ERROR] ffmpeg.exe tidak ditemukan di PATH.
    pause
    exit /b 1
)
:found_ffmpeg

:: 2. Resolve input video (drag-and-drop argument or latest download)
set "INPUT_VID=%~1"
if "%INPUT_VID%"=="" (
    for /f "delims=" %%F in ('dir /b /a-d /o-d "%USERPROFILE%\Downloads\PayungTeduh_Untuk_Perempuan_*.*" 2^>nul') do (
        set "INPUT_VID=%USERPROFILE%\Downloads\%%F"
        goto :found_vid
    )
)
:found_vid

if "%INPUT_VID%"=="" (
    echo [ERROR] Video hasil export belum ditemukan di folder Downloads.
    echo Buka index.html -> klik "Simpan MP4" terlebih dahulu, atau drag-and-drop file video ke file .bat ini.
    pause
    exit /b 1
)

if not exist "%INPUT_VID%" (
    echo [ERROR] File video tidak ditemukan: "%INPUT_VID%"
    pause
    exit /b 1
)

:: 3. Detect cut audio file, start offset & target scale from filename
echo %INPUT_VID% | findstr /I "cut1" >nul && (set "AUDIO_FILE=%JOINED_AUDIO%" & set "START_SEC=0")
echo %INPUT_VID% | findstr /I "cut2" >nul && (set "AUDIO_FILE=%SYNC_AUDIO%" & set "START_SEC=98.00")
echo %INPUT_VID% | findstr /I "cut3" >nul && (set "AUDIO_FILE=%SYNC_AUDIO%" & set "START_SEC=32.80")
echo %INPUT_VID% | findstr /I "cut4" >nul && (set "AUDIO_FILE=%SYNC_AUDIO%" & set "START_SEC=228.50")
echo %INPUT_VID% | findstr /I "full" >nul && (set "AUDIO_FILE=%SYNC_AUDIO%" & set "START_SEC=0")

if not exist "%AUDIO_FILE%" (
    echo [ERROR] File audio tidak ditemukan: "%AUDIO_FILE%"
    pause
    exit /b 1
)

set "VF_SCALE=scale=1080:1920:flags=lanczos"
echo %INPUT_VID% | findstr /I "16x9" >nul && set "VF_SCALE=scale=1920:1080:flags=lanczos"
echo %INPUT_VID% | findstr /I "1x1" >nul && set "VF_SCALE=scale=1080:1080:flags=lanczos"

echo ============================================================
echo Input Video : %INPUT_VID%
echo Audio File  : %AUDIO_FILE%
echo Audio Start : %START_SEC% detik
echo Output MP4  : %OUTPUT_VID%
echo ============================================================

"%FFMPEG_BIN%" -y -i "%INPUT_VID%" -ss %START_SEC% -i "%AUDIO_FILE%" -map 0:v:0 -map 1:a:0 -vf "%VF_SCALE%,format=yuv420p" -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -movflags +faststart -shortest "%OUTPUT_VID%"

if errorlevel 1 (
    echo [ERROR] Proses FFmpeg gagal.
    pause
    exit /b 1
)

echo.
echo [SELESAI] Video MP4 siap upload TikTok:
echo %OUTPUT_VID%
explorer /select,"%OUTPUT_VID%"
pause
