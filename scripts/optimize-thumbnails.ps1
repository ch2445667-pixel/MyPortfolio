param(
    [string]$SourceDir = "src\assets\Thumbnails",
    [string]$OutDir   = "src\assets\thumbnails-web",
    [int]$TargetWidth = 1280,
    [long]$Quality    = 92
)

Add-Type -AssemblyName System.Drawing

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
    Where-Object { $_.MimeType -eq 'image/jpeg' }

$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
    [System.Drawing.Imaging.Encoder]::Quality, [int]$Quality)

$srcTotal = 0
$outTotal = 0
$rows = @()

Get-ChildItem $SourceDir -File | Sort-Object Name | ForEach-Object {
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    try {
        # Preserve aspect ratio; only scale down.
        $scale = [Math]::Min(1.0, $TargetWidth / $img.Width)
        $w = [int][Math]::Round($img.Width * $scale)
        $h = [int][Math]::Round($img.Height * $scale)

        $bmp = New-Object System.Drawing.Bitmap($w, $h)
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        $g.InterpolationMode  = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode      = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode    = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g.DrawImage($img, 0, 0, $w, $h)

        $outName = [System.IO.Path]::GetFileNameWithoutExtension($_.Name) + '.jpg'
        $outPath = Join-Path $OutDir $outName
        $bmp.Save($outPath, $codec, $encParams)

        $srcKB = [math]::Round($_.Length / 1KB)
        $outKB = [math]::Round((Get-Item $outPath).Length / 1KB)
        $srcTotal += $_.Length
        $outTotal += (Get-Item $outPath).Length
        $rows += [pscustomobject]@{
            File   = $_.Name
            Before = "$srcKB KB"
            After  = "$outKB KB"
            Dim    = "$w x $h"
        }
    }
    finally {
        $img.Dispose()
    }
}

$rows | Format-Table -AutoSize
Write-Output ""
Write-Output ("TOTAL  {0:N1} MB  ->  {1:N1} MB   ({2:P0} smaller)" -f `
    ($srcTotal/1MB), ($outTotal/1MB), (1 - ($outTotal/$srcTotal)))
