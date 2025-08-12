$headers = @{
    "Content-Type" = "application/json"
}

$body = @{
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8080/api/auth/login" -Method POST -Headers $headers -Body $body
    Write-Host "SUCCESS: $($response.StatusCode)"
    Write-Host "Response: $($response.Content)"
} catch {
    Write-Host "ERROR: $($_.Exception.Response.StatusCode)"
    Write-Host "Response: $($_.Exception.Response | Get-Content)"
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "This is a 401 Unauthorized error - check the backend logs for detailed debugging info"
    }
}
