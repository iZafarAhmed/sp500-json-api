// api/data.js
export default async function handler(req, res) {
  // Optional: Handle CORS if you plan to call this from frontend apps
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const apiUrl = 'https://stockanalysis.com/api/screener/s/f?m=marketCap&s=desc&c=no,s,n,marketCap,price,change,revenue,netIncome,industry,sector&f=inIndex-includes-SP500&i=stocks';

    const response = await fetch(apiUrl);

    if (!response.ok) {
      console.error(`StockAnalysis API error: ${response.status} ${response.statusText}`);
      return res.status(502).json({ 
        error: 'Failed to fetch data from StockAnalysis API',
        status: response.status
      });
    }

    const data = await response.json();

    // Return pretty-printed JSON
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.status(200).send(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message
    });
  }
}
