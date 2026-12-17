# Kline Music — Capture Final After Screenshots
# Captures Home and Rentals in desktop and mobile viewports.

$ErrorActionPreference = 'Stop'

# --------------------------------------------------
# 1. Project paths
# --------------------------------------------------

$projectRoot = Split-Path -Parent $PSScriptRoot
$afterFolder = Join-Path $projectRoot 'Screenshot\After'

$requiredPages = @(
    (Join-Path $projectRoot 'index.html'),
    (Join-Path $projectRoot 'rentals.html')
)

New-Item -ItemType Directory -Force -Path $afterFolder | Out-Null

Write-Host ''
Write-Host 'KLINE MUSIC — AFTER SCREENSHOT CAPTURE' -ForegroundColor Cyan
Write-Host "Project: $projectRoot" -ForegroundColor Gray

# --------------------------------------------------
# 2. Verify required HTML pages
# --------------------------------------------------

foreach ($page in $requiredPages) {
    if (-not (Test-Path -LiteralPath $page -PathType Leaf)) {
        throw "Required HTML page not found: $page"
    }
}

# --------------------------------------------------
# 3. Locate Google Chrome
# --------------------------------------------------

$chromeCandidates = @()

if ($env:ProgramFiles) {
    $chromeCandidates += Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'
}

if (${env:ProgramFiles(x86)}) {
    $chromeCandidates += Join-Path ${env:ProgramFiles(x86)} 'Google\Chrome\Application\chrome.exe'
}

if ($env:LocalAppData) {
    $chromeCandidates += Join-Path $env:LocalAppData 'Google\Chrome\Application\chrome.exe'
}

$chrome = $chromeCandidates |
    Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } |
    Select-Object -First 1

if (-not $chrome) {
    $chromeCommand = Get-Command chrome.exe -ErrorAction SilentlyContinue

    if ($chromeCommand) {
        $chrome = $chromeCommand.Source
    }
}

if (-not $chrome) {
    throw 'Google Chrome was not found. Install Chrome or add chrome.exe to PATH.'
}

Write-Host "Chrome: $chrome" -ForegroundColor Green

# --------------------------------------------------
# 4. Locate Python
# --------------------------------------------------

$pythonCommand = Get-Command python.exe -ErrorAction SilentlyContinue

if (-not $pythonCommand) {
    throw 'Python was not found. Install Python 3 and add python.exe to PATH.'
}

$python = $pythonCommand.Source

$pythonVersion = & $python --version 2>&1

if ($LASTEXITCODE -ne 0) {
    throw 'Python could not be started.'
}

Write-Host "Python: $pythonVersion" -ForegroundColor Green

# --------------------------------------------------
# 5. Check local server port
# --------------------------------------------------

$port = 8765
$portListener = $null

try {
    $portListener = New-Object System.Net.Sockets.TcpListener(
        [System.Net.IPAddress]::Loopback,
        $port
    )

    $portListener.Start()
}
catch {
    throw "Port $port is already in use. Close the application using it and try again."
}
finally {
    if ($portListener) {
        $portListener.Stop()
    }
}

# --------------------------------------------------
# 6. Start local development server
# --------------------------------------------------

$server = $null
$profileFolder = Join-Path $env:TEMP (
    'KlineChrome-' + [guid]::NewGuid().ToString('N')
)

New-Item -ItemType Directory -Force -Path $profileFolder | Out-Null

