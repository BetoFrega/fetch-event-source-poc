const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

app.post('/stream', async (req, res) => {
  const { content } = req.body;
  const xContent = req.headers['x-content'];

  if (!content) {
    return res.status(400).send('Missing content');
  }

  // Set SSE headers
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Cache-Control',
  });

  // Send content character by character
  res.write(`data: Content: \n\n`);
  for (let i = 0; i < content.length; i++) {
    res.write(`data: ${content[i]}\n\n`);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  // Send header character by character
    if (xContent) {
                res.write(`data:  Header: \n\n`);
        for (let i = 0; i < xContent.length; i++) {
            res.write(`data: ${xContent[i]}\n\n`);
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

  res.end();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});