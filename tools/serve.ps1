param(
  [string]$Root = "site",
  [int]$Port = 8787
)
# Zero-install static file server for previewing site/ on Windows.
# Uses the HttpListener built into .NET; nothing to download.
$ErrorActionPreference = 'Stop'
$rootFull = (Resolve-Path $Root).Path
$types = @{
  '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'
  '.svg'='image/svg+xml'; '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.gif'='image/gif'
  '.webp'='image/webp'; '.ico'='image/x-icon'; '.txt'='text/plain; charset=utf-8'; '.json'='application/json'
  '.woff'='font/woff'; '.woff2'='font/woff2'; '.pdf'='application/pdf'; '.xml'='application/xml'
  '.md'='text/markdown; charset=utf-8'
}
# Never served, whatever the root is: anything beginning with a dot (.env,
# .git, .claude) and the dependency folder. The status page is served from the
# project root, so this is the line that keeps secrets off the wire.
function Test-Denied([string]$requestPath) {
  foreach ($seg in $requestPath.Split('/')) {
    if ($seg -eq '') { continue }
    if ($seg.StartsWith('.') -or $seg -eq 'node_modules') { return $true }
  }
  return $false
}
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
try {
  $listener.Start()
} catch {
  Write-Output "Port $Port is already in use. Stop the other server, or run this with -Port $($Port + 1)."
  exit 1
}
Write-Output "Serving $rootFull at http://localhost:$Port/  (Ctrl+C to stop)"
try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
    $path = [uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    if ($path.EndsWith('/')) { $path += 'index.html' }
    $file = [System.IO.Path]::GetFullPath((Join-Path $rootFull $path.TrimStart('/')))
    $res = $ctx.Response
    if ($file.StartsWith($rootFull) -and -not (Test-Denied $path) -and (Test-Path $file -PathType Leaf)) {
      $ext = [System.IO.Path]::GetExtension($file).ToLower()
      $res.ContentType = if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' }
      $res.Headers['Cache-Control'] = 'no-store'
      $bytes = [System.IO.File]::ReadAllBytes($file)
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $res.StatusCode = 404
      $msg = [System.Text.Encoding]::UTF8.GetBytes("Not found: $path")
      $res.ContentType = 'text/plain'
      $res.ContentLength64 = $msg.Length
      $res.OutputStream.Write($msg, 0, $msg.Length)
    }
    $res.OutputStream.Close()
    } catch {
      Write-Output ("Could not serve {0}: {1}" -f $path, $_.Exception.Message)
      try { $ctx.Response.Abort() } catch {}
    }
  }
} finally {
  $listener.Stop()
}
