import React, { useState, useMemo } from 'react';
import { generateSampleData } from '../utils/sampleData';
import LineChart from './charts/LineChart';
import BarChart from './charts/BarChart';
import PieChart from './charts/PieChart';

function Dashboard() {
  const [data] = useState(() => generateSampleData());
  const [selectedHashtags, setSelectedHashtags] = useState([]);
  const [dateRange, setDateRange] = useState({ start: '2021-01-01', end: '2024-01-01' });
  const [timeGranularity, setTimeGranularity] = useState('month');
  const [minEngagement, setMinEngagement] = useState(0);
  const [selectedSentiment, setSelectedSentiment] = useState('all');

  const filteredData = useMemo(() => {
    return data.filter(post => {
      const postDate = post.timestamp.toISOString().split('T')[0];
      if (postDate < dateRange.start || postDate > dateRange.end) return false;

      if (selectedHashtags.length > 0) {
        const hasMatchingHashtag = post.hashtags.some(tag => selectedHashtags.includes(tag));
        if (!hasMatchingHashtag) return false;
      }

      const engagement = post.likes + post.retweets;
      if (engagement < minEngagement) return false;

      if (selectedSentiment !== 'all' && post.sentiment !== selectedSentiment) return false;

      return true;
    });
  }, [data, selectedHashtags, dateRange, minEngagement, selectedSentiment]);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      {/* Add filters and charts here */}
      <LineChart data={filteredData} />
      <BarChart data={filteredData} />
      <PieChart data={filteredData} />
    </div>
  );
}

export default Dashboard;