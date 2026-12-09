
Add-Type -AssemblyName System.Drawing

$root = Join-Path (Split-Path $PSScriptRoot -Parent) "public"
$logo29Path = Join-Path $root "brand\logo-website.png"
$logo29HeaderPath = Join-Path $root "brand\logo-header-120h.png"

$logo29 = [System.Drawing.Image]::FromFile($logo29Path)

# 1. Create clean post fallback thumbnail (duoc-pham-Hoa-Linh.png replacement -> brand/post-fallback.png & overwrite original)
$thumbW = 1200
$thumbH = 630
$bmpThumb = New-Object System.Drawing.Bitmap($thumbW, $thumbH)
$gThumb = [System.Drawing.Graphics]::FromImage($bmpThumb)
$gThumb.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$gThumb.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

$rectThumb = New-Object System.Drawing.Rectangle(0, 0, $thumbW, $thumbH)
$brushBg = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  $rectThumb,
  [System.Drawing.Color]::FromArgb(255, 8, 98, 52),
  [System.Drawing.Color]::FromArgb(255, 22, 148, 76),
  35.0
)
$gThumb.FillRectangle($brushBg, $rectThumb)

# Soft white circle behind logo
$circleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 255, 255, 255))
$gThumb.FillEllipse($circleBrush, [int](($thumbW - 250) / 2), 95, 250, 250)

# Draw Logo 29 inside circle
$logoDrawW = 195
$logoDrawH = [int]($logoDrawW * ($logo29.Height / [double]$logo29.Width))
$gThumb.DrawImage($logo29, [int](($thumbW - $logoDrawW) / 2), [int](95 + (250 - $logoDrawH) / 2), $logoDrawW, $logoDrawH)

# Draw Company Title
$sf = New-Object System.Drawing.StringFormat
$sf.Alignment = [System.Drawing.StringAlignment]::Center
$fontTitle = New-Object System.Drawing.Font("Arial", 26, [System.Drawing.FontStyle]::Bold)
$fontSub = New-Object System.Drawing.Font("Arial", 16, [System.Drawing.FontStyle]::Regular)
$whiteBrush = [System.Drawing.Brushes]::White

$gThumb.DrawString("CÔNG TY CỔ PHẦN XUẤT NHẬP KHẨU TRUNG ƯƠNG 29", $fontTitle, $whiteBrush, [float]($thumbW / 2), 385.0, $sf)
$gThumb.DrawString("29 CENTRAL IMPORT-EXPORT JOINT STOCK COMPANY", $fontSub, $whiteBrush, [float]($thumbW / 2), 445.0, $sf)

$bmpThumb.Save((Join-Path $root "brand\post-fallback.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$bmpThumb.Save((Join-Path $root "theme-assets\img\common\duoc-pham-Hoa-Linh.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$gThumb.Dispose()
$bmpThumb.Dispose()

# 2. Overwrite legacy logo files so even direct/cached CSS paths show Logo 29 cleanly
Copy-Item -Force $logo29HeaderPath (Join-Path $root "theme-assets\img\common\logo.png")
Copy-Item -Force $logo29HeaderPath (Join-Path $root "theme-assets\img\common\logo_duoc_pham_hoa_linh.png")
Copy-Item -Force $logo29HeaderPath (Join-Path $root "theme-assets\img\top\logo_text.png")

# 3. Patch gia_tri_cot_loi-2026.png center circle to replace Hoa Linh lotus logo with Logo 29
$gtPath = Join-Path $root "theme-assets\img\about\gia_tri_cot_loi-2026.png"
$gtBytes = [System.IO.File]::ReadAllBytes($gtPath)
$msGt = New-Object System.IO.MemoryStream(,$gtBytes)
$imgGt = [System.Drawing.Image]::FromStream($msGt)
$bmpGt = New-Object System.Drawing.Bitmap($imgGt.Width, $imgGt.Height)
$gGt = [System.Drawing.Graphics]::FromImage($bmpGt)
$gGt.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$gGt.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$gGt.DrawImage($imgGt, 0, 0, $imgGt.Width, $imgGt.Height)

# Cover center logo area inside white inner disc (around y: 35%..45%, x: 39%..61%)
$w = $imgGt.Width
$h = $imgGt.Height
$coverRect = New-Object System.Drawing.Rectangle([int]($w * 0.38), [int]($h * 0.355), [int]($w * 0.24), [int]($h * 0.092))
$innerBgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 243, 246, 245))
$gGt.FillEllipse($innerBgBrush, $coverRect)

