#!/bin/bash

echo "🚀 Gaurav Mishra Portfolio - Quick Start"
echo "========================================"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ npm found"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Installation failed"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Check if resume exists
if [ ! -f "public/Gaurav_Mishra_Resume.pdf" ]; then
    echo "⚠️  Warning: Resume not found in public/ folder"
    echo "   Please add your resume as: public/Gaurav_Mishra_Resume.pdf"
    echo ""
fi

# Ask if user wants to test locally
read -p "🌐 Do you want to start the development server? (y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🚀 Starting development server..."
    echo "   Open http://localhost:3000 in your browser"
    echo ""
    npm run dev
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Add your resume to public/Gaurav_Mishra_Resume.pdf"
echo "2. Test locally with: npm run dev"
echo "3. Deploy to Vercel with: vercel"
echo ""
echo "📖 Read DEPLOY.md for full deployment guide"
echo "🎉 Good luck with your job search!"
