# Script AFK PRO (STABLE - 5 Menit)
# 1. 'Ctrl + Enter' setiap 10 detik (Auto-Accept Perubahan)
# 2. 'lanjutkan' setiap 5 menit (Anti-Idle / Auto-Continue)

$wshell = New-Object -ComObject wscript.shell

Write-Host "=== AFK MODE PRO (STABLE) ===" -ForegroundColor Green
Write-Host ">>> Tekan Ctrl+C untuk STOP."
Write-Host ">>> Wajib FOKUS di Editor/Chat." -ForegroundColor Yellow

# Waktu persiapan 5 detik
Start-Sleep -Seconds 5

$counter = 0

while ($true) {
    # 1. AUTO ACCEPT (Ctrl + Enter) setiap 10 detik
    $wshell.SendKeys("^{ENTER}")
    
    # 2. AUTO CONTINUE (lanjutkan) setiap 30 x 10 detik = 300 detik (5 menit)
    if ($counter -ge 30) {
        $wshell.SendKeys("lanjutkan")
        Start-Sleep -Milliseconds 500
        $wshell.SendKeys("{ENTER}")
        
        $ts = Get-Date -Format 'HH:mm:ss'
        Write-Host "[$ts] Sent: lanjutkan (Triggeered)" -ForegroundColor Cyan
        $counter = 0
    } else {
        # Visual progress (titik per 10 detik)
        Write-Host "." -NoNewline -ForegroundColor Gray
    }

    $counter++
    Start-Sleep -Seconds 10
}