$gtLogoW = [int]($w * 0.105)
$gtLogoH = [int]($gtLogoW * ($logo29.Height / [double]$logo29.Width))
$gGt.DrawImage($logo29, [int](($w - $gtLogoW) / 2), [int]($h * 0.355), $gtLogoW, $gtLogoH)

$imgGt.Dispose()
$msGt.Dispose()
$bmpGt.Save($gtPath, [System.Drawing.Imaging.ImageFormat]::Png)
$gGt.Dispose()
$bmpGt.Dispose()

# 4. Patch lien_he_bg.png glass wall to replace big green Hoa Linh lotus with Logo 29
$lhPath = Join-Path $root "theme-assets\img\common\lien_he_bg.png"
$lhBytes = [System.IO.File]::ReadAllBytes($lhPath)
$msLh = New-Object System.IO.MemoryStream(,$lhBytes)
$imgLh = [System.Drawing.Image]::FromStream($msLh)
$bmpLh = New-Object System.Drawing.Bitmap($imgLh.Width, $imgLh.Height)
$gLh = [System.Drawing.Graphics]::FromImage($bmpLh)
$gLh.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$gLh.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

# Build a clean frosted office glass gradient background matching the right half of lien_he_bg.png, then place Logo 29 cleanly on the left!
$lhW = $imgLh.Width
$lhH = $imgLh.Height
$lhRect = New-Object System.Drawing.Rectangle(0, 0, $lhW, $lhH)
$lhGrad = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  $lhRect,
  [System.Drawing.Color]::FromArgb(255, 214, 232, 230),
  [System.Drawing.Color]::FromArgb(255, 250, 253, 252),
  0.0
)
$gLh.FillRectangle($lhGrad, $lhRect)

# Subtle glass panel vertical partition lines
$penGlass = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(45, 255, 255, 255), 3)
$penShadow = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(18, 0, 90, 60), 1)
for ($x = 180; $x -lt ($lhW * 0.75); $x += 165) {
  $gLh.DrawLine($penGlass, $x, 0, $x, $lhH)
  $gLh.DrawLine($penShadow, $x + 3, 0, $x + 3, $lhH)
}

# Soft white glow behind Logo 29
$glowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(170, 255, 255, 255))
$gLh.FillEllipse($glowBrush, [int]($lhW * 0.14), [int]($lhH * 0.22), 340, 340)

$lhLogoW = 260
$lhLogoH = [int]($lhLogoW * ($logo29.Height / [double]$logo29.Width))
$gLh.DrawImage($logo29, [int]($lhW * 0.14 + (340 - $lhLogoW) / 2), [int]($lhH * 0.22 + (340 - $lhLogoH) / 2), $lhLogoW, $lhLogoH)

# No company name text here: the contact card on /lien-he already shows it, and baked-in text clashed with the card.

$imgLh.Dispose()
$msLh.Dispose()
$bmpLh.Save($lhPath, [System.Drawing.Imaging.ImageFormat]::Png)
$gLh.Dispose()
$bmpLh.Dispose()

# 5. Patch KV Hero Banners top logo header (replace Hoa Linh lotus at top center with Logo 29)
function Patch-TopBannerLogo($filePath, $boxXRatio, $boxYRatio, $boxWRatio, $boxHRatio, $bgColorR, $bgColorG, $bgColorB) {
  if (-not (Test-Path $filePath)) { return }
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

  # Sample top background pixel right above the logo to blend seamlessly
  $sampleColor = $bmp.GetPixel([Math]::Min($bmp.Width - 1, $bx + [int]($bw / 2)), [Math]::Max(2, $by - 4))
  $patchBrush = New-Object System.Drawing.SolidBrush($sampleColor)
  $g.FillRectangle($patchBrush, $bx, $by, $bw, $bh)

  # Draw Logo 29 + text neatly in that box
  $drawH = [int]($bh * 0.88)
  $drawW = [int]($drawH * ($logo29.Width / [double]$logo29.Height))
  $g.DrawImage($logo29, $bx + 8, $by + [int](($bh - $drawH) / 2), $drawW, $drawH)

  $f1 = New-Object System.Drawing.Font("Arial", [Math]::Max(10, [int]($bh * 0.16)), [System.Drawing.FontStyle]::Bold)
  $f2 = New-Object System.Drawing.Font("Arial", [Math]::Max(11, [int]($bh * 0.19)), [System.Drawing.FontStyle]::Bold)
  $bGreen = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 0, 140, 68))
  $tx = [float]($bx + $drawW + 14)
  $ty = [float]($by + $bh * 0.24)
  $g.DrawString("CÔNG TY CỔ PHẦN", $f1, $bGreen, $tx, $ty)
  $g.DrawString("XNK TRUNG ƯƠNG 29", $f2, $bGreen, $tx, ($ty + $bh * 0.25))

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

