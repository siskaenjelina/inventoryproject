@echo off
set "BACKUP_DIR=C:\xampp\mysql\auto_backups"
if not exist "%BACKUP_DIR%" mkdir "%BACKUP_DIR%"
set "BACKUP_FILE=%BACKUP_DIR%\backup_inventorisparepart_%DATE:~10,4%%DATE:~4,2%%DATE:~7,2%.sql"
echo ==============================================
echo   MEMBUAT BACKUP DATABASE MYSQL XAMPP
echo ==============================================
echo Menyimpan ke: %BACKUP_FILE% ...
"C:\xampp\mysql\bin\mysqldump.exe" -u root --databases inventorisparepart perpustakaan db_mahasiswa buah db_buah > "%BACKUP_FILE%" 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Backup database BERHASIL disimpan!
) else (
    echo [INFO] Jika MySQL belum menyala, silakan klik Start di XAMPP terlebih dahulu.
)
echo.
pause
