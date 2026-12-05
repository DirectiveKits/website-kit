param(
  [Parameter(Mandatory = $true)][string]$Source,
  [Parameter(Mandatory = $true)][string]$Dest,
  [int]$MaxSide = 1600,
  [int]$Quality = 82,
  [string]$Aspect = ''
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$src = (Resolve-Path $Source).Path
if ([System.IO.Path]::IsPathRooted($Dest)) { $destFull = $Dest } else { $destFull = Join-Path (Get-Location).Path $Dest }
$destDir = Split-Path -Parent $destFull
if ($destDir -and -not (Test-Path $destDir)) { New-Item -ItemType Directory -Path $destDir | Out-Null }

# -Aspect is the slot's data-aspect, written the same way: 3:2, 1:1, 4:5.
$targetRatio = 0.0
if ($Aspect) {
  $m = [regex]::Match($Aspect, '^\s*([0-9]*\.?[0-9]+)\s*[:x/]\s*([0-9]*\.?[0-9]+)\s*$')
  if (-not $m.Success) { throw "Aspect '$Aspect' is not a ratio. Write it the way the slot does: 3:2, 1:1, 4:5." }
  $aw = [double]$m.Groups[1].Value
  $ah = [double]$m.Groups[2].Value
  if ($aw -le 0 -or $ah -le 0) { throw "Aspect '$Aspect' has a zero in it." }
  $targetRatio = $aw / $ah
}

$img = [System.Drawing.Image]::FromFile($src)
try {
  # Phone photos carry an EXIF orientation flag; bake it in so the copy is the right way up.
  if ($img.PropertyIdList -contains 0x0112) {
    switch ($img.GetPropertyItem(0x0112).Value[0]) {
      3 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
      6 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
      8 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
    }
  }

  # The part of the photo that is kept. Without -Aspect that is all of it.
  $srcX = 0; $srcY = 0; $srcW = $img.Width; $srcH = $img.Height
  if ($targetRatio -gt 0) {
    if (($srcW / [double]$srcH) -gt $targetRatio) {
      # Too wide for the slot: take a centred column and lose the sides.
      $newW = [int][Math]::Round($srcH * $targetRatio)
      if ($newW -lt 1) { $newW = 1 }
      $srcX = [int][Math]::Floor(($srcW - $newW) / 2)
      $srcW = $newW
    } else {
      # Too tall: take a centred band and lose the top and bottom.
      $newH = [int][Math]::Round($srcW / $targetRatio)
      if ($newH -lt 1) { $newH = 1 }
      $srcY = [int][Math]::Floor(($srcH - $newH) / 2)
      $srcH = $newH
    }
  }

  $ratio = [Math]::Min(1.0, $MaxSide / [Math]::Max($srcW, $srcH))
  $w = [Math]::Max(1, [int][Math]::Round($srcW * $ratio))
  $h = [Math]::Max(1, [int][Math]::Round($srcH * $ratio))

  # Drawing into a new bitmap is also what takes the camera's notes out. A new
  # Bitmap has no property items, so the EXIF block -- the GPS coordinates of
  # the spot the photo was taken, which for a business run out of a house is
  # the home address -- does not travel to the copy that gets published. That
  # is on purpose and it is load-bearing: never copy PropertyItems across to
  # $bmp to "keep the metadata". The orientation flag above is read here and
  # baked into the pixels for the same reason. On macOS sips keeps everything,
  # so tools/strip-exif.mjs does this job instead; see .agents/skills/build/images.md.
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $destRect = New-Object System.Drawing.Rectangle 0, 0, $w, $h
  $g.DrawImage($img, $destRect, $srcX, $srcY, $srcW, $srcH, [System.Drawing.GraphicsUnit]::Pixel)

  if ([System.IO.Path]::GetExtension($destFull).ToLower() -eq '.png') {
    $bmp.Save($destFull, [System.Drawing.Imaging.ImageFormat]::Png)
  } else {
    $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $params = New-Object System.Drawing.Imaging.EncoderParameters 1
    $params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality, [long]$Quality)
    $bmp.Save($destFull, $codec, $params)
  }
  $g.Dispose(); $bmp.Dispose()
  $kb = [int]((Get-Item $destFull).Length / 1KB)
  if ($targetRatio -gt 0) {
    Write-Output "$Dest ${w}x${h} ${kb}KB cropped centred to $Aspect"
  } else {
    Write-Output "$Dest ${w}x${h} ${kb}KB"
  }
} finally {
  $img.Dispose()
}
