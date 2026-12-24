# Builds the setup file of a GitHub release into artifacts\release. -Portable also makes the one-file exe.
# Usage: pwsh tools\build-release.ps1 -Version 2.0.1     Needs Visual Studio and Inno Setup 6.
param([Parameter(Mandatory)][version]$Version, [switch]$Portable, [int]$Processors = 2)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot
$out = Join-Path $root 'artifacts\release'
$vswhere = "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe"
$msbuild = & $vswhere -latest -prerelease -requires Microsoft.Component.MSBuild -find 'MSBuild\**\amd64\MSBuild.exe' | Select-Object -First 1
$inno = "$env:LOCALAPPDATA\Programs\Inno Setup 6\ISCC.exe", "${env:ProgramFiles(x86)}\Inno Setup 6\ISCC.exe" | Where-Object { Test-Path $_ } | Select-Object -First 1
if (!$msbuild -or !$inno) { throw 'Visual Studio or Inno Setup 6 was not found.' }

foreach ($kind in @('folder') + @(if ($Portable) { 'single' })) {
    $target = Join-Path $root "artifacts\$kind"
    if (Test-Path $target) { Remove-Item $target -Recurse }
    & $msbuild "$root\src\TrafficMonitor.csproj" -restore -t:Publish "-m:$Processors" -nodeReuse:false -v:q -nologo -p:Configuration=Release -p:Platform=x64 `
        -p:RoslynCompilerType=Framework "-p:Version=$Version" "-p:PublishSingleFile=$($kind -eq 'single')" "-p:PublishDir=$target\"
    if ($LASTEXITCODE) { throw "The $kind build failed." }
}
New-Item -ItemType Directory -Force $out | Out-Null
& $inno /Qp "/DVersion=$Version" "/DSource=$root\artifacts\folder" "/DOutput=$out" "$root\installer\TrafficMonitor.iss"
if ($LASTEXITCODE) { throw 'Setup was not built.' }
if ($Portable) { Copy-Item "$root\artifacts\single\TrafficMonitor.exe" $out }
Get-ChildItem $out -File | Select-Object Name, @{ n = 'MB'; e = { [math]::Round($_.Length / 1MB, 1) } }, @{ n = 'SHA256'; e = { (Get-FileHash $_).Hash } }
