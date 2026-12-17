$ErrorActionPreference = "Stop"

# Run this script from your project root: C:\shootbyswaruuofficial
# It creates one small JPG poster for every MP4 in public\videos.

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
    throw "FFmpeg was not found. Install it first, close and reopen PowerShell, then run this script again."
}

$projectRoot = $PSScriptRoot
$videoRoot = Join-Path $projectRoot "public\videos"
$posterRoot = Join-Path $projectRoot "public\images\video-posters"

if (-not (Test-Path $videoRoot)) {
    throw "Video folder not found: $videoRoot. Save this script in your project root."
}

New-Item -ItemType Directory -Force -Path $posterRoot | Out-Null
$videos = Get-ChildItem -Path $videoRoot -Recurse -File -Filter "*.mp4"

if ($videos.Count -eq 0) {
    throw "No MP4 files were found in $videoRoot."
}

foreach ($video in $videos) {
    $posterPath = Join-Path $posterRoot ($video.BaseName + ".jpg")

    Write-Host "Creating poster: $($video.Name)"
    & ffmpeg -hide_banner -loglevel error -ss 00:00:01 -i $video.FullName -frames:v 1 -vf "scale=600:-2" -q:v 4 -y $posterPath

    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $posterPath)) {
        throw "Failed to create poster for $($video.FullName)"
    }
}

Write-Host "Finished. Created $($videos.Count) poster images in: $posterRoot" -ForegroundColor Green
