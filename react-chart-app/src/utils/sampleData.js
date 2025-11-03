export const generateSampleData = () => {
  const posts = [];
  const hashtags = ['bitcoin', 'crypto', 'btc', 'blockchain', 'ethereum', 'cryptocurrency', 'invest', 'trading', 'hodl', 'bullrun', 'altcoin', 'defi', 'nft', 'web3'];
  const sentiments = ['positive', 'negative', 'neutral'];

  const startDate = new Date('2021-01-01');
  const endDate = new Date('2024-01-01');

  for (let i = 0; i < 3000; i++) {
    const randomDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    const isSpike = Math.random() < 0.15;
    const postCount = isSpike ? Math.floor(Math.random() * 50) + 10 : Math.floor(Math.random() * 5) + 1;

    for (let j = 0; j < postCount; j++) {
      const postHashtags = [];
      const numHashtags = Math.floor(Math.random() * 4) + 1;
      for (let k = 0; k < numHashtags; k++) {
        const hashtag = hashtags[Math.floor(Math.random() * hashtags.length)];
        if (!postHashtags.includes(hashtag)) {
          postHashtags.push(hashtag);
        }
      }

      const sentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
      const likes = Math.floor(Math.random() * (isSpike ? 10000 : 1000)) + (sentiment === 'positive' ? 500 : 0);
      const retweets = Math.floor(likes * (Math.random() * 0.3 + 0.1));

      posts.push({
        id: `${i}-${j}`,
        timestamp: new Date(randomDate.getTime() + j * 60000),
        hashtags: postHashtags,
        likes,
        retweets,
        sentiment,
        text: `Sample post about ${postHashtags[0]}`
      });
    }
  }

  return posts.sort((a, b) => a.timestamp - b.timestamp);
};