$ErrorActionPreference = "Stop"

$api = Start-Process -FilePath "npm" -ArgumentList "run api" -PassThru -WindowStyle Hidden
try {
  npm run dev
}
finally {
  if ($api -and -not $api.HasExited) {
    Stop-Process -Id $api.Id -Force
  }
}
