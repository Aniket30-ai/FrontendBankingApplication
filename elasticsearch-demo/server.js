const express = require('express');
const { Client } = require('@elastic/elasticsearch');

const app = express();
const port = 3000;

// ✅ Connect to Elasticsearch
const client = new Client({ node: 'http://localhost:9200' });

/**
 * Search Endpoint
 * Example: GET /search?query=elasticsearch
 */
app.get('/_search', async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ error: 'Missing query parameter.' });
  }

  try {
    const { body } = await client.search({
      index: 'your_index_name', // 🔁 Replace with your actual index name
      body: {
        query: {
          match: {
            title: query // 🔁 Replace 'title' with your actual field name
          }
        }
      }
    });

    res.json(body.hits.hits); // ✅ Return only search results
  } catch (err) {
    console.error('Search error:', err.meta || err);
    res.status(500).json({ error: 'Search failed.' });
  }
});

app.listen(port, () => {
  console.log(`✅ Express server running on http://localhost:${port}`);
});
