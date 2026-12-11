$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:8787/")
$listener.Start()
Write-Output "HEARTS IN BETWEEN rodando em http://localhost:8787/"

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".svg"  = "image/svg+xml"
  ".json" = "application/json"
}

while ($listener.IsListening) {
  $context = $listener.GetContext()
  $relPath = $context.Request.Url.LocalPath.TrimStart('/')
  if ([string]::IsNullOrWhiteSpace($relPath)) { $relPath = "index.html" }
  $fullPath = Join-Path $root ($relPath -replace '/', '\')

  if (Test-Path $fullPath -PathType Leaf) {
    $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
    $context.Response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
    $bytes = [System.IO.File]::ReadAllBytes($fullPath)
    $context.Response.ContentLength64 = $bytes.Length
    $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  } else {
    $context.Response.StatusCode = 404
    $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
    $context.Response.OutputStream.Write($msg, 0, $msg.Length)
  }
  $context.Response.OutputStream.Close()
}
