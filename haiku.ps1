# Generador de Haikus Aleatorios
# Uso: .\haiku.ps1        -> 1 haiku
#      .\haiku.ps1 -n 3   -> 3 haikus

param([int]$n = 1)

$palabras = @{
    "1_nat" = @("mar","sol","luz","flor","voz","paz","fe")
    "2_nat" = @("luna","nube","brisa","piedra","bosque","niebla","selva","fuego")
    "3_nat" = @("montana","cascada","tormenta","amanecer","atardecer")
    "4_nat" = @("primavera","horizonte")

    "1_emo" = @("paz","mal","sed","bien")
    "2_emo" = @("calma","sueno","miedo","llanto")
    "3_emo" = @("silencio","tristeza","alegria","nostalgia")
    "4_emo" = @("serenidad","melancolia")

    "1_col" = @("gris","rojo","azul","verde")
    "2_col" = @("dorado","lila","negro")
    "3_col" = @("escarlata","turquesa","plateado")

    "1_acc" = @("cae","vuela","crece","llora","brilla")
    "2_acc" = @("susurra","camina","florece","murmura","tiembla")
    "3_acc" = @("despierta","respira","recuerda","aparece")

    "1_con" = @("en","con","de","sin","y","el","la","un")
    "2_con" = @("sobre","entre","bajo","desde","hacia","dentro")
}

function Get-Palabra($s) {
    $claves = $palabras.Keys | Where-Object { $_ -match "^$s" }
    if (-not $claves) { return $null }
    $clave = @($claves) | Get-Random
    return (@($palabras[$clave]) | Get-Random)
}

function Build-Verso($objetivo) {
    for ($i = 0; $i -lt 150; $i++) {
        $verso = @(); $rest = $objetivo; $ok = $true
        while ($rest -gt 0) {
            $max = [Math]::Min($rest, 4)
            $posibles = @(1..$max | Where-Object {
                $s = $_; @($palabras.Keys | Where-Object { $_ -match "^$s" }).Count -gt 0
            })
            if ($posibles.Count -eq 0) { $ok = $false; break }
            $s = @($posibles) | Get-Random
            $p = Get-Palabra $s
            if (-not $p) { $ok = $false; break }
            $verso += $p; $rest -= $s
        }
        if ($ok -and $rest -eq 0) { return ($verso -join " ") }
    }
    if ($objetivo -eq 5) { return (@("el sol cae al mar","luna gris en paz","flor sobre el rio") | Get-Random) }
    else                  { return (@("la montana duerme sola","niebla sobre el rio oscuro","mariposa entre las nubes") | Get-Random) }
}

function Show-Haiku($lineas, $num) {
    $borde = "+----------------------------+"
    $emojis = @("[ * HAIKU * ]","[ ~ HAIKU ~ ]","[ o HAIKU o ]")
    $titulo = @($emojis) | Get-Random

    Write-Host ""
    Write-Host $borde -ForegroundColor Cyan
    Write-Host ("| " + $titulo.PadRight(27) + "|") -ForegroundColor Cyan
    Write-Host $borde -ForegroundColor Cyan
    Write-Host ""
    foreach ($l in $lineas) {
        Write-Host ("    " + $l) -ForegroundColor White
    }
    Write-Host ""
    Write-Host "    . . . . . . . . . . . . ." -ForegroundColor DarkGray
    Write-Host "    5 . 7 . 5 silabas" -ForegroundColor DarkGray
    Write-Host ""
}

# Main
Write-Host ""
Write-Host "=== Generador de Haikus Aleatorios ===" -ForegroundColor Green

for ($i = 0; $i -lt $n; $i++) {
    $haiku = @( (Build-Verso 5), (Build-Verso 7), (Build-Verso 5) )
    Show-Haiku $haiku ($i + 1)
    if ($n -gt 1 -and $i -lt $n - 1) {
        Write-Host "          * * *" -ForegroundColor DarkGray
        Write-Host ""
    }
}

Write-Host "Tip: ejecuta [.\haiku.ps1 -n 3] para generar 3 haikus" -ForegroundColor Yellow
Write-Host ""
