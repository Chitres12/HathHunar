const express = require('express');
const path = require('path');
const apiApp = require('./api/index');

const app = express();
const PORT = process.env.PORT || 5000;

// Mount API Endpoints
app.use(apiApp);

// Serve Static Website Files
app.use(express.static(path.join(__dirname)));

// Fallback to index.html for root navigation
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🚀 HathHunar Express Server Running!`);
  console.log(`🌐 Local URL: http://localhost:${PORT}`);
  console.log(`=================================================`);
});
