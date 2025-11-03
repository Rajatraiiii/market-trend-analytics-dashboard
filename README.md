# 📊 Social Media Trend Detection Dashboard

A comprehensive data mining dashboard for analyzing market-related topics from social media platforms like Twitter and Reddit. This interactive React application provides real-time trend analysis, sentiment tracking, and engagement metrics visualization.

![React](https://img.shields.io/badge/React-19.1.1-blue)
![Chart.js](https://img.shields.io/badge/Chart.js-4.5.1-green)
![Vite](https://img.shields.io/badge/Vite-7.0.0-purple)

## 🌟 Features

### Dynamic Data Visualization
- **Post Frequency Over Time**: Line chart showing discussion peaks and trends
- **Top Hashtags**: Bar chart displaying most discussed topics
- **Sentiment Distribution**: Pie chart showing positive/negative/neutral breakdown
- **Sentiment Over Time**: Multi-line chart tracking sentiment trends
- **Hashtag Engagement**: Bar chart showing average engagement per hashtag
- **Word Cloud**: Visual representation of popular hashtags

### Interactive Filters
- **Date Range Selection**: Filter posts by custom date ranges
- **Time Granularity**: Switch between Day, Week, Month, and Year views
- **Hashtag Multi-Selection**: Filter by specific hashtags
- **Minimum Engagement Slider**: Filter posts by engagement threshold
- **Sentiment Filter**: Filter by positive, negative, neutral, or all
- **Real-time Updates**: All charts update dynamically based on filters

### Key Capabilities
- ✅ Peak activity period detection
- ✅ Event-driven spike identification (e.g., Bitcoin price changes)
- ✅ Hashtag co-occurrence analysis
- ✅ Sentiment correlation with posting surges
- ✅ Engagement pattern analysis
- ✅ Responsive design for all devices

## 📈 Data Sources

The dashboard can process data from:
- **Twitter API**: Real-time tweets and engagement data
- **Reddit API**: Posts and comments from relevant subreddits
- **Kaggle CSV**: Historical datasets for analysis
- **Sample Dataset**: 3,000+ posts with realistic patterns

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Rajatraiiii/market-trend-analytics-dashboard.git
cd market-trend-analytics-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 📊 Statistical Analysis

### Hypothesis Testing
- **H₀**: Keyword frequency is constant over time
- **H₁**: Spikes occur at certain events (e.g., Bitcoin price rise)
- **Methods**: Chi-square test and time-series analysis

### Metrics Calculated
- **Sentiment Score**: Categorized as positive, negative, or neutral
- **Trending Index**: (likes + retweets) / time
- **Hashtag Frequency**: Number of occurrences per hashtag

### Proximity Measures
- **Cosine Similarity**: For comparing text posts (tweet similarity)
- **Jaccard Similarity**: For overlapping hashtags (hashtag overlap)
- **Euclidean Distance**: For numerical features (engagement, sentiment score)

## 🛠️ Technology Stack

- **React 19.1.1**: UI framework
- **Chart.js 4.5.1**: Charting library
- **React-ChartJS-2**: React wrapper for Chart.js
- **Vite 7.0.0**: Build tool and dev server
- **ESLint**: Code linting

## 📁 Project Structure

```
market-trend-analytics-dashboard/
├── src/
│   ├── App.jsx          # Main dashboard component with filters
│   ├── App.css          # Dashboard styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles
├── public/
│   └── vite.svg
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Project Objective

The primary objective is to detect trending topics and patterns that indicate market sentiment by analyzing social media data. The dashboard helps identify:
- When specific topics become popular
- How sentiment changes over time
- Which hashtags drive the most engagement
- Correlation between events and social media activity
- Predictive patterns for market movements

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Author

**Rajatraiiii**

- GitHub: [@Rajatraiiii](https://github.com/Rajatraiiii)

## 🙏 Acknowledgments

- Built with React and Chart.js
- Inspired by social media trend analysis methodologies
- Data mining and statistical analysis techniques

---

⭐ If you find this project helpful, please give it a star on GitHub!
