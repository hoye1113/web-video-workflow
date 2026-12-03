param(
  [string]$Project = ''
)

$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
if (!$Project) { $Project = Join-Path $root 'projects\enle-trust-a60' }
$Project = (Resolve-Path $Project).Path

$engine = Join-Path $root 'experiments\frametell-src\frametell-main\packages\engine'
$nodeModules = Join-Path $engine 'node_modules'

foreach ($cmd in @('node', 'npm', 'ffmpeg')) {
  if (!(Get-Command $cmd -ErrorAction SilentlyContinue)) {
    throw "缺少命令：$cmd。先安装 Node.js、npm、ffmpeg。"
  }
}

if (!(Test-Path $engine)) { throw "找不到 engine：$engine" }

if (!(Test-Path $nodeModules)) {
  Write-Host "setup: engine node_modules 不存在，执行 npm ci ..."
  Push-Location $engine
  try {
    npm ci
    if ($LASTEXITCODE -ne 0) { npm install }
  }
  finally { Pop-Location }
}

if (!(Test-Path (Join-Path $Project 'engine'))) {
  New-Item -ItemType Junction -Path (Join-Path $Project 'engine') -Target $engine | Out-Null
  Write-Host "setup: project/engine -> $engine"
}
if (!(Test-Path (Join-Path $Project 'engine_modules'))) {
  New-Item -ItemType Junction -Path (Join-Path $Project 'engine_modules') -Target $nodeModules | Out-Null
  Write-Host "setup: project/engine_modules -> $nodeModules"
}
if (!(Test-Path (Join-Path $Project 'out'))) {
  New-Item -ItemType Directory -Path (Join-Path $Project 'out') | Out-Null
}

if (!(Test-Path (Join-Path $Project 'audio'))) {
  throw "缺少 audio/。从仓库同步 audio，或从 E:\恩乐\12.2.mp4 重新切音频。"
}
if (!(Test-Path (Join-Path $Project 'voice.js'))) {
  throw "缺少 voice.js。请从仓库同步。"
}

Write-Host ''
Write-Host "setup: OK: $Project"
Write-Host "setup: 运行："
Write-Host "  Set-Location `"$Project`""
Write-Host "  .\render-2w.cmd"

