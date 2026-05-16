import express from 'express';
import cors from 'cors';
import langDetector from './middleware/langDetector.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.post('/api/analyze', langDetector, (req, res) => {
  res.json({
    success: true,
    languageData: req.languageData,
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Endpoint not found.' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
