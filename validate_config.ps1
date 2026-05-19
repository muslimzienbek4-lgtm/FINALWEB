Write-Host "Starting configuration validation..."

Write-Host "Checking docker-compose.yml..."
docker-compose config > $null

if ($LASTEXITCODE -eq 0) {
    Write-Host "Docker Compose configuration is valid."
} else {
    Write-Host "Docker Compose configuration has errors."
    exit 1
}

Write-Host "Checking Prometheus configuration..."
if (Test-Path ".\monitoring\prometheus.yml") {
    Write-Host "prometheus.yml found."
} else {
    Write-Host "prometheus.yml missing."
    exit 1
}

Write-Host "Checking alert rules..."
if (Test-Path ".\monitoring\alert_rules.yml") {
    Write-Host "alert_rules.yml found."
} else {
    Write-Host "alert_rules.yml missing."
    exit 1
}

Write-Host "Checking Terraform files..."
if ((Test-Path ".\terraform\main.tf") -and (Test-Path ".\terraform\variables.tf") -and (Test-Path ".\terraform\outputs.tf")) {
    Write-Host "Terraform files found."
} else {
    Write-Host "Terraform files missing."
    exit 1
}

Write-Host "Configuration validation completed successfully."