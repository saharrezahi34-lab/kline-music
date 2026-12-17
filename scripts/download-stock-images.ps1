# Kline Music — Download and Localize Stock Images

$ErrorActionPreference = 'Stop'

# Project paths
$projectRoot = Split-Path -Parent $PSScriptRoot
$assetFolder = Join-Path $projectRoot 'assets\images\stock'

# Require TLS 1.2 for secure Pexels downloads.
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

# Create the destination folder if it does not exist.
New-Item -ItemType Directory -Force -Path $assetFolder | Out-Null

# Pexels image IDs and local filenames.
$photos = @(
    @{ Id = '7520982'; File = 'lesson-guitar.webp' },
    @{ Id = '32218646'; File = 'music-room.webp' },
    @{ Id = '20863659'; File = 'instrument-room.webp' },
    @{ Id = '34434114'; File = 'piano-sheet-music.webp' },
    @{ Id = '11976929'; File = 'strings.webp' },
    @{ Id = '7097455'; File = 'orchestra.webp' },
    @{ Id = '8033648'; File = 'ukulele.webp' },
    @{ Id = '5809457'; File = 'drums.webp' },
    @{ Id = '6493680'; File = 'guitars.webp' },
    @{ Id = '38125420'; File = 'audio-gear.webp' },
    @{ Id = '6185147'; File = 'microphone-headphones.webp' },
    @{ Id = '15569281'; File = 'music-accessories.webp' }
)

# Verify that a file is a valid WebP image.
function Test-WebPFile {
    param (
        [Parameter(Mandatory = $true)]
        [string]$Path
    )

    if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) {
        return $false
    }

    $fileInfo = Get-Item -LiteralPath $Path

    if ($fileInfo.Length -lt 5000) {
        return $false
    }

    $stream = $null
    $reader = $null

    try {
        $stream = [System.IO.File]::OpenRead($Path)
        $reader = New-Object System.IO.BinaryReader($stream)

        $header = $reader.ReadBytes(12)

        if ($header.Length -lt 12) {
            return $false
        }

        $riff = [System.Text.Encoding]::ASCII.GetString($header, 0, 4)
        $webp = [System.Text.Encoding]::ASCII.GetString($header, 8, 4)

        return ($riff -eq 'RIFF' -and $webp -eq 'WEBP')
    }
    catch {
        return $false
    }
    finally {
        if ($reader) {
            $reader.Dispose()
        }
        elseif ($stream) {
            $stream.Dispose()
        }
    }
}

Write-Host ''
Write-Host 'KLINE MUSIC — LOCAL STOCK IMAGE SETUP' -ForegroundColor Cyan
Write-Host "Destination: $assetFolder" -ForegroundColor Gray
Write-Host ''

$successCount = 0
$failedFiles = @()

foreach ($photo in $photos) {

    $id = $photo.Id
    $destination = Join-Path $assetFolder $photo.File
    $temporaryFile = "$destination.download"

    $downloadUrl = "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=1100&q=72&fm=webp"

    Write-Host "Processing $($photo.File) ..." -ForegroundColor Cyan

    # Keep an existing valid WebP file.
    if (Test-WebPFile -Path $destination) {
        Write-Host 'Already exists and passed WebP validation. Skipping download.' -ForegroundColor Green
        $successCount++
        continue
    }

    # Remove an invalid previous download.
    if (Test-Path -LiteralPath $temporaryFile) {
        Remove-Item -LiteralPath $temporaryFile -Force
    }

    if (Test-Path -LiteralPath $destination) {
        Remove-Item -LiteralPath $destination -Force
    }

    $downloadSucceeded = $false

    # Retry failed downloads up to three times.
    for ($attempt = 1; $attempt -le 3; $attempt++) {

        try {
            Write-Host "Download attempt $attempt of 3..."

            Invoke-WebRequest `
                -Uri $downloadUrl `
                -OutFile $temporaryFile `
                -UseBasicParsing `
                -TimeoutSec 60

            if (-not (Test-WebPFile -Path $temporaryFile)) {
                throw 'Downloaded file is not a valid WebP image or is unexpectedly small.'
            }

            # Replace the destination only after validation succeeds.
            Move-Item -LiteralPath $temporaryFile -Destination $destination -Force

            if (-not (Test-WebPFile -Path $destination)) {
                throw 'Final WebP validation failed.'
            }

            $sizeKB = [math]::Round((Get-Item -LiteralPath $destination).Length / 1KB, 1)

            Write-Host "Saved successfully: $($photo.File) ($sizeKB KB)" -ForegroundColor Green

            $downloadSucceeded = $true
            $successCount++
            break
        }
        catch {
            Write-Warning "Attempt $attempt failed: $($_.Exception.Message)"

            if (Test-Path -LiteralPath $temporaryFile) {
                Remove-Item -LiteralPath $temporaryFile -Force
            }

            if ($attempt -lt 3) {
                Start-Sleep -Seconds 2
            }
        }
    }

    if (-not $downloadSucceeded) {
        $failedFiles += $photo.File
        Write-Host "FAILED: $($photo.File)" -ForegroundColor Red
    }
}

Write-Host ''
Write-Host 'IMAGE DOWNLOAD SUMMARY' -ForegroundColor Cyan
Write-Host "Successful images: $successCount / $($photos.Count)" -ForegroundColor Green

if ($failedFiles.Count -gt 0) {
    Write-Host 'Failed images:' -ForegroundColor Red

    foreach ($file in $failedFiles) {
        Write-Host " - $file" -ForegroundColor Red
    }

    throw 'One or more images could not be downloaded and validated.'
}

Write-Host ''
Write-Host 'All 12 stock images are present and passed WebP validation.' -ForegroundColor Green
Write-Host "Local image folder: $assetFolder" -ForegroundColor Gray