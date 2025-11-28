const express = require('express');
const { Client } = require('@elastic/elasticsearch');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors({ origin: 'http://localhost:4200' }));
const client = new Client({ node: 'http://localhost:9200' });

// Updated Elasticsearch client to use HTTPS and basic auth
// const client = new Client({
//   node: 'https://127.0.0.1:9200',
//   auth: {
//     username: 'elastic',      // <-- replace with your ES username

//     password: 'YBs9M91Rg5YyY1XDllVa'      // <-- replace with your ES password
//   },
//   tls: {
//     rejectUnauthorized: false // <-- for self-signed certs, remove or set true for prod
//   }
// });

// Ping ES to verify connection
client.ping({}, (err) => {
  if (err) {
    console.error('❌ Elasticsearch cluster is down!', err);
  } else {
    console.log('✅ Elasticsearch is up!');
  }
});
app.get('/_search', async (req, res) => {
  const { query } = req.query;
  console.log('🟡 Received search query:', query);

  if (!query) {
    return res.status(400).json({ error: 'Missing query parameter.' });
  }

  try {
   const response = await client.search({
  index: 'transaction',
  body: {
    query: {
      multi_match: {
        query: query,
        //  type: "phrase_prefix",
        fields: ['title', 'description','transactionId']  // add your fields here
      }
    }
  },
  size: 1000
});


    console.log(`✅ Found ${response.hits.hits.length} results`);
    res.json(response.hits.hits);
  } catch (err) {
    console.error('❌ Search error:', err);
    const elasticError = err.meta?.body?.error || err;
    res.status(500).json({ error: 'Search failed.', details: elasticError });
  }
});


app.listen(port, () => {
  console.log(`✅ Express server running on http://localhost:${port}`);
});
