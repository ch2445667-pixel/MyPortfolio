# Generates the Open Graph / Twitter share card (public/assets/og-cover.jpg).
#
# Social previews are scraped by Facebook, X, LinkedIn, WhatsApp and Slack.
# They do not run JavaScript and they ignore the site's CSS, so the image has
# to be a real, self-contained 1200x630 JPEG. Without it, link previews render
# as a blank card, which suppresses click-through on every shared link.
#
# Run:  powershell -ExecutionPolicy Bypass -File scripts\make-og-image.ps1

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $root 'public\assets'
$outFile = Join-Path $outDir 'og-cover.jpg'

if (-not (Test-Path $outDir)) {
    New-Item -ItemType Directory -Force -Path $outDir | Out-Null
}

$W = 1200
$H = 630
$CREAM = [System.Drawing.Color]::FromArgb(229, 225, 212)   # #E5E1D4
$BROWN = [System.Drawing.Color]::FromArgb(63, 28, 26)      # #3F1C1A
$CREAM_DIM = [System.Drawing.Color]::FromArgb(150, 229, 225, 212)

$bmp = New-Object System.Drawing.Bitmap $W, $H
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'
$g.TextRenderingHint = 'AntiAliasGridFit'
$g.InterpolationMode = 'HighQualityBicubic'

# Background
$g.Clear($BROWN)

# Load the self-hosted Coconat face if present, else fall back to the system sans
$fontRegular = 'Arial'
$fontBold = 'Arial'
$coconatBold = Join-Path $root 'src\assets\fonts\Coconat-Bold.otf'
$coconatReg = Join-Path $root 'src\assets\fonts\Coconat-Regular.otf'
$loaded = @{}
if (Test-Path $coconatBold) {
    $pf = New-Object System.Drawing.Text.PrivateFontCollection
    $pf.AddFontFile($coconatBold)
    $loaded['bold'] = $pf.Families[0]
}
if (Test-Path $coconatReg) {
    $pf2 = New-Object System.Drawing.Text.PrivateFontCollection
    $pf2.AddFontFile($coconatReg)
    $loaded['reg'] = $pf2.Families[0]
}
if ($loaded.ContainsKey('bold')) { $fontBold = $loaded['bold'] }
if ($loaded.ContainsKey('reg')) { $fontRegular = $loaded['reg'] }

$ALIGN_NEAR = [System.Drawing.StringAlignment]::Near
$ALIGN_CENTER = [System.Drawing.StringAlignment]::Center

function Draw-Text {
    param(
        [string]$Text,
        [System.Drawing.Font]$Font,
        [System.Drawing.Color]$Color,
        [int]$X,
        [int]$Y,
        [int]$Width,
        [System.Drawing.StringAlignment]$Align = [System.Drawing.StringAlignment]::Near
    )
    $brush = New-Object System.Drawing.SolidBrush -ArgumentList $Color
    $fmt = New-Object System.Drawing.StringFormat
    $fmt.Alignment = $Align
    $fmt.Trimming = [System.Drawing.StringTrimming]::Word
    $fmt.FormatFlags = [System.Drawing.StringFormatFlags]::NoWrap -bor [System.Drawing.StringFormatFlags]::NoClip
    # DrawString requires a RectangleF (single-precision); an int-based
    # Rectangle binds to the PointF overload and throws.
    $rect = New-Object System.Drawing.RectangleF -ArgumentList ([float]$X), ([float]$Y), ([float]$Width), 800.0
    $g.DrawString($Text, $Font, $brush, $rect, $fmt)
}

# Brand mark
$brandFont = New-Object System.Drawing.Font($fontBold, 26, [System.Drawing.FontStyle]::Bold)
Draw-Text 'TANZEELGFX' $brandFont $CREAM 80 78 800

# Headline. Coconat is a wide face, so measure and shrink to fit the 1040px
# column rather than trusting a hardcoded size that silently truncates.
function Get-FittedFont {
    param([string]$Text, [System.Drawing.FontFamily]$Family, [float]$StartSize, [int]$MaxWidth)
    $size = $StartSize
    while ($size -gt 20) {
        $f = New-Object System.Drawing.Font($Family, $size, [System.Drawing.FontStyle]::Bold)
        $m = [System.Drawing.Graphics]::FromImage((New-Object System.Drawing.Bitmap 1, 1))
        $w = $m.MeasureString($Text, $f).Width
        $m.Dispose()
        $f.Dispose()
        if ($w -le $MaxWidth) { break }
        $size -= 2
    }
    return New-Object System.Drawing.Font($Family, $size, [System.Drawing.FontStyle]::Bold)
}

$h1a = Get-FittedFont 'Your videos deserve' $loaded['bold'] 92 1040
$h1b = Get-FittedFont 'to be clicked.' $loaded['bold'] 92 1040
Draw-Text 'Your videos deserve' $h1a $CREAM 80 200 1040
$line2Y = 200 + [int]($h1a.GetHeight(64)) + 14
Draw-Text 'to be clicked.' $h1b $CREAM 80 $line2Y 1040

# Subline
$sub = New-Object System.Drawing.Font($fontRegular, 30)
Draw-Text 'YouTube thumbnail design by Muhammad Tanzeel' $sub $CREAM_DIM 80 440 1040

# Proof line
$proof = New-Object System.Drawing.Font($fontRegular, 25)
Draw-Text '200+ thumbnails  -  A/B testing included  -  Worldwide' $proof $CREAM_DIM 80 510 1040

# Hairline base rule
$pen = New-Object System.Drawing.Pen $CREAM_DIM, 2
$g.DrawLine($pen, 80, 570, 1120, 570)

# Save as high-quality JPEG
$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 88L)
$bmp.Save($outFile, $enc, $params)

$g.Dispose()
$bmp.Dispose()

Write-Output "Wrote $outFile ($((Get-Item $outFile).Length) bytes)"
