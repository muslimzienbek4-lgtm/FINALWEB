Write-Host "Starting load simulation..."

for ($i = 1; $i -le 50; $i++) {
    try {
        Invoke-RestMethod -Uri "http://localhost:4001/health" | Out-Null
        Invoke-RestMethod -Uri "http://localhost:4002/health" | Out-Null
        Invoke-RestMethod -Uri "http://localhost:4003/health" | Out-Null
        Invoke-RestMethod -Uri "http://localhost:4004/health" | Out-Null
        Invoke-RestMethod -Uri "http://localhost:4005/health" | Out-Null

        Write-Host "Request batch $i completed successfully."
    } catch {
        Write-Host "Request batch $i failed."
    }
}

Write-Host "Load simulation completed."