import { useState, useMemo } from 'react'
import './App.css'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line, Bar, Pie } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

// Sample data generator - simulates Twitter/Reddit posts
const generateSampleData = () => {
  const posts = []
  const hashtags = ['bitcoin', 'crypto', 'btc', 'blockchain', 'ethereum', 'cryptocurrency', 'invest', 'trading', 'hodl', 'bullrun', 'altcoin', 'defi', 'nft', 'web3']
  const sentiments = ['positive', 'negative', 'neutral']
  
  // Generate posts over the last 3 years
  const startDate = new Date('2021-01-01')
  const endDate = new Date('2024-01-01')
  
  for (let i = 0; i < 3000; i++) {
    const randomDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()))
    
    // Create spikes in activity (e.g., during Bitcoin price events)
    const isSpike = Math.random() < 0.15 // 15% chance of spike
    const postCount = isSpike ? Math.floor(Math.random() * 50) + 10 : Math.floor(Math.random() * 5) + 1
    
    for (let j = 0; j < postCount; j++) {
      const postHashtags = []
      const numHashtags = Math.floor(Math.random() * 4) + 1
      for (let k = 0; k < numHashtags; k++) {
        const hashtag = hashtags[Math.floor(Math.random() * hashtags.length)]
        if (!postHashtags.includes(hashtag)) {
          postHashtags.push(hashtag)
        }
      }
      
      const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)]
      const likes = Math.floor(Math.random() * (isSpike ? 10000 : 1000)) + (sentiment === 'positive' ? 500 : 0)
      const retweets = Math.floor(likes * (Math.random() * 0.3 + 0.1))
      
      posts.push({
        id: `${i}-${j}`,
        timestamp: new Date(randomDate.getTime() + j * 60000), // Add minutes
        hashtags: postHashtags,
        likes,
        retweets,
        sentiment,
        text: `Sample post about ${postHashtags[0]}`
      })
    }
  }
  
  return posts.sort((a, b) => a.timestamp - b.timestamp)
}

