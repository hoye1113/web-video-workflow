param([string]$Name = 'enle-trust-a60-b')

$script = (Resolve-Path (Join-Path $PSScriptRoot '..\..\tools\render-a60.ps1')).Path
$code = & $script -Project $PSScriptRoot -Workers 2 -Name $Name
exit $code
