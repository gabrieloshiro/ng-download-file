# PowerShell script to build ng-download-file Docker image
# NOTE: This builds a complete image with nginx included - good for local development
# For production/CI-CD, consider using Dockerfile.build or build-pipeline.ps1

# Configuration
$ImageName = "ng-download-file"
$ImageTag = "latest"
$ContainerName = "ng-download-file-container"

Write-Host "🚀 Starting Docker build process for $ImageName..." -ForegroundColor Green

# Check if Docker is running
try {
    docker info | Out-Null
    if ($LASTEXITCODE -ne 0) {
        throw "Docker command failed"
    }
} catch {
    Write-Host "❌ Docker is not running. Please start Docker and try again." -ForegroundColor Red
    exit 1
}

# Remove existing container if it exists
$existingContainer = docker ps -a --format "table {{.Names}}" | Where-Object { $_ -eq $ContainerName }
if ($existingContainer) {
    Write-Host "🗑️  Removing existing container: $ContainerName" -ForegroundColor Yellow
    docker rm -f $ContainerName
}

# Remove existing image if it exists
$existingImage = docker images --format "table {{.Repository}}:{{.Tag}}" | Where-Object { $_ -eq "$ImageName`:$ImageTag" }
if ($existingImage) {
    Write-Host "🗑️  Removing existing image: $ImageName`:$ImageTag" -ForegroundColor Yellow
    docker rmi "$ImageName`:$ImageTag"
}

# Build the Docker image
Write-Host "🔨 Building Docker image: $ImageName`:$ImageTag" -ForegroundColor Blue
docker build -t "$ImageName`:$ImageTag" .

# Check if build was successful
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Docker image built successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Image details:" -ForegroundColor Cyan
    docker images "$ImageName`:$ImageTag"
    Write-Host ""
    Write-Host "🚀 To run the container, use:" -ForegroundColor Cyan
    Write-Host "   docker run -d -p 8080:80 --name $ContainerName $ImageName`:$ImageTag" -ForegroundColor White
    Write-Host ""
    Write-Host "🌐 Then open your browser to: http://localhost:8080" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "🛑 To stop the container, use:" -ForegroundColor Cyan
    Write-Host "   docker stop $ContainerName" -ForegroundColor White
    Write-Host ""
    Write-Host "🗑️  To remove the container, use:" -ForegroundColor Cyan
    Write-Host "   docker rm $ContainerName" -ForegroundColor White
} else {
    Write-Host "❌ Docker build failed!" -ForegroundColor Red
    exit 1
}
