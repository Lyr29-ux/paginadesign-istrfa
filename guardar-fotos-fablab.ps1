$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$dir = 'img/fablab'
New-Item -ItemType Directory -Force $dir | Out-Null
$page = 'pages/fablab.html'
$html = [IO.File]::ReadAllText((Join-Path $PWD $page))
foreach ($n in 1..28) {
    $url = "https://istrfa.edu.pe/web/img/fablab/img$n.jpg"
    $file = "$dir/img$n.jpg"
    try {
        Invoke-WebRequest -Uri $url -OutFile $file -TimeoutSec 30
        $bytes = [IO.File]::ReadAllBytes((Join-Path $PWD $file))
        if ($bytes.Length -lt 3 -or $bytes[0] -ne 255 -or $bytes[1] -ne 216) { throw 'El archivo no es una imagen JPEG' }
        $html = $html.Replace($url, "../img/fablab/img$n.jpg")
        Write-Host "Foto $n guardada"
    } catch { Write-Warning "Foto $n: $($_.Exception.Message)" }
}
[IO.File]::WriteAllText((Join-Path $PWD $page), $html, [Text.UTF8Encoding]::new($false))