try {

    Write-Host ''
    Write-Host 'Starting local website server...' -ForegroundColor Cyan

    $server = Start-Process `
        -FilePath $python `
        -ArgumentList @(
            '-m',
            'http.server',
            "$port",
            '--bind',
            '127.0.0.1'
        ) `
        -WorkingDirectory $projectRoot `
        -WindowStyle Hidden `
        -PassThru

    $baseUrl = "http://127.0.0.1:$port"

    # Wait until the server actually responds.
    $serverReady = $false

    for ($attempt = 1; $attempt -le 20; $attempt++) {

        if ($server.HasExited) {
            throw 'The local Python server stopped unexpectedly.'
        }

        try {
            $response = Invoke-WebRequest `
                -Uri "$baseUrl/" `
                -UseBasicParsing `
                -TimeoutSec 2

            if ($response.StatusCode -eq 200) {
                $serverReady = $true
                break
            }
        }
        catch {
            Start-Sleep -Milliseconds 500
        }
    }

    if (-not $serverReady) {
        throw 'The local website server did not become ready.'
    }

    Write-Host 'Local website server is ready.' -ForegroundColor Green

    # --------------------------------------------------
    # 7. Define screenshot configurations
    # --------------------------------------------------

    $captures = @(
        @{
            Name = 'Home-Desktop.png'
            Page = 'index.html'
            Width = 1440
            Height = 900
        },
        @{
            Name = 'Home-Mobile.png'
            Page = 'index.html'
            Width = 390
            Height = 844
        },
        @{
            Name = 'Rentals-Desktop.png'
            Page = 'rentals.html'
            Width = 1440
            Height = 900
        },
        @{
            Name = 'Rentals-Mobile.png'
            Page = 'rentals.html'
            Width = 390
            Height = 844
        }
    )

    # --------------------------------------------------
    # 8. Capture screenshots
    # --------------------------------------------------

    $successCount = 0

    foreach ($capture in $captures) {

        $output = Join-Path $afterFolder $capture.Name
        $url = "$baseUrl/$($capture.Page)"

        Write-Host ''
        Write-Host "Capturing $($capture.Name)..." -ForegroundColor Cyan

        if (Test-Path -LiteralPath $output) {
            Remove-Item -LiteralPath $output -Force
        }

        $arguments = @(
            '--headless=new',
            '--disable-gpu',
            '--hide-scrollbars',
            '--no-first-run',
            '--no-default-browser-check',
            '--force-device-scale-factor=1',
            "--window-size=$($capture.Width),$($capture.Height)",
            '--virtual-time-budget=12000',
            '--run-all-compositor-stages-before-draw',
            "--user-data-dir=`"$profileFolder`"",
            "--screenshot=`"$output`"",
            $url
        )

        $browser = Start-Process `
            -FilePath $chrome `
            -ArgumentList ($arguments -join ' ') `
            -Wait `
            -PassThru

        if ($browser.ExitCode -ne 0) {
            throw "Chrome failed while capturing $($capture.Name). Exit code: $($browser.ExitCode)"
        }

        if (-not (Test-Path -LiteralPath $output -PathType Leaf)) {
            throw "Screenshot was not created: $($capture.Name)"
        }

        $imageInfo = Get-Item -LiteralPath $output

        if ($imageInfo.Length -lt 10000) {
            throw "Screenshot is unexpectedly small: $($capture.Name)"
        }

        # Validate PNG file signature.
        $fileStream = $null
        $reader = $null

        try {
            $fileStream = [System.IO.File]::OpenRead($output)
            $reader = New-Object System.IO.BinaryReader($fileStream)

            $signature = $reader.ReadBytes(8)
            $expectedSignature = [byte[]](137, 80, 78, 71, 13, 10, 26, 10)

            if ($signature.Length -ne 8) {
                throw "Invalid PNG file: $($capture.Name)"
            }

            for ($i = 0; $i -lt 8; $i++) {
                if ($signature[$i] -ne $expectedSignature[$i]) {
                    throw "Screenshot is not a valid PNG: $($capture.Name)"
                }
            }
        }
        finally {
            if ($reader) {
                $reader.Dispose()
            }
            elseif ($fileStream) {
                $fileStream.Dispose()
            }
        }

        $sizeKB = [math]::Round($imageInfo.Length / 1KB, 1)

        Write-Host "Created: $($capture.Name) — $sizeKB KB" -ForegroundColor Green

        $successCount++
    }

    # --------------------------------------------------
    # 9. Final summary
    # --------------------------------------------------

    Write-Host ''
    Write-Host 'SCREENSHOT CAPTURE SUMMARY' -ForegroundColor Cyan
    Write-Host "Successful captures: $successCount / 4" -ForegroundColor Green
    Write-Host "Output folder: $afterFolder" -ForegroundColor Gray

    if ($successCount -ne 4) {
        throw 'Not all four screenshots were captured.'
    }

    Write-Host ''
    Write-Host 'All four PNG screenshots were created and passed basic file validation.' -ForegroundColor Green
    Write-Host 'Please visually inspect the screenshots before submitting them.' -ForegroundColor Yellow

}
finally {

    # Stop the local server.
    if ($server -and -not $server.HasExited) {
        Stop-Process -Id $server.Id -Force
        Write-Host 'Local server stopped.' -ForegroundColor Gray
    }

    # Remove the temporary Chrome profile.
    if (Test-Path -LiteralPath $profileFolder) {
        Remove-Item -LiteralPath $profileFolder -Recurse -Force
    }
}