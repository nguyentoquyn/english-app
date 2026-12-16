$ErrorActionPreference = 'Stop'
$apk = "mobile/android/app/build/outputs/apk/release/app-release.apk"
$tools = Join-Path $env:LOCALAPPDATA 'wiuedu-build/android-sdk/build-tools/35.0.0'
function Get-WiuSigner($File) {
    $lines = & "$tools/apksigner.bat" verify --print-certs $File
    if ($LASTEXITCODE -ne 0) { throw "Invalid signature" }
    $cert = $lines | Select-String 'Signer #1 certificate SHA-256 digest: ([a-f0-9]{64})'
    if (!$cert) { throw "Missing signer" }
    return $cert.Matches[0].Groups[1].Value
}
if ((Get-WiuSigner $apk) -ne (Get-WiuSigner 'public/wiuedu.apk')) { throw 'Signer mismatch' }
$meta = & "$tools/aapt.exe" dump badging $apk | Select-Object -First 1
if (!$meta.Contains("name='app.wiuedu.learn' versionCode='9' versionName='0.7.0'")) { throw $meta }
$entries = & "$tools/aapt.exe" list $apk
foreach ($file in @('runtime.js','runtime.wasm','chat.js','index.html','license.txt')) {
    if ($entries -notcontains "assets/lab/$file") { throw "Missing $file" }
}
node scripts/release-snapshot.mjs
if ($LASTEXITCODE -ne 0) { throw 'Snapshot failed' }
$sha = (Get-FileHash -LiteralPath $apk -Algorithm SHA256).Hash.ToLowerInvariant()
Copy-Item -LiteralPath $apk -Destination 'public/wiuedu.apk'
if ((Get-FileHash 'public/wiuedu.apk').Hash -ne $sha) { throw 'Copy failed' }
"$sha  wiuedu.apk" | Set-Content -Encoding ascii -LiteralPath 'public/wiuedu.apk.sha256'
Write-Output "$meta $sha"