Patch-TopBannerLogo (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_-Banner-website-PC.png") 0.375 0.045 0.16 0.15 225 247 234
Patch-TopBannerLogo (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_-Banner-website-Mobile.png") 0.20 0.04 0.38 0.11 225 247 234
Patch-TopBannerLogo (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_Ban-chinh-PC.png") 0.29 0.06 0.14 0.13 200 233 250
Patch-TopBannerLogo (Join-Path $root "uploads\2026\09\KV-Hoa-Linh-25-nam_Ban-chinh-Mobile.jpg") 0.22 0.055 0.29 0.095 205 236 251

# 6. Patch About main.jpg top-right Hoa Linh logo
$aboutMainPath = Join-Path $root "theme-assets\img\about\main.jpg"
if (Test-Path $aboutMainPath) {
  $bytes = [System.IO.File]::ReadAllBytes($aboutMainPath)
  $ms = New-Object System.IO.MemoryStream(,$bytes)
  $img = [System.Drawing.Image]::FromStream($ms)
  $bmp = New-Object System.Drawing.Bitmap($img.Width, $img.Height)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, 0, 0, $img.Width, $img.Height)

  $bx = [int]($img.Width * 0.79)
  $by = [int]($img.Height * 0.06)
  $bw = [int]($img.Width * 0.102)
  $bh = [int]($img.Height * 0.175)
  $sampleColor = $bmp.GetPixel($bx - 5, $by + [int]($bh / 2))
  $patchBrush = New-Object System.Drawing.SolidBrush($sampleColor)
  $g.FillRectangle($patchBrush, $bx, $by, $bw, $bh)

  # White badge + Logo 29
  $whiteBadge = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(245, 255, 255, 255))
  $badgeSize = [int]($bh * 0.86)
  $badgeX = $bx + [int](($bw - $badgeSize) / 2)
  $badgeY = $by + [int](($bh - $badgeSize) / 2)
  $g.FillEllipse($whiteBadge, $badgeX, $badgeY, $badgeSize, $badgeSize)

  $lw = [int]($badgeSize * 0.78)
  $lh = [int]($lw * ($logo29.Height / [double]$logo29.Width))
  $g.DrawImage($logo29, $badgeX + [int](($badgeSize - $lw) / 2), $badgeY + [int](($badgeSize - $lh) / 2), $lw, $lh)

  $img.Dispose()
  $ms.Dispose()
  $bmp.Save($aboutMainPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $g.Dispose()
  $bmp.Dispose()
}

# 7. Patch About cau_chuyen.png doctor coat Hoa Linh logo
$ccPath = Join-Path $root "theme-assets\img\about\cau_chuyen.png"
if (Test-Path $ccPath) {
  $bytes = [System.IO.File]::ReadAllBytes($ccPath)
  $ms = New-Object System.IO.MemoryStream(,$bytes)
  $img = [System.Drawing.Image]::FromStream($ms)
  $bmp = New-Object System.Drawing.Bitmap($img.Width, $img.Height)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, 0, 0, $img.Width, $img.Height)

  $bx = [int]($img.Width * 0.59)
  $by = [int]($img.Height * 0.08)
  $bw = [int]($img.Width * 0.185)
  $bh = [int]($img.Height * 0.25)
  $coatColor = $bmp.GetPixel($bx - 8, $by + [int]($bh / 2))
  $coatBrush = New-Object System.Drawing.SolidBrush($coatColor)
  $g.FillRectangle($coatBrush, $bx, $by, $bw, $bh)

  $lw = [int]($bw * 0.68)
  $lh = [int]($lw * ($logo29.Height / [double]$logo29.Width))
  $g.DrawImage($logo29, $bx + [int](($bw - $lw) / 2), $by + [int](($bh - $lh) / 2), $lw, $lh)

  $img.Dispose()
  $ms.Dispose()
  $bmp.Save($ccPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
}

$logo29.Dispose()
Write-Output "Rebranded all Hoa Linh logo image assets to Logo 29 successfully!"
