# run-tests.ps1: run the tests, then open the newest report (Windows)
Set-Location -Path $PSScriptRoot

# Run the tests. The script waits here until the run finishes.
npx.cmd playwright test
$testExitCode = $LASTEXITCODE

# Report folders are named by timestamp, so the newest sorts last
$latest = Get-ChildItem -Path .\reports -Directory |
          Sort-Object Name |
          Select-Object -Last 1

if ($latest) {
    # show-report keeps a local server running, so start it in its own window
    Start-Process -FilePath "cmd.exe" `
        -ArgumentList "/k npx playwright show-report `"$($latest.FullName)`"" `
        -WorkingDirectory $PSScriptRoot
}

exit $testExitCode
