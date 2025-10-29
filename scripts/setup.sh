#!/bin/bash

# SaaS Starter Kit Setup Script
echo "🚀 Setting up SaaS Starter Kit..."

# Check if bun is installed
if ! command -v bun &> /dev/null; then
    echo "❌ Bun is not installed. Please install bun first:"
    echo "curl -fsSL https://bun.sh/install | bash"
    exit 1
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Copy environment files
echo "📝 Setting up environment files..."
cp backend/.env.example backend/.env
cp frontend/.env.local.example frontend/.env.local

echo "⚠️  Please update the environment files with your actual values:"
echo "   - backend/.env"
echo "   - frontend/.env.local"

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
bun install
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
bun install
cd ..

# Start services with Docker Compose
echo "🐳 Starting services with Docker Compose..."
docker-compose up -d db

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Run database migrations
echo "🗄️  Running database migrations..."
cd backend
alembic upgrade head
cd ..

echo "✅ Setup complete!"
echo ""
echo "🎉 Your SaaS Starter Kit is ready!"
echo ""
echo "To start the development servers:"
echo "  Backend:  cd backend && bun run dev"
echo "  Frontend: cd frontend && bun run dev"
echo ""
echo "Or use Docker Compose:"
echo "  docker-compose up"
echo ""
echo "📚 Don't forget to:"
echo "  1. Update your environment variables"
echo "  2. Configure Stripe keys for payments"
echo "  3. Set up SendGrid for emails"
echo "  4. Configure OAuth providers"
