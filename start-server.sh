#!/bin/bash

# Script untuk menjalankan server dalam mode yang berbeda

case "$1" in
  "dev"|"development")
    echo "🔧 Starting Development Server..."
    echo "📍 Host: localhost:5000"
    NODE_ENV=development npm run start:dev
    ;;
  "prod"|"production")
    echo "🚀 Starting Production Server..."
    echo "📍 Host: 0.0.0.0:5000"
    NODE_ENV=production npm run start:prod
    ;;
  "test-dev")
    echo "🧪 Testing Development Environment..."
    echo "📍 Checking localhost:5000"
    NODE_ENV=development npm run start:dev &
    SERVER_PID=$!
    sleep 5
    curl -f http://localhost:5000/v1/menu/categories || echo "❌ Development server test failed"
    kill $SERVER_PID
    ;;
  "test-prod")
    echo "🧪 Testing Production Environment..."
    echo "📍 Checking 0.0.0.0:5000"
    NODE_ENV=production npm run start:prod &
    SERVER_PID=$!
    sleep 5
    curl -f http://0.0.0.0:5000/v1/menu/categories || echo "❌ Production server test failed"
    kill $SERVER_PID
    ;;
  *)
    echo "Usage: $0 {dev|prod|test-dev|test-prod}"
    echo ""
    echo "Commands:"
    echo "  dev       - Start development server (localhost:5000)"
    echo "  prod      - Start production server (0.0.0.0:5000)"
    echo "  test-dev  - Test development environment"
    echo "  test-prod - Test production environment"
    exit 1
    ;;
esac