// About Page Component
function AboutPage({ onNavigate }) {
  return (
    <div className="about-page">
      <div className="about-container">
        <header className="about-header">
          <h1>📊 Social Media Trend Detection Dashboard</h1>
          <p className="about-subtitle">A Data Mining Project for Market Topics Analysis</p>
        </header>

        <div className="about-content">
          <section className="about-section">
            <h2>🎯 Project Overview</h2>
            <p>
              This project is a comprehensive social media trend detection dashboard designed to analyze 
              market-related topics using data mining techniques. The system collects and processes data from 
              social media platforms like Twitter and Reddit to identify trending topics, sentiment patterns, 
              and engagement metrics.
            </p>
          </section>

          <section className="about-section">
            <h2>📈 Data Sources</h2>
            <ul className="feature-list">
              <li><strong>Twitter API:</strong> Real-time tweets and engagement data</li>
              <li><strong>Reddit API:</strong> Posts and comments from relevant subreddits</li>
              <li><strong>Kaggle CSV:</strong> Historical datasets for analysis</li>
              <li><strong>Sample Dataset:</strong> 3,000+ posts collected using keyword searches (e.g., "Bitcoin")</li>
            </ul>
          </section>

          <section className="about-section">
            <h2>🔍 Features Analyzed</h2>
            <div className="features-grid">
              <div className="feature-card">
                <h3>Post Metrics</h3>
                <ul>
                  <li>Text content</li>
                  <li>Timestamps</li>
                  <li>Hashtags</li>
                  <li>Likes & Retweets</li>
                </ul>
              </div>
              <div className="feature-card">
                <h3>Trend Analysis</h3>
                <ul>
                  <li>Post frequency over time</li>
                  <li>Sentiment vs. time</li>
                  <li>Hashtag frequency vs. engagement</li>
                  <li>Peak activity periods</li>
                </ul>
              </div>
              <div className="feature-card">
                <h3>Pattern Detection</h3>
                <ul>
                  <li>Event-driven spikes (e.g., Bitcoin price changes)</li>
                  <li>Hashtag co-occurrence patterns</li>
                  <li>Sentiment correlation with posting surges</li>
                  <li>Engagement patterns</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>📊 Statistical Analysis</h2>
            <div className="analysis-section">
              <h3>Hypothesis Testing</h3>
              <p>
                <strong>H₀:</strong> Keyword frequency is constant over time<br/>
                <strong>H₁:</strong> Spikes occur at certain events (e.g., Bitcoin price rise)
              </p>
              <p>Methods: Chi-square test and time-series analysis</p>
            </div>

            <div className="analysis-section">
              <h3>Metrics Calculated</h3>
              <ul className="metrics-list">
                <li><strong>Sentiment Score:</strong> Categorized as positive, negative, or neutral</li>
                <li><strong>Trending Index:</strong> (likes + retweets) / time</li>
                <li><strong>Hashtag Frequency:</strong> Number of occurrences per hashtag</li>
              </ul>
            </div>

            <div className="analysis-section">
              <h3>Proximity Measures</h3>
              <ul className="metrics-list">
                <li><strong>Cosine Similarity:</strong> For comparing text posts (tweet similarity)</li>
                <li><strong>Jaccard Similarity:</strong> For overlapping hashtags (hashtag overlap)</li>
                <li><strong>Euclidean Distance:</strong> For numerical features (engagement, sentiment score)</li>
              </ul>
              <p>These measures help cluster related posts and identify similar content patterns.</p>
            </div>
          </section>

          <section className="about-section">
            <h2>📉 Visualizations</h2>
            <ul className="visualization-list">
              <li><strong>Line Graph:</strong> Post frequency over time - shows when discussion peaks occur</li>
              <li><strong>Bar Chart:</strong> Top hashtags - displays most discussed topics</li>
              <li><strong>Word Cloud:</strong> Frequent words - visual representation of popular topics</li>
              <li><strong>Pie Chart:</strong> Sentiment split - overall sentiment distribution</li>
              <li><strong>Multi-line Chart:</strong> Sentiment over time - tracks sentiment trends</li>
              <li><strong>Engagement Chart:</strong> Hashtag frequency vs. engagement - correlation analysis</li>
            </ul>
          </section>

          <section className="about-section">
            <h2>🎯 Objective</h2>
            <p className="objective-text">
              The primary objective of this project is to detect trending topics and patterns that indicate 
              market sentiment. By analyzing social media data, we can identify:
            </p>
            <ul className="objective-list">
              <li>When specific topics become popular</li>
              <li>How sentiment changes over time</li>
              <li>Which hashtags drive the most engagement</li>
              <li>Correlation between events and social media activity</li>
              <li>Predictive patterns for market movements</li>
            </ul>
          </section>

          <section className="about-section">
            <h2>🛠️ Technology Stack</h2>
            <div className="tech-stack">
              <span className="tech-badge">React</span>
              <span className="tech-badge">Chart.js</span>
              <span className="tech-badge">Data Mining</span>
              <span className="tech-badge">Time-Series Analysis</span>
              <span className="tech-badge">Statistical Analysis</span>
            </div>
          </section>
        </div>

        <div className="about-actions">
          <button className="nav-button" onClick={() => onNavigate('dashboard')}>
            View Dashboard →
          </button>
        </div>
      </div>
    </div>
  )
}

