import React from 'react';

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
  );
}

export default AboutPage;