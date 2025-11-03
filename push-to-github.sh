#!/bin/bash

# Script to push code to GitHub
# Run this script: bash push-to-github.sh

cd /Users/rajatrai/react-chart

echo "🚀 Starting Git push to GitHub..."

# Initialize git if not already done
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
fi

# Add remote (or update if exists)
echo "🔗 Setting up remote repository..."
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/Rajatraiiii/market-trend-analytics-dashboard.git

# Add all files
echo "📝 Adding files..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "Initial commit: Social Media Trend Detection Dashboard with dynamic charts and About page

Features:
- Dynamic filtering (date range, hashtags, sentiment, engagement)
- Interactive charts with real-time updates
- Time granularity selection (day/week/month/year)
- About page with project description
- Responsive design
- Peak activity detection"

# Set main branch
git branch -M main

# Push to GitHub
echo "☁️  Pushing to GitHub..."
git push -u origin main

echo "✅ Done! Your code has been pushed to GitHub."
echo "🔗 Repository: https://github.com/Rajatraiiii/market-trend-analytics-dashboard"

