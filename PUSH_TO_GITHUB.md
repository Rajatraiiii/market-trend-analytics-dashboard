# Instructions to Push Code to GitHub

Follow these commands in your terminal to push your code to GitHub:

## Step 1: Initialize Git Repository (if not already done)
```bash
cd /Users/rajatrai/react-chart
git init
```

## Step 2: Add Remote Repository
```bash
git remote add origin https://github.com/Rajatraiiii/market-trend-analytics-dashboard.git
```

## Step 3: Add All Files
```bash
git add .
```

## Step 4: Commit Changes
```bash
git commit -m "Initial commit: Social Media Trend Detection Dashboard with dynamic charts and About page"
```

## Step 5: Set Branch and Push
```bash
git branch -M main
git push -u origin main
```

## Alternative: If you need to use SSH instead of HTTPS
```bash
git remote set-url origin git@github.com:Rajatraiiii/market-trend-analytics-dashboard.git
```

## Troubleshooting

If you get an error about Xcode Command Line Tools:
1. Install Xcode Command Line Tools:
```bash
xcode-select --install
```

If you encounter authentication issues:
1. Use GitHub Personal Access Token instead of password
2. Or set up SSH keys for GitHub

If the remote already exists:
```bash
git remote set-url origin https://github.com/Rajatraiiii/market-trend-analytics-dashboard.git
```

