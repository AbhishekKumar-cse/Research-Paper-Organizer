// backend/src/routes/share.js
const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// TEMP in-memory store for demo (use DB in production)
const sharedLinks = {};
const userLibraries = {}; // Replace with your actual user data (load from DB)

// Example: Simulate user papers
userLibraries['demoUser'] = [
  {
    id: 'p1',
    title: 'BERT: Pre-training of Deep Bidirectional Transformers',
    authors: 'Devlin, J.; Chang, M. W.; Lee, K.; Toutanova, K.',
    tags: ['Machine Learning', '2018', 'bert', 'pre-training', 'bidirectional'],
    year: '2018',
    journal: 'NAACL',
    abstract: 'The BERT model advances the state of the art for NLP tasks by using deep bidirectional training...'
  },
  {
    id: 'p2',
    title: 'Attention Is All You Need',
    authors: 'Vaswani et al.',
    tags: ['Machine Learning', 'Transformers'],
    year: '2017',
    journal: 'NIPS',
    abstract: 'Introduces the Transformer architecture based on attention mechanisms...'
  }
];

// POST /api/share
router.post('/', (req, res) => {
  // Replace below with your own auth/session logic
  const userId = req.session?.userId || 'demoUser';
  const papers = userLibraries[userId] || [];
  const token = uuidv4();
  sharedLinks[token] = { papers };
  res.json({ url: `/shared-library.html?token=${token}` });
});

// GET /api/share/:token
router.get('/:token', (req, res) => {
  const entry = sharedLinks[req.params.token];
  if (!entry) return res.json({ papers: [] });
  res.json({ papers: entry.papers });
});

module.exports = router;
