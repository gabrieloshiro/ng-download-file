#!/bin/bash

# Build script for ng-download-file Docker image

# Set script to exit on any error
set -e

# Configuration
IMAGE_NAME="ng-download-file"
IMAGE_TAG="latest"
CONTAINER_NAME="ng-download-file-container"

echo "🚀 Starting Docker build process for ${IMAGE_NAME}..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Remove existing container if it exists
if docker ps -a --format 'table {{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
    echo "🗑️  Removing existing container: ${CONTAINER_NAME}"
    docker rm -f ${CONTAINER_NAME}
fi

# Remove existing image if it exists
if docker images --format 'table {{.Repository}}:{{.Tag}}' | grep -q "^${IMAGE_NAME}:${IMAGE_TAG}$"; then
    echo "🗑️  Removing existing image: ${IMAGE_NAME}:${IMAGE_TAG}"
    docker rmi ${IMAGE_NAME}:${IMAGE_TAG}
fi

# Build the Docker image
echo "🔨 Building Docker image: ${IMAGE_NAME}:${IMAGE_TAG}"
docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Docker image built successfully!"
    echo ""
    echo "📋 Image details:"
    docker images ${IMAGE_NAME}:${IMAGE_TAG}
    echo ""
    echo "🚀 To run the container, use:"
    echo "   docker run -d -p 8080:80 --name ${CONTAINER_NAME} ${IMAGE_NAME}:${IMAGE_TAG}"
    echo ""
    echo "🌐 Then open your browser to: http://localhost:8080"
    echo ""
    echo "🛑 To stop the container, use:"
    echo "   docker stop ${CONTAINER_NAME}"
    echo ""
    echo "🗑️  To remove the container, use:"
    echo "   docker rm ${CONTAINER_NAME}"
else
    echo "❌ Docker build failed!"
    exit 1
fi