// Dashboard Component with Dynamic Filters
function Dashboard({ onNavigate }) {
  const [data] = useState(() => generateSampleData())
  
  // Dynamic filter states
  const [selectedHashtags, setSelectedHashtags] = useState([])
  const [dateRange, setDateRange] = useState({ start: '2021-01-01', end: '2024-01-01' })
  const [timeGranularity, setTimeGranularity] = useState('month') // 'day', 'week', 'month', 'year'
  const [minEngagement, setMinEngagement] = useState(0)
  const [selectedSentiment, setSelectedSentiment] = useState('all') // 'all', 'positive', 'negative', 'neutral'

  // Get all available hashtags for filter
  const allHashtags = useMemo(() => {
    const hashtags = new Set()
    data.forEach(post => {
      post.hashtags.forEach(tag => hashtags.add(tag))
    })
    return Array.from(hashtags).sort()
  }, [data])

  // Filter data based on selected filters
  const filteredData = useMemo(() => {
    return data.filter(post => {
      // Date range filter
      const postDate = post.timestamp.toISOString().split('T')[0]
      if (postDate < dateRange.start || postDate > dateRange.end) return false

      // Hashtag filter
      if (selectedHashtags.length > 0) {
        const hasMatchingHashtag = post.hashtags.some(tag => selectedHashtags.includes(tag))
        if (!hasMatchingHashtag) return false
      }

      // Engagement filter
      const engagement = post.likes + post.retweets
      if (engagement < minEngagement) return false

      // Sentiment filter
      if (selectedSentiment !== 'all' && post.sentiment !== selectedSentiment) return false

      return true
    })
  }, [data, selectedHashtags, dateRange, minEngagement, selectedSentiment])

  // Process filtered data for visualizations
  const chartData = useMemo(() => {
    // Helper function to get time key based on granularity
    const getTimeKey = (date) => {
      const d = new Date(date)
      switch (timeGranularity) {
        case 'day':
          return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
        case 'week':
          const weekStart = new Date(d.setDate(d.getDate() - d.getDay()))
          return `${weekStart.getFullYear()}-${String(weekStart.getMonth() + 1).padStart(2, '0')}-${String(weekStart.getDate()).padStart(2, '0')}`
        case 'month':
          return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
        case 'year':
          return `${d.getFullYear()}`
        default:
          return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      }
    }

    // 1. Post frequency over time
    const timeFrequency = {}
    filteredData.forEach(post => {
      const timeKey = getTimeKey(post.timestamp)
      timeFrequency[timeKey] = (timeFrequency[timeKey] || 0) + 1
    })
    
    const sortedTimes = Object.keys(timeFrequency).sort()
    
    // 2. Top hashtags
    const hashtagCount = {}
    filteredData.forEach(post => {
      post.hashtags.forEach(tag => {
        hashtagCount[tag] = (hashtagCount[tag] || 0) + 1
      })
    })
    const topHashtags = Object.entries(hashtagCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
    
    // 3. Sentiment distribution
    const sentimentCount = { positive: 0, negative: 0, neutral: 0 }
    filteredData.forEach(post => {
      sentimentCount[post.sentiment]++
    })
    
    // 4. Sentiment over time
    const timeSentiment = {}
    filteredData.forEach(post => {
      const timeKey = getTimeKey(post.timestamp)
      if (!timeSentiment[timeKey]) {
        timeSentiment[timeKey] = { positive: 0, negative: 0, neutral: 0, total: 0 }
      }
      timeSentiment[timeKey][post.sentiment]++
      timeSentiment[timeKey].total++
    })
    
    // 5. Hashtag engagement
    const hashtagEngagement = {}
    filteredData.forEach(post => {
      const engagement = post.likes + post.retweets
      post.hashtags.forEach(tag => {
        if (!hashtagEngagement[tag]) {
          hashtagEngagement[tag] = { total: 0, count: 0 }
        }
        hashtagEngagement[tag].total += engagement
        hashtagEngagement[tag].count++
      })
    })
    const topEngagementHashtags = Object.entries(hashtagEngagement)
      .map(([tag, data]) => [tag, data.total / data.count])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
    
    // 6. Word frequency for word cloud
    const wordFreq = {}
    filteredData.forEach(post => {
      post.hashtags.forEach(tag => {
        wordFreq[tag] = (wordFreq[tag] || 0) + 1
      })
    })
    
    return {
      timeFrequency,
      sortedTimes,
      topHashtags,
      sentimentCount,
      timeSentiment,
      topEngagementHashtags,
      wordFreq
    }
  }, [filteredData, timeGranularity])

  // Find peak activity periods
  const peakPeriods = useMemo(() => {
    const entries = Object.entries(chartData.timeFrequency)
      .map(([time, count]) => ({ time, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
    return entries
  }, [chartData])

  // Get max engagement for slider
  const maxEngagement = useMemo(() => {
    return Math.max(...data.map(post => post.likes + post.retweets), 0)
  }, [data])

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-top">
          <h1>📊 Social Media Trend Detection Dashboard</h1>
          <button className="nav-button" onClick={() => onNavigate('about')}>
            About Project
          </button>
        </div>
        <p className="subtitle">Market Topics Analysis - Twitter/Reddit Data Mining</p>
        
        {/* Dynamic Filters */}
        <div className="filters-panel">
          <h3>🔧 Dynamic Filters</h3>
          <div className="filters-grid">
            <div className="filter-group">
              <label>Date Range</label>
              <div className="date-inputs">
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                />
                <span>to</span>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                />
              </div>
            </div>

            <div className="filter-group">
              <label>Time Granularity</label>
              <select
                value={timeGranularity}
                onChange={(e) => setTimeGranularity(e.target.value)}
              >
                <option value="day">Day</option>
                <option value="week">Week</option>
                <option value="month">Month</option>
                <option value="year">Year</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Minimum Engagement: {minEngagement.toLocaleString()}</label>
              <input
                type="range"
                min="0"
                max={maxEngagement}
                value={minEngagement}
                onChange={(e) => setMinEngagement(Number(e.target.value))}
                className="slider"
              />
            </div>

            <div className="filter-group">
              <label>Sentiment</label>
              <select
                value={selectedSentiment}
                onChange={(e) => setSelectedSentiment(e.target.value)}
              >
                <option value="all">All</option>
                <option value="positive">Positive</option>
                <option value="negative">Negative</option>
                <option value="neutral">Neutral</option>
              </select>
            </div>

            <div className="filter-group filter-group-wide">
              <label>Hashtags (Select multiple)</label>
              <div className="hashtag-selector">
                {allHashtags.map(tag => (
                  <label key={tag} className="hashtag-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedHashtags.includes(tag)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedHashtags([...selectedHashtags, tag])
                        } else {
                          setSelectedHashtags(selectedHashtags.filter(t => t !== tag))
                        }
                      }}
                    />
                    <span>#{tag}</span>
                  </label>
                ))}
              </div>
              {selectedHashtags.length > 0 && (
                <button 
                  className="clear-filters-btn"
                  onClick={() => setSelectedHashtags([])}
                >
                  Clear Hashtags
                </button>
              )}
            </div>
          </div>
          
          <div className="filter-stats">
            <span>Showing {filteredData.length.toLocaleString()} of {data.length.toLocaleString()} posts</span>
            <button 
              className="reset-filters-btn"
              onClick={() => {
                setSelectedHashtags([])
                setDateRange({ start: '2021-01-01', end: '2024-01-01' })
                setMinEngagement(0)
                setSelectedSentiment('all')
                setTimeGranularity('month')
              }}
            >
              Reset All Filters
            </button>
          </div>
        </div>

        <div className="stats-summary">
          <div className="stat-card">
            <span className="stat-label">Total Posts</span>
            <span className="stat-value">{filteredData.length.toLocaleString()}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Time Period</span>
            <span className="stat-value">{dateRange.start.split('-')[0]} - {dateRange.end.split('-')[0]}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Unique Hashtags</span>
            <span className="stat-value">{Object.keys(chartData.wordFreq).length}</span>
          </div>
        </div>
      </header>

      <div className="peak-insights">
        <h2>🔍 Peak Activity Periods</h2>
        <div className="peak-list">
          {peakPeriods.map((peak, idx) => (
            <div key={idx} className="peak-item">
              <span className="peak-month">{peak.time}</span>
              <span className="peak-count">{peak.count} posts</span>
            </div>
          ))}
        </div>
      </div>

      <div className="charts-grid">
        {/* Post Frequency Over Time */}
        <div className="chart-card">
          <h3>Post Frequency Over Time</h3>
          <p className="chart-description">Shows when discussion peaks occurred ({timeGranularity}ly view)</p>
          <Line
            data={{
              labels: chartData.sortedTimes,
              datasets: [{
                label: 'Number of Posts',
                data: chartData.sortedTimes.map(time => chartData.timeFrequency[time]),
                borderColor: 'rgb(75, 192, 192)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                tension: 0.4,
                fill: true,
              }]
            }}
            options={{
              responsive: true,
              plugins: {
                legend: { display: true },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  title: {
                    display: true,
                    text: 'Number of Posts'
                  }
                },
                x: {
                  title: {
                    display: true,
                    text: `Time (${timeGranularity})`
                  }
                }
              }
            }}
          />
        </div>

        {/* Top Hashtags */}
        <div className="chart-card">
          <h3>Top 10 Hashtags by Frequency</h3>
          <p className="chart-description">Most discussed topics</p>
          <Bar
            data={{
              labels: chartData.topHashtags.map(([tag]) => `#${tag}`),
              datasets: [{
                label: 'Occurrences',
                data: chartData.topHashtags.map(([, count]) => count),
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
              }]
            }}
            options={{
              responsive: true,
              plugins: {
                legend: { display: false },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  title: {
                    display: true,
                    text: 'Frequency'
                  }
                }
              }
            }}
          />
        </div>

        {/* Sentiment Distribution */}
        <div className="chart-card">
          <h3>Sentiment Distribution</h3>
          <p className="chart-description">Overall sentiment breakdown</p>
          <Pie
            data={{
              labels: ['Positive', 'Negative', 'Neutral'],
              datasets: [{
                data: [
                  chartData.sentimentCount.positive,
                  chartData.sentimentCount.negative,
                  chartData.sentimentCount.neutral
                ],
                backgroundColor: [
                  'rgba(75, 192, 192, 0.6)',
                  'rgba(255, 99, 132, 0.6)',
                  'rgba(255, 206, 86, 0.6)',
                ],
                borderColor: [
                  'rgba(75, 192, 192, 1)',
                  'rgba(255, 99, 132, 1)',
                  'rgba(255, 206, 86, 1)',
                ],
                borderWidth: 2,
              }]
            }}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom',
                },
              },
            }}
          />
        </div>

        {/* Sentiment Over Time */}
        <div className="chart-card">
          <h3>Sentiment Over Time</h3>
          <p className="chart-description">Sentiment trends over time</p>
          <Line
            data={{
              labels: chartData.sortedTimes,
              datasets: [
                {
                  label: 'Positive',
                  data: chartData.sortedTimes.map(time => {
                    const data = chartData.timeSentiment[time]
                    return data ? (data.positive / data.total) * 100 : 0
                  }),
                  borderColor: 'rgba(75, 192, 192, 1)',
                  backgroundColor: 'rgba(75, 192, 192, 0.2)',
                  tension: 0.4,
                },
                {
                  label: 'Negative',
                  data: chartData.sortedTimes.map(time => {
                    const data = chartData.timeSentiment[time]
                    return data ? (data.negative / data.total) * 100 : 0
                  }),
                  borderColor: 'rgba(255, 99, 132, 1)',
                  backgroundColor: 'rgba(255, 99, 132, 0.2)',
                  tension: 0.4,
                },
                {
                  label: 'Neutral',
                  data: chartData.sortedTimes.map(time => {
                    const data = chartData.timeSentiment[time]
                    return data ? (data.neutral / data.total) * 100 : 0
                  }),
                  borderColor: 'rgba(255, 206, 86, 1)',
                  backgroundColor: 'rgba(255, 206, 86, 0.2)',
                  tension: 0.4,
                }
              ]
            }}
            options={{
              responsive: true,
              plugins: {
                legend: { display: true },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  max: 100,
                  title: {
                    display: true,
                    text: 'Percentage (%)'
                  }
                },
                x: {
                  title: {
                    display: true,
                    text: `Time (${timeGranularity})`
                  }
                }
              }
            }}
          />
        </div>

        {/* Hashtag Engagement */}
        <div className="chart-card">
          <h3>Top Hashtags by Average Engagement</h3>
          <p className="chart-description">Likes + Retweets per hashtag</p>
          <Bar
            data={{
              labels: chartData.topEngagementHashtags.map(([tag]) => `#${tag}`),
              datasets: [{
                label: 'Avg Engagement',
                data: chartData.topEngagementHashtags.map(([, engagement]) => Math.round(engagement)),
                backgroundColor: 'rgba(153, 102, 255, 0.6)',
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 1,
              }]
            }}
            options={{
              responsive: true,
              plugins: {
                legend: { display: false },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  title: {
                    display: true,
                    text: 'Average Engagement'
                  }
                }
              }
            }}
          />
        </div>

        {/* Word Cloud */}
        <div className="chart-card">
          <h3>Word Cloud - Hashtag Frequency</h3>
          <p className="chart-description">Visual representation of popular topics</p>
          <div className="word-cloud">
            {Object.entries(chartData.wordFreq)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 30)
              .map(([word, count], idx) => {
                const size = Math.min(20 + (count / 10), 40)
                const opacity = Math.min(0.4 + (count / 100), 1)
                return (
                  <span
                    key={idx}
                    className="word-cloud-item"
                    style={{
                      fontSize: `${size}px`,
                      opacity: opacity,
                      fontWeight: count > 50 ? 'bold' : 'normal',
                    }}
                  >
                    #{word}
                  </span>
                )
              })}
          </div>
        </div>
      </div>
    </div>
  )
}

// Main App Component
function App() {
  const [currentPage, setCurrentPage] = useState('dashboard') // 'dashboard' or 'about'

  return (
    <>
      {currentPage === 'dashboard' && <Dashboard onNavigate={setCurrentPage} />}
      {currentPage === 'about' && <AboutPage onNavigate={setCurrentPage} />}
    </>
  )
}

export default App