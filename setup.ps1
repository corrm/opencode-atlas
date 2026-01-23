#!/bin/pwsh

$Dest = "$HOME\.opencode"
$PluginsDest = "$Dest\plugins"

Write-Host "Setting up OpenCode Atlas..."

if (-not (Test-Path -Path $Dest)) {
    New-Item -ItemType Directory -Path $Dest | Out-Null
}
if (-not (Test-Path -Path $PluginsDest)) {
    New-Item -ItemType Directory -Path $PluginsDest | Out-Null
}

if (Test-Path -Path "opencode") {
    Write-Host "Copying opencode directory contents to $Dest..."
    Copy-Item -Path "opencode\*" -Destination "$Dest" -Recurse -Force
} else {
    Write-Host "Warning: 'opencode' directory not found in current path."
}

if (Test-Path -Path "src\atlas.ts") {
    Write-Host "Copying src\atlas.ts to $PluginsDest..."
    Copy-Item -Path "src\atlas.ts" -Destination "$PluginsDest\" -Force
} else {
    Write-Host "Warning: 'src\atlas.ts' not found."
}

Write-Host "Setup complete."
