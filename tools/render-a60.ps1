param(
  [Parameter(Mandatory = $true)][string]$Project,
  [int]$Workers = 2,
  [string]$Name = '',
  [int]$JpegQuality = 98
)

$ErrorActionPreference = 'Stop'
$Project = (Resolve-Path $Project).Path
$chunk = (Resolve-Path (Join-Path $Project 'engine\tools\render-chunk.mjs')).Path
$chunkDir = Split-Path $chunk
$backup = "$chunk.a60bak"
$refFile = Join-Path $chunkDir '.a60patch.ref'

# One shared encoder patch across both projects. The last render to finish restores CRF16.
$mutex = New-Object System.Threading.Mutex($false, 'Global\EnleA60EncoderPatch')

$mutex.WaitOne() | Out-Null
try {
  $ref = 0
  if (Test-Path $refFile) { $ref = [int]((Get-Content -Raw -Encoding ascii $refFile).Trim()) }

  # If a stale counter survived a crash, do not trust it.
  $src = Get-Content -Raw -Encoding utf8 $chunk
  if ($ref -gt 0 -and $src -notmatch '-b:v') {
    $ref = 0
    Remove-Item $refFile -Force -ErrorAction SilentlyContinue
  }

  if ($ref -eq 0) {
    if (!(Test-Path $backup)) { Copy-Item $chunk $backup -Force }
    if ($src -notmatch '-b:v') {
      $old = "['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16']"
      $new = "['-c:v', 'libx264', '-preset', 'veryfast', '-b:v', '8M', '-maxrate', '10M', '-bufsize', '16M']"
      if (!$src.Contains($old)) { throw 'render-chunk encoder pattern not found; shared engine unchanged.' }
      $patched = $src.Replace($old, $new)
      [IO.File]::WriteAllText($chunk, $patched, (New-Object Text.UTF8Encoding($false)))
      Write-Host 'A60 encoder -> 8M target'
    }
  }

  $ref++
  [IO.File]::WriteAllText($refFile, [string]$ref, (New-Object Text.UTF8Encoding($false)))
  Write-Host "A60 shared patch refs = $ref"
}
finally { $mutex.ReleaseMutex() }

$code = 0
try {
  Push-Location $Project
  $env:VF_STAGE = '1920x1080'
  $renderArgs = @(
    'engine/tools/render.mjs',
    '--skip-subs',
    '--fps', '60',
    '--workers', [string]$Workers,
    '--jpeg-quality', [string]$JpegQuality
  )
  if ($Name) { $renderArgs += @('--name', $Name) }
  & node @renderArgs
  $code = $LASTEXITCODE
}
finally {
  Pop-Location
  $mutex.WaitOne() | Out-Null
  try {
    $ref = 0
    if (Test-Path $refFile) { $ref = [int]((Get-Content -Raw -Encoding ascii $refFile).Trim()) }
    $ref--
    if ($ref -le 0) {
      if (Test-Path $backup) { Copy-Item $backup $chunk -Force }
      Remove-Item $refFile -Force -ErrorAction SilentlyContinue
      Write-Host 'A60 encoder restored to CRF16'
    }
    else {
      [IO.File]::WriteAllText($refFile, [string]$ref, (New-Object Text.UTF8Encoding($false)))
      Write-Host "A60 shared patch refs = $ref"
    }
  }
  finally { $mutex.ReleaseMutex() }
}

return $code


