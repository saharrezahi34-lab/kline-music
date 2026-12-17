# Kline Music — Prepare Final Evidence
# Downloads local stock photos and captures four After screenshots.

$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot

$downloadScript = Join-Path $PSScriptRoot 'download-stock-images.ps1'
$captureScript = Join-Path $PSScriptRoot 'capture-after-screenshots.ps1'

try {
    Write-Host ''
    Write-Host 'KLINE MUSIC — FINAL EVIDENCE PREPARATION' -ForegroundColor Cyan
    Write-Host "Project: $projectRoot" -ForegroundColor Gray

    # Verify required scripts exist before starting.
    if (-not (Test-Path -LiteralPath $downloadScript -PathType Leaf)) {
        throw "Required script not found: $downloadScript"
    }

    if (-not (Test-Path -LiteralPath $captureScript -PathType Leaf)) {
        throw "Required script not found: $captureScript"
    }

    # Step 1: Download and localize stock photographs.
    Write-Host ''
    Write-Host 'Step 1/2: Downloading and localizing stock photographs...' -ForegroundColor Cyan

    & $downloadScript

    if (-not $?) {
        throw 'The stock-photo download script did not complete successfully.'
    }

    Write-Host 'Stock-photo script completed.' -ForegroundColor Green

    # Step 2: Capture the four required screenshots.
    Write-Host ''
    Write-Host 'Step 2/2: Capturing Home and Rentals desktop/mobile screenshots...' -ForegroundColor Cyan

    & $captureScript

    if (-not $?) {
        throw 'The screenshot capture script did not complete successfully.'
    }

    Write-Host ''
    Write-Host 'Both preparation scripts completed successfully.' -ForegroundColor Green
    Write-Host 'Please verify the downloaded images and all four screenshots before submission.' -ForegroundColor Yellow
}
catch {
    Write-Host ''
    Write-Host 'PREPARATION FAILED' -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    throw
}