# CI/CD Pipeline Build Script (PowerShell)
# This script builds only the static files for deployment

param(
    [string]$Registry = "your-registry.com",
    [string]$ImageName = "ng-download-file",
    [string]$Tag = "latest"
)

Write-Host "🏗️  Building Angular application for CI/CD pipeline..." -ForegroundColor Green

# Build using the build-only Dockerfile
Write-Host "📦 Building static files..." -ForegroundColor Blue
docker build -t "$Registry/$ImageName`:$Tag" -f Dockerfile.build --target dist .

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build completed successfully!" -ForegroundColor Green
    
    # Extract built files (optional - for copying to external web server)
    Write-Host "📂 Extracting built files..." -ForegroundColor Blue
    docker create --name temp-container "$Registry/$ImageName`:$Tag"
    docker cp temp-container:/dist ./dist-output
    docker rm temp-container
    
    Write-Host "📋 Build artifacts ready:" -ForegroundColor Cyan
    Write-Host "   - Docker image: $Registry/$ImageName`:$Tag" -ForegroundColor White
    Write-Host "   - Static files: ./dist-output/" -ForegroundColor White
    
    Write-Host ""
    Write-Host "🚀 Deployment options:" -ForegroundColor Cyan
    Write-Host "   1. Push to registry: docker push $Registry/$ImageName`:$Tag" -ForegroundColor White
    Write-Host "   2. Copy files to web server: copy ./dist-output/* to your server" -ForegroundColor White
    Write-Host "   3. Use with Kubernetes: kubectl apply -f k8s-deployment.yaml" -ForegroundColor White
    Write-Host "   4. Use with Docker Compose: docker-compose up" -ForegroundColor White
} else {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}
