Add-Type -AssemblyName System.Drawing

$root = Join-Path (Split-Path $PSScriptRoot -Parent) "public"
$logo29 = [System.Drawing.Image]::FromFile((Join-Path $root "brand\logo-website.png"))

function Redownload($url, $dest) {
  $tmp = "$dest.download"
  curl.exe -sL --fail $url -o $tmp
  if ($LASTEXITCODE -ne 0) { Remove-Item -ErrorAction SilentlyContinue $tmp; throw "Download failed: $url" }
  Move-Item -Force $tmp $dest
}

Redownload "https://duochoalinh.vn/wp-content/uploads/2026/09/KV-Hoa-Linh-25-nam_-Banner-website-PC.png" (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_-Banner-website-PC.png")
Redownload "https://duochoalinh.vn/wp-content/uploads/2026/09/KV-Hoa-Linh-25-nam_-Banner-website-Mobile.png" (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_-Banner-website-Mobile.png")
Redownload "https://duochoalinh.vn/wp-content/uploads/2026/09/KV-Hoa-Linh-25-nam_Ban-chinh-PC.png" (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_Ban-chinh-PC.png")
Redownload "https://duochoalinh.vn/wp-content/uploads/2026/09/KV-Hoa-Linh-25-nam_Ban-chinh-Mobile.jpg" (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_Ban-chinh-Mobile.jpg")

function Patch-BannerBadge($filePath, $boxXRatio, $boxYRatio, $boxWRatio, $boxHRatio) {
  $bytes = [System.IO.File]::ReadAllBytes($filePath)
  $ms = New-Object System.IO.MemoryStream(,$bytes)
  $img = [System.Drawing.Image]::FromStream($ms)
  $bmp = New-Object System.Drawing.Bitmap($img.Width, $img.Height)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, 0, 0, $img.Width, $img.Height)

  $bx = [int]($img.Width * $boxXRatio)
  $by = [int]($img.Height * $boxYRatio)
  $bw = [int]($img.Width * $boxWRatio)
  $bh = [int]($img.Height * $boxHRatio)

  # Smoothly sample background rows pixel-by-pixel horizontally from just outside the box so sky/green gradient stays seamless!
  for ($y = $by; $y -lt ($by + $bh); $y++) {
    if ($y -ge 0 -and $y -lt $bmp.Height) {
      $leftC = $bmp.GetPixel([Math]::Max(0, $bx - 4), $y)
      $rightC = $bmp.GetPixel([Math]::Min($bmp.Width - 1, $bx + $bw + 4), $y)
      for ($x = $bx; $x -lt ($bx + $bw); $x++) {
        if ($x -ge 0 -and $x -lt $bmp.Width) {
          $t = ($x - $bx) / [double][Math]::Max(1, $bw)
          $r = [int]($leftC.R * (1 - $t) + $rightC.R * $t)
          $gr = [int]($leftC.G * (1 - $t) + $rightC.G * $t)
          $b = [int]($leftC.B * (1 - $t) + $rightC.B * $t)
          $bmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $r, $gr, $b))
        }
      }
    }
  }

  # Draw Logo 29 centered neatly inside the cleared box + compact XNK TW 29 label
  $drawH = [int]($bh * 0.86)
  $drawW = [int]($drawH * ($logo29.Width / [double]$logo29.Height))
  $totalW = $drawW + [int]($bw * 0.54)
  $startX = $bx + [int](($bw - $totalW) / 2)
  if ($startX -lt $bx) { $startX = $bx + 4 }

  $g.DrawImage($logo29, $startX, $by + [int](($bh - $drawH) / 2), $drawW, $drawH)

  $f1 = New-Object System.Drawing.Font("Arial", [Math]::Max(9, [int]($bh * 0.135)), [System.Drawing.FontStyle]::Bold)
  $f2 = New-Object System.Drawing.Font("Arial", [Math]::Max(10, [int]($bh * 0.155)), [System.Drawing.FontStyle]::Bold)
  $bGreen = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 0, 142, 70))
  $tx = [float]($startX + $drawW + 10)
  $ty = [float]($by + $bh * 0.27)
  $g.DrawString("CÔNG TY CP", $f1, $bGreen, $tx, $ty)
  $g.DrawString("XNK TW 29", $f2, $bGreen, $tx, ($ty + $bh * 0.23))

  $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
  $img.Dispose()
  $ms.Dispose()
  if ($ext -eq ".jpg" -or $ext -eq ".jpeg") {
    $bmp.Save($filePath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
  } else {
    $bmp.Save($filePath, [System.Drawing.Imaging.ImageFormat]::Png)
  }
  $g.Dispose()
  $bmp.Dispose()
}

Patch-BannerBadge (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_-Banner-website-PC.png") 0.382 0.055 0.145 0.135
Patch-BannerBadge (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_-Banner-website-Mobile.png") 0.21 0.048 0.355 0.095
Patch-BannerBadge (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_Ban-chinh-PC.png") 0.295 0.068 0.128 0.118
Patch-BannerBadge (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_Ban-chinh-Mobile.jpg") 0.225 0.06 0.275 0.085

$logo29.Dispose()
Write-Output "Patched 4 KV banners cleanly!"
